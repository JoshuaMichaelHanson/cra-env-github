import './App.css';

function App() {
  // These environment variables will be embedded in the production build!
  const apiToken = process.env.REACT_APP_API_TOKEN;
  const secretKey = process.env.REACT_APP_SECRET_KEY;
  const databaseUrl = process.env.REACT_APP_DATABASE_URL;
  const stripeKey = process.env.REACT_APP_STRIPE_KEY;

  return (
    <div className="App">
      <header className="App-header">
        <div className="cs601-logo">🎓</div>
        <h1>CS 601 - Environment Variables Demo</h1>
        <h2>⚠️ Security Warning Demo ⚠️</h2>

        <div className="demo-section">
          <h3>Environment Variables (from .env file):</h3>
          <div className="token-display">
            <p><strong>API Token:</strong> {apiToken}</p>
            <p><strong>Secret Key:</strong> {secretKey}</p>
            <p><strong>Database URL:</strong> {databaseUrl}</p>
            <p><strong>Stripe Key:</strong> {stripeKey}</p>
          </div>
        </div>

        <div className="warning-section">
          <h3>🚨 Important Security Lessons:</h3>
          <ul className="warning-list">
            <li>✅ The <code>.env</code> file is NOT committed to GitHub (it's in .gitignore)</li>
            <li>❌ BUT the values ARE embedded in your production build files</li>
            <li>❌ These tokens are visible in the browser DevTools (Network & Sources tabs)</li>
            <li>❌ Anyone can view the page source and find these values</li>
            <li>⚠️ <strong>NEVER use this method for sensitive API keys!</strong></li>
          </ul>
        </div>

        <div className="solution-section">
          <h3>✅ Better Alternatives:</h3>
          <ul className="solution-list">
            <li>Use a backend proxy to handle API calls</li>
            <li>Use serverless functions (Netlify/Vercel Functions, AWS Lambda)</li>
            <li>Use OAuth flows instead of storing API keys</li>
            <li>Only expose public/read-only API keys on the frontend</li>
          </ul>
        </div>

        <div className="instructions">
          <p className="small-text">
            Open DevTools → Network tab or Sources tab to see these values embedded in the JavaScript bundle
          </p>
        </div>
      </header>
    </div>
  );
}

export default App;
