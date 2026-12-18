import getpass
import urllib.parse
import urllib.request
import json

app_id = input("App ID: ")
app_secret = getpass.getpass("App Secret: ")
short_token = getpass.getpass("Short-lived User Token: ")

params = urllib.parse.urlencode({
    "grant_type": "fb_exchange_token",
    "client_id": app_id,
    "client_secret": app_secret,
    "fb_exchange_token": short_token
})

url = "https://graph.facebook.com/v23.0/oauth/access_token?" + params

try:
    with urllib.request.urlopen(url) as response:
        result = json.loads(response.read())
        print("Token exchange successful.")
        print("Expires in:", result.get("expires_in"), "seconds")
        print("New User Access Token:")
        print(result["access_token"])
except Exception as e:
    print("Exchange failed:", e)
