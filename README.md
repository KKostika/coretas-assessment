# Coretas Assessment

## Overview

This project is a simplified version of Coretas, an AI-powered advertising platform for managing campaigns across multiple advertising platforms.

The application provides:

- A unified dashboard for Google Ads and Meta Ads campaigns.
- Campaign performance normalization into a common schema.
- Media plan generation based on user input.
- Platform-specific campaign mapping.
- Mock campaign creation workflows.
- Rule-based performance insights.
- Failure simulation through environment variables.

---

# Setup and Run

## Backend

Create and activate a virtual environment:

```bash
python -m venv venv
```

Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the backend:

```bash
uvicorn main:app --reload
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

---

## Frontend

Install dependencies:

```bash
npm install
```

Run the frontend:

```bash
npm run dev
```

---

# Environment Variables

Create a `.env` file inside the backend directory.

Example:

```env
DATABASE_URL=sqlite:///campaigns.db

SIMULATE_GOOGLE_FAILURE=false
SIMULATE_META_FAILURE=false
```

A `.env.example` file is included in the repository.

---

# What Is Real and What Is Mocked

## Real

- Data loading from the provided datasets
- Data normalization
- SQLite persistence
- Filtering and sorting
- Media plan generation
- Plan validation
- Campaign insights
- Failure simulation
- Dashboard aggregation

## Mocked

- Google Ads API integration
- Meta Marketing API integration
- Campaign creation requests
- Authentication / OAuth
- External platform communication

Campaign creation produces realistic platform-specific request payloads but does not call external APIs.

---

# Main Decisions and Trade-Offs

## Unified Schema

Both Google Ads and Meta Ads datasets are normalized into a common schema before reaching the frontend.

### Trade-Off

This requires additional normalization logic but greatly simplifies dashboard rendering and reporting because the frontend becomes platform-agnostic.

---

## Separate Loaders and Normalizers

Google and Meta expose similar metrics using different field names and structures.

### Trade-Off

Additional backend code is required, but loader and normalization logic remains isolated and easier to test and maintain.

---

## Separate Platform Mappers

Google and Meta use different campaign structures.

Separate mapper modules were implemented:

- `map_to_google()`
- `map_to_meta()`

### Trade-Off

More backend code is required, but platform-specific logic stays decoupled and easier to extend.

---

## Rule-Based Planning

The media planner uses rule-based logic and validation rather than a live LLM.

### Trade-Off

Generated plans remain deterministic, testable and runnable without API keys, although they are less flexible than a production AI solution.

---

## Mock Campaign Creation

Campaign creation is mocked while preserving realistic request payloads.

### Trade-Off

The application remains fully runnable locally while still demonstrating a complete multi-platform workflow.

---

# Data Problems Found and Handling

## 1. Different Platform Schemas

Google Ads and Meta Ads represent similar metrics using different structures and field names.

Examples:

Google:

```text
costMicros
advertisingChannelType
conversionsValue
```

Meta:

```text
spend
objective
action_values:offsite_conversion.fb_pixel_purchase
```

### Handling

Separate loaders and normalization modules were implemented for each platform before mapping records into a unified schema.

---

## 2. Different Spend Representation

Google reports spend using micros while Meta reports spend directly as decimal currency values.

Example:

Google:

```text
costMicros = 36600000
```

Meta:

```text
spend = 183.65
```

### Handling

Google spend values are converted from micros into decimal currency amounts during normalization.

---

## 3. Mixed Conversion Metrics

Meta Sales campaigns expose purchase value while Lead campaigns expose lead counts.

Examples:

Sales campaigns:

```text
action_values:offsite_conversion.fb_pixel_purchase
```

Lead campaigns:

```text
actions:lead
```

### Handling

The dashboard displays conversion value when available and falls back to conversions or lead counts when value metrics are not available.

---

## 4. Duplicate Records

The Google Ads dataset contains duplicated daily records.

Example:

```text
PMax | Sports Bags
2026-11-25
```

appears twice with identical performance metrics.

### Handling

The dataset was loaded as provided because the assessment does not define deduplication rules. This behavior is documented for transparency.

---

## 5. Zero-Impression Records

Some campaigns contain rows where impressions and clicks are zero.

Examples:

```text
Search | Gym Equipment (PAUSED)
Sales | Kids Sportswear
```

### Handling

CTR is calculated using:

```text
clicks / impressions
```

When impressions are zero:

```text
CTR = 0
```

to avoid division-by-zero errors.

---

## 6. Mixed Currencies

The Meta dataset contains both EUR and USD advertising accounts.

Examples:

```text
EUR accounts
USD accounts
```

### Handling

The original account currency is preserved in the normalized schema rather than automatically converting currencies.

---

# Testing

Run:

```bash
pytest
```

Current result:

```text
8 passed
```

Covered areas:

- Google loader
- Meta loader
- Google normalization
- Meta normalization
- Google mapper
- Meta mapper
- Planner service
- Insight rule

---

# What I Would Do With More Time

- Add Docker Compose setup
- Add date range filtering
- Add platform performance charts
- Add frontend tests
- Allow editing generated plans before creation
- Add CI/CD pipelines
- Integrate the real Google Ads API
- Integrate the real Meta Marketing API
- Add multi-account support

---

# AI Usage

AI tools were used to assist with:

- Architecture decisions
- Refactoring suggestions
- Validation logic
- Debugging
- Documentation drafting

All generated code was manually reviewed, tested and adjusted before being committed. Final implementation decisions, testing and validation were performed manually.

---

# Features Implemented

## Dashboard

✅ Unified Google and Meta campaign table

✅ Platform filter

✅ Campaign type filter

✅ Metric sorting

✅ Totals row

✅ Totals summary panel

✅ Campaign creation entry point

## Campaign Planner

✅ Objective selection

✅ Budget input

✅ Product categories input

✅ Plan preview

✅ Plan validation

✅ Google mapper

✅ Meta mapper

✅ Create All workflow

✅ Mock campaign creation

✅ Failure simulation via environment variables

## Insights

✅ Rule-based performance insight generation

✅ Dashboard insight display

✅ Dedicated insight module

✅ Automated test coverage

---

## Test Results

```text
======================================
	8 passed in 0.42s
======================================
