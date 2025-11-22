# CS 601 - Environment Variables Security Demo

**Live Demo:** https://joshuamichaelhanson.github.io/cra-env-github

## Overview

This project demonstrates a critical security concept for CS 601 students: **Why `.env` files alone don't protect your API keys in client-side React applications.**

## The Problem

Many developers mistakenly believe that:
1. Adding `.env` to `.gitignore` keeps their API keys safe
2. Using `REACT_APP_*` environment variables is secure
3. Their secrets won't be visible if they don't commit `.env` to GitHub

**This is FALSE and DANGEROUS!**

## What This Demo Shows

### ✅ What Works (Partially)
- The `.env` file is NOT committed to GitHub (it's in `.gitignore`)
- Your repository stays clean without sensitive files
- Students can clone without seeing your `.env` file

### ❌ What DOESN'T Work (The Security Issue)
- **All `REACT_APP_*` variables are embedded directly into your production JavaScript bundle**
- Anyone can view your API keys by:
  - Opening browser DevTools → Sources tab
  - Viewing the JavaScript bundle files
  - Opening DevTools → Network tab and inspecting responses
  - Simply viewing page source

## Proof of Concept

After running `npm run build`, you can find the "secret" tokens:

```bash
# Search the build files
cd build/static/js
grep -o "demo_fake_token[^\"]*" *.js
```

**Result:** `demo_fake_token_abc123xyz789` - Your "secret" is visible!

## Try It Yourself

1. Visit the live demo: https://joshuamichaelhanson.github.io/cra-env-github
2. Open Chrome DevTools (F12)
3. Go to **Network** tab → Refresh the page
4. Click on any `.js` file
5. Search (Ctrl+F) for "demo_fake_token"
6. **You'll find all the "secret" API tokens!**

## Why Does This Happen?

Create React App (and most frontend build tools) work by:

1. Reading your `.env` file at **build time**
2. Replacing all `process.env.REACT_APP_*` references with the actual values
3. Bundling everything into static JavaScript files
4. These static files are sent to every user's browser

**The browser gets the actual values, not the variable names!**

## What Students Should Learn

### 🚨 NEVER Put These in Frontend Environment Variables:
- Database credentials
- Secret API keys (write access)
- Authentication tokens
- Private encryption keys
- OAuth client secrets
- Stripe secret keys (sk_*)
- AWS secret access keys

### ✅ Safe Frontend Environment Variables:
- Public API keys (read-only, rate-limited)
- Public Stripe keys (pk_*)
- Feature flags
- API endpoints URLs
- Google Analytics IDs
- Public configuration values

## Better Alternatives

### 1. **Backend Proxy** (Recommended)
Create an API route on your backend that handles the sensitive API calls:

```
Frontend → Your Backend API → External API (with secret key)
```

### 2. **Serverless Functions**
Use platforms like:
- Netlify Functions
- Vercel Serverless Functions
- AWS Lambda
- Cloudflare Workers

### 3. **OAuth Flows**
Instead of storing API keys, use OAuth to let users authenticate directly with the service.

### 4. **Environment-Specific Keys**
Use different keys for development (publicly visible) vs production (server-side only).

## Project Setup

### Prerequisites
- Node.js and npm installed
- Git configured
- GitHub repository created

### Installation

```bash
# Clone the repository
git clone https://github.com/JoshuaMichaelHanson/cra-env-github.git
cd cra-env-github

# Install dependencies
npm install

# Create your .env file
cp .env.example .env
# Edit .env with your values (use fake/test keys only!)

# Run development server
npm start

# Build for production
npm run build

# Deploy to GitHub Pages
npm run deploy
```

## Environment Variables

This project uses these demo variables (defined in `.env`):

```env
REACT_APP_API_TOKEN=demo_fake_token_abc123xyz789
REACT_APP_SECRET_KEY=super_secret_key_not_really_secret_456def
REACT_APP_DATABASE_URL=https://fake-database.example.com/api/v1
REACT_APP_STRIPE_KEY=pk_test_fake_stripe_key_1234567890
```

**Note:** These are fake keys for demonstration purposes only!

## Deployment

This project is configured for GitHub Pages:

```bash
# Deploy (builds and pushes to gh-pages branch)
npm run deploy
```

The app will be available at: `https://[username].github.io/[repo-name]`

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

---

## For Instructors

This demo can be used to teach:
- Client-side vs server-side security
- How build processes work
- Why environment variables aren't always "secret"
- Best practices for API key management
- Browser DevTools inspection techniques

## Additional Resources

- [Create React App - Adding Custom Environment Variables](https://create-react-app.dev/docs/adding-custom-environment-variables/)
- [OWASP - API Security](https://owasp.org/www-project-api-security/)
- [GitHub - Removing sensitive data](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)

## Contributing

This is an educational project for CS 601. Feel free to fork and modify for your own teaching purposes.

## License

MIT License - Feel free to use this for educational purposes.

---

## Summary: Key Takeaways for Students

1. **`.env` files prevent accidental commits, but don't make client-side code secure**
2. **Anything in `REACT_APP_*` variables is PUBLIC after you build**
3. **Always use a backend/proxy for sensitive API operations**
4. **Use browser DevTools to inspect what's actually being sent to users**
5. **When in doubt, assume the client-side is completely visible to attackers**

Remember: **If it runs in the browser, it's public!**
