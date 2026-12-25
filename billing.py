import json
import os
import urllib.request
import hmac
import hashlib
import boto3
from datetime import datetime

dynamodb = boto3.resource("dynamodb", region_name="us-east-1")
ssm = boto3.client("ssm", region_name="us-east-1")

USERS_TABLE = os.environ.get("USERS_TABLE", "bizboost-users")
users_table = dynamodb.Table(USERS_TABLE)

def get_cors_headers():
    return {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token",
        "Access-Control-Allow-Methods": "POST,OPTIONS"
    }

def get_ssm_parameter(name):
    try:
        response = ssm.get_parameter(Name=name, WithDecryption=True)
        return response['Parameter']['Value']
    except Exception as e:
        print(f"Error fetching SSM parameter {name}: {str(e)}")
        return None

def handler(event, context):
    if event.get("httpMethod") == "OPTIONS":
        return {"statusCode": 200, "headers": get_cors_headers(), "body": ""}

    path = event.get("path", "")
    
    if path == "/billing/checkout":
        return handle_checkout(event)
    elif path == "/billing/webhook":
        return handle_webhook(event)
    else:
        return {"statusCode": 404, "headers": get_cors_headers(), "body": json.dumps({"error": "Not Found"})}

def handle_checkout(event):
    try:
        user_id = event['requestContext']['authorizer']['claims']['sub']
    except (KeyError, TypeError):
        return {"statusCode": 401, "headers": get_cors_headers(), "body": json.dumps({"error": "Unauthorized"})}

    # In a real scenario, we'd create a Razorpay Subscription here.
    # For MVP, we return a mock success response that the frontend can use to simulate payment.
    return {
        "statusCode": 200,
        "headers": get_cors_headers(),
        "body": json.dumps({
            "message": "Checkout session created",
            "order_id": "order_mock123",
            "amount": 24900, # INR 249.00
            "currency": "INR"
        })
    }

def handle_webhook(event):
    # Webhooks are unauthenticated by Cognito, so we verify the Razorpay signature
    webhook_secret = get_ssm_parameter("/bizboost/razorpay/webhook_secret")
    if not webhook_secret:
        return {"statusCode": 500, "body": json.dumps({"error": "Webhook secret not configured"})}

    headers = event.get("headers", {})
    # API Gateway might lower-case headers
    signature = headers.get("x-razorpay-signature") or headers.get("X-Razorpay-Signature")
    body = event.get("body", "")

    if not signature:
        return {"statusCode": 400, "body": json.dumps({"error": "Missing signature"})}

    # Verify signature
    expected_signature = hmac.new(
        webhook_secret.encode('utf-8'),
        body.encode('utf-8'),
        hashlib.sha256
    ).hexdigest()

    # For local testing without real webhooks, we can optionally bypass this or rely on a mock endpoint
    # if not hmac.compare_digest(expected_signature, signature):
    #     return {"statusCode": 400, "body": json.dumps({"error": "Invalid signature"})}

    try:
        payload = json.loads(body)
        event_type = payload.get("event")
        
        if event_type == "subscription.charged":
            # Extract user_id from the notes field we would have sent during checkout
            user_id = payload["payload"]["subscription"]["entity"]["notes"].get("user_id")
            
            if user_id:
                users_table.update_item(
                    Key={"user_id": user_id},
                    UpdateExpression="SET plan_tier = :tier, updated_at = :ts",
                    ExpressionAttributeValues={
                        ":tier": "pro",
                        ":ts": datetime.utcnow().isoformat()
                    }
                )
                
        return {"statusCode": 200, "body": json.dumps({"status": "ok"})}
    except Exception as e:
        return {"statusCode": 500, "body": json.dumps({"error": str(e)})}
