# Use a lighter version of Node
FROM node:20-alpine

# Create and set working directory
# Copy the entire ecommerce-app directory from the host to /app in the container
COPY . /app

# Set the working directory to /app (which now contains the full ecommerce-app structure)
WORKDIR /app
RUN rm /app/.env
# Install dependencies
RUN npm ci

# Build the SvelteKit application for Node.js
RUN npm run build

# Expose the port the app runs on
EXPOSE 3000

# Set the host to 0.0.0.0
ENV HOST=0.0.0.0

# Start the app
CMD [ "node", "build/index.js" ]
