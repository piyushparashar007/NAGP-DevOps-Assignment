#!/bin/bash

# Dummy Bearer token (replace if needed)
#TOKEN="eyJhbGciOiJIUzI1NiJ9.eyJ1c2VybmFtZSI6InBpMTIzNCIsInVzZXJJZCI6MSwiaWF0IjoxNzUzNTU0Mjc4LCJpc3MiOiJhdXRoLXNlcnZpY2UiLCJhdWQiOiJlLWNvbW1lcmNlLXN0b3JlIiwiZXhwIjoxNzUzNjQwNjc4fQ.EQXcq5jD3RE9JCDljyGC3hcpd-ftMVBGA5BWyYt1TUU"
TOKEN="eyJhbGciOiJIUzI1NiJ9.eyJ1c2VybmFtZSI6IjEyMzQ1IiwidXNlcklkIjoxLCJpYXQiOjE3NTQxNTkzMzEsImlzcyI6ImF1dGgtc2VydmljZSIsImF1ZCI6ImUtY29tbWVyY2Utc3RvcmUiLCJleHAiOjE3NTQyNDU3MzF9.d2yq0kh3fztoVK1RaU8ol3hwUN_1WHCue7hcAqfwUa0"
# API endpoint
URL="http://localhost:8080/api/v1/orders/users/me"

# Create dummy product orders (random realistic quantities)
read -r -d '' PAYLOAD << EOM
{
  "products": [
    { "productId": 1, "quantity": 1 },
    { "productId": 2, "quantity": 3 },
    { "productId": 4, "quantity": 2 },
    { "productId": 5, "quantity": 5 },
    { "productId": 7, "quantity": 1 },
    { "productId": 10, "quantity": 2 }
  ]
}
EOM

# Execute curl
echo "Sending dummy order..."
curl --location "$URL" \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer $TOKEN" \
  --data "$PAYLOAD"

