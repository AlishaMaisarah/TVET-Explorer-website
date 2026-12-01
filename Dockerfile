# Stage 1: Build React frontend (tvet-explorer)
FROM node:22-alpine AS frontend-builder
WORKDIR /app/tvet-explorer

COPY tvet-explorer/package*.json ./
RUN npm ci

COPY tvet-explorer/ ./
RUN npm run build

# Stage 2: Python server serving both React dist + /admin dashboard + scraper
FROM python:3.13-slim
WORKDIR /app

ENV PYTHONUNBUFFERED=1
ENV PORT=5000

COPY news-scraper/requirements.txt ./news-scraper/requirements.txt
RUN pip install --no-cache-dir -r news-scraper/requirements.txt

COPY news-scraper/ ./news-scraper/
COPY --from=frontend-builder /app/tvet-explorer/dist ./tvet-explorer/dist
COPY --from=frontend-builder /app/tvet-explorer/public ./tvet-explorer/public

EXPOSE 5000
CMD ["python", "news-scraper/review/review.py"]

