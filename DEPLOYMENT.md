# 🚀 Deployment Guide

Complete guide for deploying the Watch Together application to production.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Environment Configuration](#environment-configuration)
3. [Backend Deployment](#backend-deployment)
4. [Frontend Deployment](#frontend-deployment)
5. [Full-Stack Deployment](#full-stack-deployment)
6. [Post-Deployment](#post-deployment)
7. [Monitoring & Maintenance](#monitoring--maintenance)

---

## Prerequisites

Before deploying, ensure you have:

- ✅ Node.js 16+ installed
- ✅ Git repository set up
- ✅ Domain name (optional but recommended)
- ✅ SSL certificate for HTTPS
- ✅ Account on deployment platform (Heroku, Railway, Vercel, etc.)

---

## Environment Configuration

### Server Environment Variables

Create a `.env` file in the `server` directory:

```env
# Production
NODE_ENV=production
PORT=3001

# CORS - Update with your frontend URL
CLIENT_URL=https://your-frontend-domain.com

# Optional: Database URL if you add persistence
# DATABASE_URL=postgresql://...

# Optional: Redis for scaling
# REDIS_URL=redis://...
```

### Client Environment Variables

Create a `.env.production` file in the `client` directory:

```env
VITE_SOCKET_URL=https://your-backend-domain.com
VITE_APP_NAME=Watch Together
```

---

## Backend Deployment

### Option 1: Railway (Recommended for Beginners)

#### Step 1: Prepare the Project

Add a `Procfile` in the `server` directory:
```
web: node server.js
```

#### Step 2: Deploy to Railway

1. Sign up at [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Set root directory to `server`
5. Add environment variables in Railway dashboard:
   - `PORT`: 3001
   - `CLIENT_URL`: Your frontend URL
   - `NODE_ENV`: production

6. Deploy!

Railway will automatically:
- Install dependencies
- Start the server
- Provide you with a URL (e.g., `https://your-app.up.railway.app`)

---

### Option 2: Heroku

#### Step 1: Install Heroku CLI

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login
```

#### Step 2: Create Heroku App

```bash
cd server
heroku create your-app-name

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set CLIENT_URL=https://your-frontend-url.com

# Deploy
git init
git add .
git commit -m "Initial deployment"
git push heroku main
```

#### Step 3: Verify Deployment

```bash
heroku logs --tail
heroku open
```

---

### Option 3: DigitalOcean / AWS / VPS

#### Step 1: Server Setup

```bash
# SSH into your server
ssh root@your-server-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 (process manager)
npm install -g pm2
```

#### Step 2: Deploy Application

```bash
# Clone repository
git clone https://github.com/your-username/your-repo.git
cd your-repo/server

# Install dependencies
npm install --production

# Start with PM2
pm2 start server.js --name watch-together-server
pm2 startup
pm2 save
```

#### Step 3: Configure Nginx (Reverse Proxy)

```nginx
# /etc/nginx/sites-available/watch-together
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        
        # WebSocket support
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/watch-together /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# Install SSL with Let's Encrypt
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d api.yourdomain.com
```

---

## Frontend Deployment

### Option 1: Vercel (Recommended)

#### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

#### Step 2: Deploy

```bash
cd client

# Login
vercel login

# Deploy
vercel --prod
```

#### Step 3: Configure Environment Variables

In Vercel Dashboard:
1. Go to Project Settings
2. Navigate to Environment Variables
3. Add: `VITE_SOCKET_URL` = `https://your-backend-url.com`
4. Redeploy

---

### Option 2: Netlify

#### Step 1: Build Configuration

Create `netlify.toml` in the `client` directory:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

#### Step 2: Deploy via Netlify CLI

```bash
cd client

# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

Or deploy via Netlify Dashboard:
1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Set base directory: `client`
5. Add environment variables

---

### Option 3: GitHub Pages (Static Only)

⚠️ Note: Not recommended as it doesn't support environment variables properly.

```bash
cd client

# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}

# Deploy
npm run deploy
```

---

## Full-Stack Deployment

### Option 1: Single VPS (Both Frontend & Backend)

```bash
# Deploy backend (see above)
# Then deploy frontend

cd /var/www
git clone https://github.com/your-username/your-repo.git
cd your-repo/client
npm install
npm run build

# Configure Nginx to serve frontend
```

Nginx configuration:
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/your-repo/client/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

---

### Option 2: Separate Services (Recommended)

- **Backend**: Railway/Heroku → `https://api.yourdomain.com`
- **Frontend**: Vercel/Netlify → `https://yourdomain.com`

Benefits:
- Independent scaling
- Better performance
- Easier updates
- Free tiers available

---

## Post-Deployment

### 1. Update CORS Configuration

In `server/server.js`:

```javascript
const io = new Server(httpServer, {
  cors: {
    origin: [
      "https://yourdomain.com",
      "https://www.yourdomain.com"
    ],
    methods: ["GET", "POST"],
    credentials: true
  }
});
```

### 2. Update Socket URL

In `client/src/hooks/useSocket.js`:

```javascript
const SOCKET_URL = process.env.VITE_SOCKET_URL || 'https://your-backend-url.com';
```

### 3. Enable HTTPS

Always use HTTPS in production for:
- Secure WebSocket connections (wss://)
- SSL/TLS encryption
- Better SEO ranking

### 4. Test Deployment

```bash
# Test backend
curl https://your-backend-url.com/api/health

# Should return: {"status":"ok","rooms":0}
```

Test frontend:
1. Open `https://yourdomain.com`
2. Create a room
3. Open the same room in another browser/tab
4. Load a video and test sync
5. Send chat messages

---

## Monitoring & Maintenance

### 1. Server Monitoring

#### Using PM2 (VPS)

```bash
# Monitor processes
pm2 monit

# View logs
pm2 logs watch-together-server

# Restart
pm2 restart watch-together-server

# Check status
pm2 status
```

#### Using Railway/Heroku

- Check dashboard for logs and metrics
- Set up alerts for downtime
- Monitor memory and CPU usage

### 2. Application Monitoring

Install monitoring tools:

```bash
# New Relic
npm install newrelic

# Sentry for error tracking
npm install @sentry/node
```

Example Sentry setup in `server.js`:

```javascript
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: process.env.NODE_ENV
});
```

### 3. Logging

Add structured logging:

```bash
npm install winston
```

```javascript
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

### 4. Backup Strategy

- Regular database backups (if using persistence)
- Git tags for each release
- Automated backups using cron jobs

### 5. Performance Optimization

#### Enable Gzip Compression

```javascript
import compression from 'compression';
app.use(compression());
```

#### Enable Caching

```javascript
app.use(express.static('public', {
  maxAge: '1d',
  etag: true
}));
```

#### CDN Integration

Use CDN for static assets:
- Cloudflare
- AWS CloudFront
- Vercel Edge Network (automatic)

---

## Scaling Considerations

### Horizontal Scaling (Multiple Servers)

To scale beyond one server, you need:

1. **Redis Adapter** for Socket.IO

```bash
npm install @socket.io/redis-adapter redis
```

```javascript
import { createAdapter } from "@socket.io/redis-adapter";
import { createClient } from "redis";

const pubClient = createClient({ url: process.env.REDIS_URL });
const subClient = pubClient.duplicate();

await Promise.all([pubClient.connect(), subClient.connect()]);

io.adapter(createAdapter(pubClient, subClient));
```

2. **Sticky Sessions** with Load Balancer

Configure your load balancer (AWS ELB, Nginx) for sticky sessions.

3. **Shared State Storage**

Use Redis or database to store room data instead of in-memory.

---

## Common Issues & Solutions

### Issue: WebSocket Connection Failed

**Solution:**
- Ensure HTTPS is enabled
- Check CORS settings
- Verify Socket.IO version compatibility
- Check firewall rules

### Issue: Video Not Syncing

**Solution:**
- Check network latency
- Verify Socket.IO events are being emitted
- Check browser console for errors
- Ensure all users are in the same room

### Issue: High Memory Usage

**Solution:**
- Limit message history per room
- Implement room cleanup for inactive rooms
- Use Redis for session storage
- Enable garbage collection: `node --max-old-space-size=512 server.js`

---

## Security Checklist

- ✅ Enable HTTPS/SSL
- ✅ Set proper CORS origins
- ✅ Sanitize user inputs
- ✅ Implement rate limiting
- ✅ Use environment variables for secrets
- ✅ Enable helmet.js for security headers
- ✅ Implement authentication (if needed)
- ✅ Regular dependency updates
- ✅ Monitor for vulnerabilities: `npm audit`

---

## Cost Estimation

### Free Tier Deployment

- **Backend**: Railway ($5 credit) or Heroku (free dyno)
- **Frontend**: Vercel (unlimited) or Netlify (unlimited)
- **Total**: **$0-5/month**

### Production Deployment

- **Backend**: Railway Pro ($20/month) or AWS EC2 t3.small ($15/month)
- **Frontend**: Vercel Pro ($20/month) or Cloudflare Pages (free)
- **Database**: Railway Redis ($5/month) or AWS ElastiCache ($15/month)
- **CDN**: Cloudflare (free) or AWS CloudFront ($5/month)
- **Total**: **$40-70/month**

---

## Rollback Strategy

### Quick Rollback

```bash
# Heroku
heroku releases
heroku rollback v123

# PM2
pm2 reload watch-together-server --update-env
```

### Git-based Rollback

```bash
git revert HEAD
git push origin main
```

---

## CI/CD Pipeline (Optional)

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Railway
        run: railway up
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        run: vercel --prod
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
```

---

## Support & Resources

- [Socket.IO Documentation](https://socket.io/docs/v4/)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Railway Documentation](https://docs.railway.app/)
- [Vercel Documentation](https://vercel.com/docs)

---

**Ready to deploy? Follow the steps above and your Watch Together app will be live! 🎉**