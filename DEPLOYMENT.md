# World Monitor Deployment Guide

## Prerequisites

- Ubuntu 20.04+ server
- Node.js 18+
- PostgreSQL 13+
- Ollama server with gemma 2b model (on separate machine at 192.168.8.138:11434)

## Step-by-Step Deployment

### 1. Install System Dependencies

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Install PM2 (process manager)
sudo npm install -g pm2
```

### 2. Setup PostgreSQL Database

```bash
# Start PostgreSQL
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Create database and user
sudo -u postgres psql <<EOF
CREATE DATABASE worldmonitor;
CREATE USER worldmonitor_user WITH PASSWORD 'your_secure_password';
ALTER ROLE worldmonitor_user SET client_encoding TO 'utf8';
ALTER ROLE worldmonitor_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE worldmonitor_user SET default_transaction_deferrable TO on;
ALTER ROLE worldmonitor_user SET default_transaction_read_committed TO on;
GRANT ALL PRIVILEGES ON DATABASE worldmonitor TO worldmonitor_user;
\q
EOF
```

### 3. Deploy Backend Server

```bash
cd /home/ubuntu/worldmonitor-backend

# Install dependencies
npm install

# Build
npm run build

# Create .env file
cat > .env <<EOF
PORT=3000
NODE_ENV=production
DATABASE_URL=postgresql://worldmonitor_user:your_secure_password@localhost:5432/worldmonitor
OLLAMA_URL=http://192.168.8.137:11434
OLLAMA_MODEL=gemma:2b
AIRPLANES_LIVE_API=https://api.airplanes.live/v2
CORS_ORIGIN=http://localhost:3001,https://yourdomain.com
LOG_LEVEL=info
EOF

# Start with PM2
pm2 start dist/index.js --name "worldmonitor-backend"
pm2 save
pm2 startup
```

### 4. Deploy Frontend Dashboard

```bash
cd /home/ubuntu/worldmonitor-frontend

# Install dependencies
npm install

# Build
npm run build

# Create .env file
cat > .env <<EOF
VITE_API_URL=http://localhost:3000/api
EOF

# Serve with PM2 and http-server
npm install -g http-server
pm2 start "http-server dist -p 3001 -c-1" --name "worldmonitor-frontend"
pm2 save
```

### 5. Setup Nginx Reverse Proxy

```bash
# Install Nginx
sudo apt install -y nginx

# Create Nginx configuration
sudo tee /etc/nginx/sites-available/worldmonitor > /dev/null <<EOF
upstream backend {
    server localhost:3000;
}

upstream frontend {
    server localhost:3001;
}

server {
    listen 80;
    server_name yourdomain.com;

    # Frontend
    location / {
        proxy_pass http://frontend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
    }

    # Backend API
    location /api {
        proxy_pass http://backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }

    # Health check
    location /health {
        proxy_pass http://backend;
    }
}
EOF

# Enable site
sudo ln -s /etc/nginx/sites-available/worldmonitor /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default

# Test and reload
sudo nginx -t
sudo systemctl restart nginx
```

### 6. Setup SSL with Let's Encrypt

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d yourdomain.com

# Auto-renewal
sudo systemctl enable certbot.timer
sudo systemctl start certbot.timer
```

### 7. Monitor Services

```bash
# Check PM2 status
pm2 status

# View logs
pm2 logs worldmonitor-backend
pm2 logs worldmonitor-frontend

# Restart services
pm2 restart all

# Monitor
pm2 monit
```

## Post-Deployment Checklist

- [ ] Backend running on port 3000
- [ ] Frontend running on port 3001
- [ ] Nginx reverse proxy working
- [ ] SSL certificate installed
- [ ] Database connection verified
- [ ] Ollama connection verified
- [ ] Health check endpoint responding
- [ ] News feeds fetching
- [ ] Aircraft tracking working
- [ ] Webcams loading
- [ ] Mobile app connecting to backend

## Maintenance

### Database Backups

```bash
# Daily backup
0 2 * * * pg_dump worldmonitor > /backups/worldmonitor_$(date +\%Y\%m\%d).sql

# Weekly full backup
0 3 0 * * pg_dump -Fc worldmonitor > /backups/worldmonitor_full_$(date +\%Y\%m\%d).dump
```

### Log Rotation

```bash
# Configure logrotate
sudo tee /etc/logrotate.d/worldmonitor > /dev/null <<EOF
/var/log/worldmonitor/*.log {
    daily
    rotate 14
    compress
    delaycompress
    notifempty
    create 0640 nobody nobody
    sharedscripts
}
EOF
```

### Update Dependencies

```bash
# Backend
cd /home/ubuntu/worldmonitor-backend
npm update
npm run build
pm2 restart worldmonitor-backend

# Frontend
cd /home/ubuntu/worldmonitor-frontend
npm update
npm run build
pm2 restart worldmonitor-frontend
```

## Scaling Considerations

- Use load balancer for multiple backend instances
- Implement Redis caching for frequently accessed data
- Use CDN for static frontend assets
- Implement database replication for high availability
- Use message queue (RabbitMQ/Redis) for background jobs

## Monitoring & Alerts

### Setup Monitoring

```bash
# Install monitoring tools
npm install -g pm2-monitoring

# Enable PM2 monitoring
pm2 web
# Access at http://localhost:9615
```

### Health Checks

```bash
# Setup cron job for health checks
*/5 * * * * curl -f http://localhost:3000/health || pm2 restart worldmonitor-backend
*/5 * * * * curl -f http://localhost:3001 || pm2 restart worldmonitor-frontend
```

## Troubleshooting

### Backend won't start
```bash
# Check logs
pm2 logs worldmonitor-backend

# Verify database connection
psql postgresql://worldmonitor_user@localhost/worldmonitor

# Check port availability
lsof -i :3000
```

### Frontend not loading
```bash
# Check Nginx
sudo nginx -t
sudo systemctl status nginx

# Check PM2
pm2 status
pm2 logs worldmonitor-frontend
```

### Database issues
```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# Restart PostgreSQL
sudo systemctl restart postgresql

# Restore from backup
psql worldmonitor < /backups/worldmonitor_backup.sql
```

## Performance Tuning

### PostgreSQL

```sql
-- Add indexes for faster queries
CREATE INDEX idx_events_timestamp ON events(timestamp DESC);
CREATE INDEX idx_events_severity ON events(severity);
CREATE INDEX idx_news_published ON news_articles(published_at DESC);
CREATE INDEX idx_aircraft_lat_lon ON aircraft(latitude, longitude);
CREATE INDEX idx_ships_lat_lon ON ships(latitude, longitude);
```

### Node.js

```bash
# Set environment variables
export NODE_ENV=production
export UV_THREADPOOL_SIZE=128

# Run with clustering
pm2 start dist/index.js -i max --name "worldmonitor-backend"
```

## Security Hardening

```bash
# Firewall rules
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable

# Fail2ban for brute force protection
sudo apt install -y fail2ban
sudo systemctl enable fail2ban
sudo systemctl start fail2ban
```

## Backup & Recovery

```bash
# Full system backup
sudo tar -czf /backups/worldmonitor-full-$(date +%Y%m%d).tar.gz \
  /home/ubuntu/worldmonitor-* \
  /var/lib/postgresql

# Restore
sudo tar -xzf /backups/worldmonitor-full-20240315.tar.gz -C /
```
