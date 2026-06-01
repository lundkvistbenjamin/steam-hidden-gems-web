import './index.css';

const appEl = document.querySelector('#app');

function renderLoading() {
  appEl.innerHTML = `<div class="center">Computing elite hidden gems...</div>`;
}

function renderError(message) {
  appEl.innerHTML = `<div class="error">System error encountered: ${message}</div>`;
}

function renderDashboard(games) {
  appEl.innerHTML = `
    <div class="container">
      <header class="header">
        <h1 class="title">Steam Hidden Gem Finder</h1>
        <p class="subtitle">Surfacing high-praise, low-reach masterpieces using logarithmic active engagement scaling.</p>
      </header>

      <div class="grid">
        ${games.map(game => `
          <div class="card">
            <div class="badge">Score: ${game.gem_score}</div>
            <h2 class="gameName">${game.name}</h2>
            <p class="developer">by ${game.developer || 'Unknown Developer'}</p>
            
            <div class="metricsRow">
              <div class="metric">
                <span class="label">Approval</span>
                <span class="value">${game.positive_reviews_pct}%</span>
              </div>
              <div class="metric">
                <span class="label">Reviews</span>
                <span class="value">${Number(game.total_reviews).toLocaleString()}</span>
              </div>
              <div class="metric">
                <span class="label">Live CCU</span>
                <span class="value">${game.ccu}</span>
              </div>
            </div>

            <div class="footerRow">
              <span class="price">
                ${parseFloat(game.price) === 0 ? 'Free to Play' : `$${game.price}`}
              </span>
              <a 
                href="https://store.steampowered.com/app/${game.app_id}" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="link"
              >
                View on Steam
              </a>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// Init & Fetch
renderLoading();

fetch('/api/gems')
  .then((res) => {
    if (!res.ok) throw new Error('Network query execution failure.');
    return res.json();
  })
  .then((data) => {
    renderDashboard(data);
  })
  .catch((err) => {
    renderError(err.message);
  });