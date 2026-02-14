#!/bin/bash

#TOKEN=" eyJhbGciOiJIUzI1NiJ9.eyJ1c2VybmFtZSI6InBpMTIzNCIsInVzZXJJZCI6MSwiaWF0IjoxNzUzNTU0Mjc4LCJpc3MiOiJhdXRoLXNlcnZpY2UiLCJhdWQiOiJlLWNvbW1lcmNlLXN0b3JlIiwiZXhwIjoxNzUzNjQwNjc4fQ.EQXcq5jD3RE9JCDljyGC3hcpd-ftMVBGA5BWyYt1TUU"
TOKEN="eyJhbGciOiJIUzI1NiJ9.eyJ1c2VybmFtZSI6IjEyMzQ1IiwidXNlcklkIjoxLCJpYXQiOjE3NTQxNTkzMzEsImlzcyI6ImF1dGgtc2VydmljZSIsImF1ZCI6ImUtY29tbWVyY2Utc3RvcmUiLCJleHAiOjE3NTQyNDU3MzF9.d2yq0kh3fztoVK1RaU8ol3hwUN_1WHCue7hcAqfwUa0"
declare -A REVIEWS

REVIEWS[1]="Heats up quickly and automatically shuts off. Great for my morning tea!"
REVIEWS[2]="Super smooth tracking. Love how quiet the clicks are."
REVIEWS[3]="Perfect brightness and love the USB port. My desk looks so much better now."
REVIEWS[4]="Bass is surprisingly good for its size. Took it to the beach, no issues!"
REVIEWS[5]="Good quality pages, perfect for my daily journaling."
REVIEWS[6]="Keeps my coffee warm and looks great on my desk!"
REVIEWS[7]="Excellent grip and cushioning. Helped improve my yoga posture."
REVIEWS[8]="Lightweight but powerful! Drying my hair in half the time."
REVIEWS[9]="Silent and stylish. Blends well with my living room decor."
REVIEWS[10]="Sturdy and compact. Great for watching videos hands-free."
REVIEWS[11]="I like the time markers—it really helps me stay hydrated!"
REVIEWS[12]="Charges my phone fast and fits easily in my pocket."
REVIEWS[13]="Spacious, durable, and the USB port is a nice touch."
REVIEWS[14]="Solid bamboo build. Easy to clean and looks elegant."
REVIEWS[15]="Cleans teeth really well. Timer ensures I'm brushing properly."

# Submit one review for each product
for ID in "${!REVIEWS[@]}"; do
  REVIEW="${REVIEWS[$ID]}"
  RATING=$((RANDOM % 3 + 3)) # rating between 3 and 5

  echo "Submitting review for Product ID: $ID | Rating: $RATING"

  curl --silent --location 'http://localhost:8080/api/v1/reviews/users/me' \
    --header 'Content-Type: application/json' \
    --header "Authorization: Bearer $TOKEN" \
    --data "{
      \"productId\": $ID,
      \"orderId\": 1,
      \"reviewText\": \"$REVIEW\",
      \"rating\": $RATING
    }"

  echo -e "\n---"
done

