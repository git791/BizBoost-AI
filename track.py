import json
import os
import boto3

dynamodb = boto3.resource("dynamodb", region_name="us-east-1")
TABLE_NAME = os.environ.get("TABLE_NAME", "bizboost-posts-v2")
posts_table = dynamodb.Table(TABLE_NAME)

def get_cors_headers():
    return {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token",
        "Access-Control-Allow-Methods": "POST,OPTIONS"
    }

def handler(event, context):
    if event.get("httpMethod") == "OPTIONS":
        return {"statusCode": 200, "headers": get_cors_headers(), "body": ""}

    try:
        user_id = event['requestContext']['authorizer']['claims']['sub']
    except (KeyError, TypeError):
        return {"statusCode": 401, "headers": get_cors_headers(), "body": json.dumps({"error": "Unauthorized"})}

    body = json.loads(event.get("body", "{}"))
    post_id = body.get("post_id")
    event_name = body.get("event")

    if not post_id or event_name != "sent":
        return {"statusCode": 400, "headers": get_cors_headers(), "body": json.dumps({"error": "Invalid payload"})}

    try:
        posts_table.update_item(
            Key={"user_id": user_id, "post_id": post_id},
            UpdateExpression="SET #s = :s",
            ExpressionAttributeNames={"#s": "status"},
            ExpressionAttributeValues={":s": "sent"}
        )
        return {"statusCode": 200, "headers": get_cors_headers(), "body": json.dumps({"status": "tracked"})}
    except Exception as e:
        return {"statusCode": 500, "headers": get_cors_headers(), "body": json.dumps({"error": str(e)})}
