# Steam Hidden Gems Finder

🚀 **Live Demo:** [gemengine.vercel.app](https://gemengine.vercel.app/)

Steam Hidden Gems Finder is a full-stack web application designed to surface high-praise, low-reach masterpieces on Steam. By scraping game metrics and applying a custom logarithmic scoring algorithm, it filters out the mainstream noise to reveal underground indie legends that players absolutely love but mainstream audiences might have missed.

---

## 🛰️ System Architecture

The project operates across a decoupled three-tier architecture:

1. **The Data Pipeline (`etl.py`):** A automated Python script triggered via GitHub Actions. It pulls live regional data from SteamSpy, cleans and processes the payloads, and upserts the records into a Supabase PostgreSQL instance.
2. **The Backend Server (`server.js`):** A Node.js Express API that queries PostgreSQL, computes algorithmic scores in real time, and serves cached data payloads via Vercel Serverless Functions.
3. **The Frontend (`main.js`):** A minimalist, ultra-fast vanilla JavaScript dashboard styled with responsive CSS grid architecture to render data cards dynamically.

---

## 🧮 The Gem Engine Formula

The core logic ranks games dynamically using a custom Postgres mathematical model. Instead of relying purely on positive review percentages, the query calculates a `gem_score` using a penalization and logarithmic scaling system:

$$\text{Gem Score} = (\text{Approval \%} \times 2.0) - (\text{Total Reviews} \times 0.003) + (\ln(\text{Live CCU} + 1) \times 3.0)$$

### Selection Criteria
To qualify as an elite hidden gem, a game must strictly pass these database constraints:
* **Approval Rating:** $\ge 95\%$ positive reviews (Overwhelmingly Positive territory).
* **Total Reviews:** Between 500 and 20,000 (Ensures established quality without entering mainstream popularity).
* **Live CCU (Concurrent Users):** $\ge 10$ active players (Guarantees the game has a pulse).

---

## 🛠️ Tech Stack

* **Frontend:** Vanilla JavaScript (ES6+), CSS3 Variables, HTML5
* **Backend:** Node.js, Express.js, `pg` (Node-Postgres)
* **Database:** PostgreSQL (Hosted via Supabase)
* **Data Ingestion:** Python, SteamSpy API, GitHub Actions (Cron Scheduler)
* **Deployment:** Vercel (Frontend & Serverless API Monorepo)
