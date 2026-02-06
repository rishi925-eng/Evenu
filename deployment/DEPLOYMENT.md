# 🚀 Deployment Guide

## Quick Start

### Local Development
```bash
# Install all dependencies
npm run install-all

# Start all services
npm run dev
```

This starts:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- AI Services: http://localhost:8000

---

## Production Deployment

### Option 1: Cloud Platforms (Recommended)

#### Frontend → Vercel
1. Push code to GitHub
2. Connect repo to Vercel
3. Set environment variables:
   - `NEXT_PUBLIC_API_URL`
   - `NEXT_PUBLIC_RAZORPAY_KEY`
4. Deploy automatically on push

#### Backend → Render
1. Connect GitHub repo
2. Create Web Service
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables
6. Deploy

#### AI Services → AWS EC2
1. Launch Ubuntu EC2 instance
2. Follow `aws-ec2-setup.md`
3. Use PM2 for process management
4. Setup Nginx reverse proxy

---

### Option 2: Docker Compose

```bash
# Create .env file
cp .env.sample .env

# Edit environment variables
nano .env

# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

---

### Option 3: Manual Deployment

#### Frontend
```bash
cd frontend
npm install
npm run build
npm start
```

#### Backend
```bash
cd backend
npm install
NODE_ENV=production npm start
```

#### AI Services
```bash
cd ai-services
pip install -r requirements.txt
uvicorn app:app --host 0.0.0.0 --port 8000
```

---

## Environment Variables

### Frontend (.env)
```env
NEXT_PUBLIC_API_URL=https://api.evenuo.com
NEXT_PUBLIC_RAZORPAY_KEY=rzp_live_xxx
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIza_xxx
```

### Backend (.env)
```env
NODE_ENV=production
PORT=5000
DB_HOST=your-db-host
DB_PASSWORD=your-password
JWT_SECRET=your-secret
RAZORPAY_KEY_ID=rzp_live_xxx
RAZORPAY_KEY_SECRET=your-secret
AI_SERVICE_URL=https://ai.evenuo.com
```

### AI Services (.env)
```env
OPENAI_API_KEY=sk-xxx
DB_HOST=your-db-host
DB_PASSWORD=your-password
```

---

## Database Setup

### PostgreSQL
```bash
# Create database
psql -U postgres
CREATE DATABASE evenuo;

# Run migrations
psql -U postgres -d evenuo -f database/schemas/init.sql

# Seed data (optional)
psql -U postgres -d evenuo -f database/schemas/seed.sql
```

---

## SSL/HTTPS

### Let's Encrypt (Free)
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d evenuo.com -d www.evenuo.com
```

---

## Monitoring

### Frontend (Vercel)
- Built-in analytics
- View logs in dashboard

### Backend (Render)
- View logs: `render logs`
- Metrics in dashboard

### AI Services (PM2)
```bash
pm2 logs evenuo-ai
pm2 monit
```

---

## CI/CD

GitHub Actions automatically:
- Runs tests on PR
- Deploys on merge to main
- Notifies on failures

Setup secrets in GitHub:
- `VERCEL_TOKEN`
- `RENDER_DEPLOY_HOOK`
- `EC2_HOST`
- `EC2_KEY`

---

## Health Checks

```bash
# Frontend
curl https://evenuo.com

# Backend
curl https://api.evenuo.com/health

# AI Services
curl https://ai.evenuo.com/health
```

---

## Scaling

### Horizontal Scaling
- Frontend: Auto-scales on Vercel
- Backend: Add more instances on Render
- AI: Use load balancer + multiple EC2 instances

### Vertical Scaling
- Upgrade instance types
- Increase memory/CPU

---

## Backup & Recovery

### Database Backups
```bash
# Backup
pg_dump evenuo > backup.sql

# Restore
psql evenuo < backup.sql
```

### Automated Backups
Use managed database service with auto-backups

---

## Troubleshooting

### Frontend not loading
- Check API_URL is correct
- Verify CORS settings in backend

### Backend errors
- Check database connection
- Verify environment variables
- Check logs: `pm2 logs`

### AI services slow
- Check OpenAI API quota
- Increase instance size
- Add caching layer

---

## Cost Estimation

### Monthly (Estimated)
- Frontend (Vercel): $0-20
- Backend (Render): $7-25
- AI Services (AWS EC2): $15-50
- Database (Managed): $10-30
- **Total**: ~$50-125/month

---

## Security Checklist

- [ ] HTTPS enabled
- [ ] Environment variables secured
- [ ] Database passwords strong
- [ ] API rate limiting enabled
- [ ] Input validation on all endpoints
- [ ] JWT secrets rotated regularly
- [ ] Firewall rules configured
- [ ] Backups automated

---

## Support

For deployment issues:
1. Check logs first
2. Review environment variables
3. Test health endpoints
4. Contact team: support@evenuo.com
