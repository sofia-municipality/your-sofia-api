# To use this Dockerfile, you have to set `output: 'standalone'` in your next.config.js file.
# From https://github.com/vercel/next.js/blob/canary/examples/with-docker/Dockerfile

FROM node:26.15.1-alpine AS base

# Install pnpm globally (Node 25+ no longer bundles corepack)
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN npm install -g pnpm@10.18.0

# Install dependencies only when needed
FROM base AS deps
# Check https://github.com/nodejs/docker-node/tree/b4117f9333da4138b03a546ec926ef50a31506c3#nodealpine to understand why libc6-compat might be needed.
RUN apk add --no-cache libc6-compat
RUN apk add --no-cache tzdata
ENV TZ=Europe/Sofia
RUN ln -snf /usr/share/zoneinfo/Europe/Sofia /etc/localtime && echo "Europe/Sofia" > /etc/timezone
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile


# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Next.js collects completely anonymous telemetry data about general usage.
# Learn more here: https://nextjs.org/telemetry
ENV NEXT_TELEMETRY_DISABLED=1

ARG NEXT_PUBLIC_SERVER_URL=https://your.sofia.bg
ENV NEXT_PUBLIC_SERVER_URL=$NEXT_PUBLIC_SERVER_URL

# Skip payload operations during build
ENV PAYLOAD_DROP_DATABASE=false

RUN pnpm next build --experimental-build-mode compile

# Production image, copy all the files and run next
FROM base AS runner
LABEL service='your-sofia-api'
WORKDIR /app

ENV NODE_ENV=production
# Uncomment the following line in case you want to disable telemetry during runtime.
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Create necessary directories first
RUN mkdir -p public/media .next

# Automatically leverage output traces to reduce image size
# https://nextjs.org/docs/advanced-features/output-file-tracing
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
# Copy public folder (Next.js standalone doesn't include it)
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# Ensure nextjs user can write to public and .next directories
RUN chown -R nextjs:nodejs public .next

RUN mkdir -p /app/imports && chmod 777 /app/imports

ENV TZ=Europe/Sofia
RUN ln -snf /usr/share/zoneinfo/Europe/Sofia /etc/localtime && echo "Europe/Sofia" > /etc/timezone

USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# server.js is created by next build from the standalone output
# https://nextjs.org/docs/pages/api-reference/next-config-js/output
CMD ["node", "server.js"]
