# Use a lighter version of Node
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY ["ecommerce-app/package.json", "ecommerce-app/package-lock.json", "./"]

# Install dependencies
RUN npm install

# Copy the rest of the application source code
COPY ecommerce-app/ .

# Build the SvelteKit application for Node.js
RUN npm run build

# Expose the port the app runs on
EXPOSE 3000

# Set the host to 0.0.0.0
ENV HOST=0.0.0.0

# Start the app
CMD [ "node", "build/index.js" ]
