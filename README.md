# Steam Hidden Gems Full-Stack Application

**Live Demo:** https://gemengine.vercel.app/

**ETL Repository:** https://github.com/lundkvistbenjamin/steam-hidden-gems-etl

Steam Hidden Gems Finder is a full-stack web application that helps players discover exceptional indie games hidden beneath Steam's most popular releases. Powered by a custom PostgreSQL ranking algorithm and an automated ETL pipeline, the application analyzes review quality, player activity, and popularity to surface games that deserve far more attention.

## Core Features

### Hidden Gem Ranking Engine

Games are ranked using a custom PostgreSQL scoring formula that balances review quality, overall popularity, and live player activity. Instead of simply sorting by review percentage, the algorithm favors highly rated games that have maintained an active player base without becoming mainstream hits.

### Fast Interactive Dashboard

Built with Vanilla JavaScript and Vite, the frontend dynamically renders the top-ranked hidden gems with a clean, responsive card interface. Players can quickly compare review scores, active player counts, pricing, and jump directly to each game's Steam Store page.

### Real-Time Data Pipeline

The application consumes data synchronized through an automated Python ETL pipeline that continuously imports the latest SteamSpy statistics into Supabase PostgreSQL. Every dashboard request reflects the newest processed game metrics.

### Serverless Backend API

A lightweight Express.js API queries PostgreSQL, computes the custom gem score, filters qualifying titles, and returns the top-ranked results through Vercel Serverless Functions with minimal latency.

## Tech Stack

### Frontend

- Vanilla JavaScript (ES6+)
- HTML5
- CSS3
- Vite

### Backend

- Node.js
- Express.js
- pg (Node PostgreSQL)

### Database

- Supabase PostgreSQL

### Data Infrastructure

- Python ETL Pipeline
- SteamSpy API
- GitHub Actions (scheduled synchronization)

### Deployment

- Vercel

## Project Structure

```text
.
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/              # Images and static assets
│   ├── index.css            # Application styling
│   └── main.js              # Frontend application logic
├── index.html               # Application entry point
├── server.js                # Express server and API routes
├── package.json
├── vite.config.js
├── vercel.json
├── README.md
└── LICENSE
```

## Ranking Algorithm

Each game receives a custom **Gem Score** calculated directly inside PostgreSQL:

```text
Gem Score =
(Positive Review % × 2.0)
− (Total Reviews × 0.003)
+ (ln(Live CCU + 1) × 3.0)
```

To qualify as a hidden gem, a title must satisfy the following criteria:

- **95% or higher** positive review rating
- **500–20,000** total reviews
- **10 or more** concurrent players

These constraints remove mainstream titles while highlighting games that combine exceptional player reception with an active community.

## Performance & Reliability

The application is designed for fast response times by combining:

- Serverless Express API endpoints
- PostgreSQL-side filtering and score calculation
- Lightweight Vanilla JavaScript rendering
- Automated database synchronization through the ETL pipeline

Most computation occurs inside PostgreSQL, allowing the frontend to render results almost immediately after receiving the API response.

## Security

Database credentials are managed through environment variables and are never exposed to the client. Connections to Supabase use SSL, while only the Express backend communicates directly with the database.

## License

This project is licensed under the MIT License. See the **LICENSE** file for more information.
