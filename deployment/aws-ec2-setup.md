# AWS EC2 Setup for AI Services

## Prerequisites
- AWS Account
- EC2 instance (t2.medium or higher)
- Ubuntu 22.04 LTS

## Steps

### 1. Launch EC2 Instance
```bash
# Instance type: t2.medium
# AMI: Ubuntu Server 22.04 LTS
# Storage: 20GB
# Security Group: Allow ports 22, 8000, 443
```

### 2. Connect to Instance
```bash
ssh -i your-key.pem ubuntu@your-ec2-ip
```

### 3. Install Dependencies
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Python 3.10+
sudo apt install python3 python3-pip -y

# Install Node.js (for PM2)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install nodejs -y

# Install PM2
sudo npm install -g pm2
```

### 4. Clone Repository
```bash
git clone https://github.com/yourusername/evenuo.git
cd evenuo/ai-services
```

### 5. Setup Python Environment
```bash
# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 6. Configure Environment
```bash
# Create .env file
nano .env

# Add your environment variables:
OPENAI_API_KEY=your_key
DB_HOST=your_db_host
DB_PASSWORD=your_password
```

### 7. Start with PM2
```bash
pm2 start app.py --name evenuo-ai --interpreter python3
pm2 save
pm2 startup
```

### 8. Setup Nginx (Optional)
```bash
sudo apt install nginx -y

# Configure reverse proxy
sudo nano /etc/nginx/sites-available/evenuo-ai

# Add configuration:
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}

# Enable site
sudo ln -s /etc/nginx/sites-available/evenuo-ai /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 9. SSL with Let's Encrypt (Optional)
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d your-domain.com
```

### 10. Monitor
```bash
pm2 logs evenuo-ai
pm2 monit
```

## Auto-Deploy with GitHub Actions

Create `.github/workflows/deploy-ai.yml`:
```yaml
name: Deploy AI Services

on:
  push:
    branches: [main]
    paths:
      - 'ai-services/**'

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to EC2
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.EC2_HOST }}
          username: ubuntu
          key: ${{ secrets.EC2_KEY }}
          script: |
            cd evenuo/ai-services
            git pull
            source venv/bin/activate
            pip install -r requirements.txt
            pm2 restart evenuo-ai
```
