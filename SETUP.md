# Setup & Deployment Guide

## Local Development

### 1. Initial Setup
```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local
```

### 2. Environment Configuration

Edit `.env.local`:

```env
# Required - Backend API endpoint
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api/v1

# Optional - Google OAuth (for production)
# NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-client-id
# GOOGLE_CLIENT_SECRET=your-google-client-secret
```

### 3. Start Development Server
```bash
npm run dev
```

Server runs on `http://localhost:3000` with hot-reload enabled.

### 4. Available Routes

- `http://localhost:3000/` - Home page
- `http://localhost:3000/login` - Login
- `http://localhost:3000/dashboard` - Dashboard (protected, redirects to login if not authenticated)
- `http://localhost:3000/install` - Installation guide

## Mock Data for Testing

Without a backend, use mock data from the dashboard:

1. Run the app: `npm run dev`
2. Visit `/login` and see the auth interface
3. Navigate to `/dashboard` to see mock data in action
4. Mock data comes from `src/lib/mockApi.ts`

## Building for Production

### Build the application
```bash
npm run build
```

### Test production build locally
```bash
npm start
```

Server runs on `http://localhost:3000` in production mode.

### Build optimization checks
```bash
npm run lint             # Check code quality
npm run build            # Build for production
```

## Deployment

### Option 1: Vercel (Recommended)

1. **Push code to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub project
   - Vercel auto-detects Next.js

3. **Set Environment Variables** in Vercel dashboard:
   - `NEXT_PUBLIC_API_BASE_URL` = Your backend API URL
   - `NEXT_PUBLIC_GOOGLE_CLIENT_ID` = Google OAuth client ID

4. **Deploy** - Vercel auto-deploys on push to `main`

### Option 2: Docker

Create `Dockerfile`:
```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY .next /app/.next
COPY public ./public

EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t siphan-fe .
docker run -p 3000:3000 -e NEXT_PUBLIC_API_BASE_URL=http://api.example.com siphan-fe
```

### Option 3: Traditional VPS (Ubuntu/Debian)

1. **Install Node.js 20**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

2. **Deploy code**
   ```bash
   git clone <your-repo>
   cd siphan-fe
   npm install --production
   npm run build
   ```

3. **Use PM2 for process management**
   ```bash
   npm install -g pm2
   pm2 start "npm start" --name siphan-fe
   pm2 save
   pm2 startup
   ```

4. **Setup Nginx reverse proxy**
   ```nginx
   server {
     listen 80;
     server_name your-domain.com;

     location / {
       proxy_pass http://localhost:3000;
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection 'upgrade';
       proxy_set_header Host $host;
       proxy_cache_bypass $http_upgrade;
     }
   }
   ```

5. **Setup SSL with Let's Encrypt**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

## Environment Variables Reference

| Variable | Required | Example | Purpose |
|----------|----------|---------|---------|
| `NEXT_PUBLIC_API_BASE_URL` | Yes | `http://api.example.com/api/v1` | Backend API endpoint |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | No* | `abc123...` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | No* | `xyz789...` | Google OAuth secret |

*Required for production if using OAuth

## Monitoring & Logging

### Development
- Browser DevTools: Press F12
- Next.js Debug: Check console for Turbopack warnings
- Network: Monitor API calls in Network tab

### Production (Vercel)
- Vercel Dashboard: View deployments and logs
- Frontend monitoring: Consider adding Sentry
- Backend monitoring: Monitor API health

## Troubleshooting

### "Cannot find module" error
```bash
rm -rf node_modules .next
npm install
npm run dev
```

### Port 3000 already in use
```bash
# Use different port
npm run dev -- -p 3001

# Or kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### API connection fails
1. Check `.env.local` has correct base URL
2. Verify backend is running on that port
3. Check firewall/CORS settings
4. Look at browser Network tab for actual errors

### Build fails with TypeScript errors
```bash
npm run lint -- --fix  # Auto-fix issues
npm run build          # Try building again
```

### Deployment status check
- **Vercel**: Check dashboard for build logs
- **Docker**: `docker logs <container-id>`
- **VPS**: `pm2 logs siphan-fe`

## Performance Tips

1. **Enable caching headers** (in Nginx):
   ```nginx
   location /_next/static {
     expires 1y;
     add_header Cache-Control "public, immutable";
   }
   ```

2. **Use CDN** for static assets (Vercel does this automatically)

3. **Monitor bundle size**:
   ```bash
   npm install --save-dev @next/bundle-analyzer
   ```

4. **Enable compression** (Vercel does this automatically)

## Backup & Recovery

### Backup code
```bash
git push origin main  # Push to GitHub
```

### Backup environment variables
- **Never** commit `.env.local`
- Store secrets in deployment platform (Vercel, GitHub Secrets, etc.)
- Document all required env vars in `.env.example`

## Security Checklist

- [ ] HTTPS enabled in production
- [ ] JWT tokens stored securely (httpOnly cookies)
- [ ] No API keys in code
- [ ] Environment variables set in deployment platform
- [ ] CORS configured for backend
- [ ] Rate limiting enabled on API
- [ ] Monitoring/alerting configured

---

**Need help?** Check `tahap4-spec.md` for API documentation and architecture details.
