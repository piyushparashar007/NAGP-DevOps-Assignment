#!/bin/bash

API_URL="http://localhost:8080/api/v1/products/add"
CONTENT_TYPE="Content-Type: application/json"

declare -a PRODUCTS=(
  '{"name": "Electric Kettle", "price": 29.99, "quantity": 250, "description": "Stainless steel electric kettle with auto shut-off and boil-dry protection."}'
  '{"name": "Wireless Mouse", "price": 15.49, "quantity": 600, "description": "Ergonomic 2.4GHz wireless mouse with adjustable DPI and silent clicks."}'
  '{"name": "LED Desk Lamp", "price": 22.90, "quantity": 300, "description": "Dimmable LED desk lamp with touch control and USB charging port."}'
  '{"name": "Bluetooth Speaker", "price": 45.00, "quantity": 150, "description": "Portable waterproof Bluetooth speaker with 12-hour playtime."}'
  '{"name": "Notebook", "price": 3.75, "quantity": 1000, "description": "200-page ruled notebook with durable cover, ideal for school or office use."}'
  '{"name": "Ceramic Mug", "price": 8.99, "quantity": 400, "description": "12oz ceramic coffee mug with heat-resistant handle and matte finish."}'
  '{"name": "Yoga Mat", "price": 24.50, "quantity": 350, "description": "Non-slip eco-friendly yoga mat with carrying strap for workouts and stretching."}'
  '{"name": "Hair Dryer", "price": 39.95, "quantity": 180, "description": "Compact hair dryer with ionic technology and multiple heat settings."}'
  '{"name": "Wall Clock", "price": 17.00, "quantity": 220, "description": "Modern silent wall clock with large numerals and quartz movement."}'
  '{"name": "Smartphone Stand", "price": 10.00, "quantity": 800, "description": "Adjustable aluminum phone stand compatible with all major smartphones."}'
  '{"name": "Water Bottle", "price": 12.80, "quantity": 550, "description": "BPA-free reusable water bottle with flip-top lid and time markers."}'
  '{"name": "Power Bank", "price": 34.99, "quantity": 270, "description": "10,000mAh portable power bank with fast charging and dual USB output."}'
  '{"name": "Backpack", "price": 49.00, "quantity": 200, "description": "Water-resistant laptop backpack with USB port and multiple compartments."}'
  '{"name": "Cutting Board", "price": 14.60, "quantity": 500, "description": "Durable bamboo cutting board with juice grooves for kitchen prep."}'
  '{"name": "Electric Toothbrush", "price": 59.90, "quantity": 120, "description": "Rechargeable electric toothbrush with smart timer and multiple modes."}'
)


for product in "${PRODUCTS[@]}"
do
  echo "Adding product: $product"
  curl --location "$API_URL" \
       --header "$CONTENT_TYPE" \
       --data "$product"
  echo -e "\n----------------------"
done

