# Steam Hidden Gems Finder

Live Demo: https://gemengine.vercel.app/

Steam Hidden Gems Finder is a full-stack web application designed to surface high-praise, low-reach masterpieces on Steam. By scraping game metrics and applying a custom logarithmic scoring algorithm, it filters out the mainstream noise to reveal underground indie legends that players absolutely love but mainstream audiences might have missed.

## Overview

Steam Hidden Gems Finder simplifies the discovery of obscure, high-quality video games by:
* Automatically ingesting data from external APIs via scheduled pipelines
* Evaluating active player engagement alongside historical user review data
* Providing an interactive, ultra-fast dashboard displaying filtered results
* Ranking games dynamically using a custom database-level scoring formula

## Features

### Automated Data Pipeline
* Scheduled execution via GitHub Actions cron automation
* Live data extraction from the SteamSpy API
* Data transformation, payload cleaning, and upsert storage into a cloud database

### Dynamic Scoring Engine
* Logarithmic scaling applied to live concurrent user (CCU) counts
* Total review penalty offsets to suppress mainstream, highly visible titles
* Strict quality threshold filtering executed directly inside PostgreSQL queries

### Responsive Dashboard View
* Serverless API hosting for near-instant client data delivery
* Clean vanilla JavaScript frontend engine utilizing CSS grid architecture
* Formatted data points including localized numbers and clear pricing strings

## System Architecture

The project operates across a decoupled three-tier architecture:

1. **The Data Pipeline (etl.py):** An automated Python script triggered via GitHub Actions. It pulls live regional data from SteamSpy, cleans and processes the payloads, and upserts the records into a Supabase PostgreSQL instance.
2. **The Backend Server (server.js):** A Node.js Express API that queries PostgreSQL, computes algorithmic scores in real time, and serves cached data payloads via Vercel Serverless Functions.
3. **The Frontend (main.js):** A minimalist, ultra-fast vanilla JavaScript dashboard styled with responsive CSS grid architecture to render data cards dynamically.

## Technical Details

### The Gem Engine Formula
The core logic ranks games dynamically using a custom Postgres mathematical model. Instead of relying purely on positive review percentages, the query calculates a `gem_score` using a penalization and logarithmic scaling system:

$$\text{Gem Score} = (\text{Approval \%} \times 2.0) - (\text{Total Reviews} \times 0.003) + (\ln(\text{Live CCU} + 1) \times 3.0)$$

### Selection Criteria
To qualify as an elite hidden gem, a game must strictly pass these database constraints:
* **Approval Rating:** $\ge 95\%$ positive reviews (Overwhelmingly Positive territory).
* **Total Reviews:** Between 500 and 20,000 (Ensures established quality without entering mainstream popularity).
* **Live CCU (Concurrent Users):** $\ge 10$ active players (Guarantees the game has a pulse).

### Dependencies and Tech Stack
* **Frontend:** Vanilla JavaScript (ES6+), CSS3 Variables, HTML5
* **Backend:** Node.js, Express.js, `pg` (Node-Postgres)
* **Database:** PostgreSQL (Hosted via Supabase)
* **Data Ingestion:** Python, SteamSpy API, GitHub Actions (Cron Scheduler)
* **Deployment:** Vercel (Frontend and Serverless API Monorepo)

## Output Interpretation

* **Approval:** The ratio of positive feedback compared to total reviews. Must remain exceptionally high to screen out poorly received titles.
* **Reviews:** Used as an indicator of general population reach. Titles exceeding 20,000 reviews are stripped to focus strictly on hidden entries.
* **Live CCU:** Evaluates player retention. A game with high review marks but zero active players indicates a historical anomaly rather than a current hidden masterpiece.

## Limitations

* Relies on the reliability and up-time constants of the external SteamSpy API.
* Real-time calculation complexity scales with the complete row-size of the underlying database table.
* Maximum of 50 displayed results to retain clean UI scannability and fast response times.

## Security Note

Connections to the database require implicit SSL configurations (`rejectUnauthorized: false`) enforced by the backend configuration to comply with upstream Supabase infrastructure security standard requirements.

## License

MIT License - see [LICENSE](LICENSE) file for details.
