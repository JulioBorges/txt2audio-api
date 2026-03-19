# Stage 1: Build the application
FROM node:22-slim AS builder

WORKDIR /app

# Install dependencies (only required files for install)
COPY package.json yarn.lock* package-lock.json* ./

# Using yarn since the user was spotted running `yarn dev`
RUN yarn config set network-timeout 300000 && yarn install --frozen-lockfile

# Copy the rest of the source code
COPY . .

# Build the TypeScript project
RUN yarn build

# Stage 2: Production runtime Environment
FROM node:22-slim AS runner

WORKDIR /app

# Install ffmpeg via the package manager for fluent-ffmpeg to work without issues on Linux
RUN apt-get update && apt-get install -y ffmpeg && rm -rf /var/lib/apt/lists/*

# Set node environment to production
ENV NODE_ENV=production

# Copy only exactly what is needed for production
COPY package.json yarn.lock* package-lock.json* ./

# Install only production dependencies
RUN yarn install --production --frozen-lockfile && yarn cache clean

# Copy compiled files from the builder stage
COPY --from=builder /app/dist ./dist

# Create a non-root user (security best practice)
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 myapp && \
    chown -R myapp:nodejs /app

USER myapp

# Expose the API port
EXPOSE 3000

# Start the application
CMD ["yarn", "start"]
