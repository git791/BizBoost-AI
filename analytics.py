import json
import os
import boto3

dynamodb = boto3.resource("dynamodb", region_name="us-east-1")

TABLE_NAME = os.environ.get("TABLE_NAME", "bizboost-posts-v2")
USERS_TABLE = os.environ.get("USERS_TABLE", "bizboost-users")

posts_table = dynamodb.Table(TABLE_NAME)
users_table = dynamodb.Table(USERS_TABLE)

def get_cors_headers():
    return {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token",
        "Access-Control-Allow-Methods": "GET,OPTIONS"
    }

def handler(event, context):
    if event.get("httpMethod") == "OPTIONS":
        return {"statusCode": 200, "headers": get_cors_headers(), "body": ""}

    try:
        user_id = event['requestContext']['authorizer']['claims']['sub']
    except (KeyError, TypeError):
        return {"statusCode": 401, "headers": get_cors_headers(), "body": json.dumps({"error": "Unauthorized"})}

    try:
        # Enforce Premium Tier
        user_res = users_table.get_item(Key={"user_id": user_id})
        tier = user_res.get("Item", {}).get("plan_tier", "free")
        if tier != "premium":
            return {"statusCode": 402, "headers": get_cors_headers(), "body": json.dumps({"error": "Upgrade to Premium for Analytics"})}
            
        # Aggregate Analytics
        response = posts_table.query(
            KeyConditionExpression="user_id = :uid",
            ExpressionAttributeValues={":uid": user_id}
        )
        
        items = response.get("Items", [])
        total_generated = len(items)
        total_sent = sum(1 for item in items if item.get("status") == "sent")
        
        return {
            "statusCode": 200, 
            "headers": get_cors_headers(), 
            "body": json.dumps({
                "funnel": {
                    "generated": total_generated,
                    "sent": total_sent
                },
                "conversion_rate": round((total_sent / total_generated * 100), 1) if total_generated > 0 else 0
            })
        }
    except Exception as e:
        return {"statusCode": 500, "headers": get_cors_headers(), "body": json.dumps({"error": str(e)})}
