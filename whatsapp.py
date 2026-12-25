import json
import os
import urllib.request
import boto3

dynamodb = boto3.resource("dynamodb", region_name="us-east-1")
ssm = boto3.client("ssm", region_name="us-east-1")

TABLE_NAME = os.environ.get("TABLE_NAME", "bizboost-posts-v2")
posts_table = dynamodb.Table(TABLE_NAME)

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

    try:
        user_id = event['requestContext']['authorizer']['claims']['sub']
    except (KeyError, TypeError):
        return {"statusCode": 401, "headers": get_cors_headers(), "body": json.dumps({"error": "Unauthorized"})}

    body = json.loads(event.get("body", "{}"))
    post_id = body.get("post_id")
    target_phone = body.get("target_phone")

    if not post_id or not target_phone:
        return {"statusCode": 400, "headers": get_cors_headers(), "body": json.dumps({"error": "post_id and target_phone are required"})}

    # 1. Fetch the post text from DynamoDB to ensure the user owns it
    try:
        response = posts_table.get_item(Key={"user_id": user_id, "post_id": post_id})
        if "Item" not in response:
            return {"statusCode": 404, "headers": get_cors_headers(), "body": json.dumps({"error": "Post not found"})}
        
        post_item = response["Item"]
        post_text = post_item.get("generated_post", "")
    except Exception as e:
        return {"statusCode": 500, "headers": get_cors_headers(), "body": json.dumps({"error": str(e)})}

    # 2. Fetch WhatsApp Credentials from SSM
    access_token = get_ssm_parameter("/bizboost/whatsapp/access_token")
    phone_number_id = get_ssm_parameter("/bizboost/whatsapp/phone_number_id")

    if not access_token or not phone_number_id:
        return {"statusCode": 500, "headers": get_cors_headers(), "body": json.dumps({"error": "WhatsApp credentials not configured"})}

    # 3. Dispatch via Meta Graph API using the 'bizboost_marketing_v1' template
    url = f"https://graph.facebook.com/v19.0/{phone_number_id}/messages"
    
    payload = {
        "messaging_product": "whatsapp",
        "to": target_phone,
        "type": "template",
        "template": {
            "name": "bizboost_marketing_v1",
            "language": {
                "code": "en" # Fallback code, Meta handles localization if configured
            },
            "components": [
                {
                    "type": "body",
                    "parameters": [
                        {
                            "type": "text",
                            "text": post_text
                        }
                    ]
                }
            ]
        }
    }

    req = urllib.request.Request(url, data=json.dumps(payload).encode('utf-8'), method="POST")
    req.add_header("Content-Type", "application/json")
    req.add_header("Authorization", f"Bearer {access_token}")

    try:
        with urllib.request.urlopen(req) as res:
            response_data = json.loads(res.read().decode('utf-8'))
            return {"statusCode": 200, "headers": get_cors_headers(), "body": json.dumps({"status": "sent", "meta_response": response_data})}
    except urllib.error.HTTPError as e:
        error_body = e.read().decode('utf-8')
        return {"statusCode": e.code, "headers": get_cors_headers(), "body": json.dumps({"error": "WhatsApp API Error", "details": json.loads(error_body)})}
    except Exception as e:
        return {"statusCode": 500, "headers": get_cors_headers(), "body": json.dumps({"error": str(e)})}
