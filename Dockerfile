FROM oven/bun:latest
WORKDIR /app

# Install dependencies for Cloud SQL Auth Proxy and Node.js
RUN apt-get update && \
    apt-get install -y wget curl && \
    curl -fsSL https://deb.nodesource.com/setup_18.x | bash - && \
    apt-get install -y nodejs && \
    wget https://dl.google.com/cloudsql/cloud_sql_proxy.linux.amd64 -O cloud_sql_proxy && \
    chmod +x cloud_sql_proxy && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*

# Copy package files
COPY package.json bun.lockb ./
COPY prisma ./prisma/

# Copy the rest of the application
COPY . .

# Install dependencies and generate Prisma Client using npx
RUN bun install && \
    npx prisma generate

# Copy the service account JSON key file
COPY tugas-akhir-attaf-077b1c84fe41.json /app/tugas-akhir-attaf-077b1c84fe41.json
COPY tugas-akhir-attaf-fb2e0247e1eb.json /app/tugas-akhir-attaf-fb2e0247e1eb.json

# Set environment variables
ENV PORT=8080
ENV GOOGLE_APPLICATION_CREDENTIALS=/app/tugas-akhir-attaf-fb2e0247e1eb.json

# Add a startup script
COPY start.sh /app/start.sh
RUN chmod +x /app/start.sh

# Set the default command to run the Cloud SQL Auth Proxy and then start the app
CMD ["sh", "-c", "./start.sh"]