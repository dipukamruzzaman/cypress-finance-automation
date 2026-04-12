# Dockerfile
# FinanceQA Pro — Containerized Cypress Test Runner

FROM cypress/base:22.12.0

WORKDIR /app

# Copy package files first (better Docker layer caching)
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# Copy all project files
COPY . .

# Default command — runs full API regression suite
CMD ["npm", "run", "test:api"]