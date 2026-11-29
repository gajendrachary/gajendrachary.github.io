---
title: "OmniCart - Enterprise Commerce Engine"
date: 2024-03-10
categories: ["Full Stack"]
showSummary: true
summary: "Modern e-commerce platform architected as modular microservices with Next.js 14 frontend, Go backend services, Stripe billing, and event-driven inventory."
repo_url: "https://github.com/gajendrachary/omnicart-microservices"
live_url: "https://github.com/gajendrachary/omnicart-microservices"
tags: ["Next.js", "TypeScript", "Go", "PostgreSQL", "Kafka", "Stripe"]
highlights:
  - "Event-driven inventory synchronization using Apache Kafka"
  - "Stripe checkout with webhook verification and idempotent billing flows"
  - "SSR product catalog with instant search and sub-second load times"
---

OmniCart demonstrates high-volume e-commerce best practices with zero-downtime updates, partitioned databases, and optimized frontend storefronts.

### Tech Stack
- Frontend: Next.js 14 (App Router), TypeScript, Tailwind CSS
- Backend Services: Product Service (Go), Order Service (Go), Payment Gateway (Node.js)
- Data: PostgreSQL, Redis, Apache Kafka
