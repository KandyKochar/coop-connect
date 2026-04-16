# Use Node 20 for stability
FROM node:20-alpine

# Set the working directory
WORKDIR /app

# Copy package files first for better caching
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy the rest of the backend source code
COPY . .

# Expose the port from your config.js
EXPOSE 3000

# Start the server
CMD ["node", "server.js"]