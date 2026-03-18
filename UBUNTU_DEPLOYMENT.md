# World Monitor - Ubuntu Server Deployment Guide

Complete guide for deploying World Monitor on Ubuntu servers with Ollama AI integration.

## Table of Contents

1. [Quick Start](#quick-start)
2. [System Requirements](#system-requirements)
3. [Installation Methods](#installation-methods)
4. [Configuration](#configuration)
5. [Post-Installation](#post-installation)
6. [Troubleshooting](#troubleshooting)
7. [Maintenance](#maintenance)

---

## Quick Start

### Automated Installation (Recommended)

```bash
# Download and run the installation script
sudo bash install.sh

# Or with custom settings
sudo DOMAIN=yourdomain.com OLLAMA_URL=http://192.168.8.137:11434 ENABLE_SSL=true bash install.sh
```

### Docker Installation

```bash
# Clone repositories
git clone https://github.com/yourusername/worldmonitor-backend.git
git clone https://github.com/yourusername/worldmonitor-frontend.git

# Start with Docker Compose
docker-compose up -d

# Check status
docker-compose ps
```

---

## System Requirements

### Minimum Specifications
- **OS**: Ubuntu 20.04 LTS or later
- **CPU**: 2 cores
- **RAM**: 2GB minimum (4GB recommended)
- **Disk**: 10GB free space
- **Network**: Stable internet connection

### Required Ports
- **80** (HTTP)
- **443** (HTTPS, optional)
- **3000** (Backend API)
- **3001** (Frontend dev)
- **5432** (PostgreSQL)

### Network Requirements
- Access to Ollama server (default: `http://192.168.8.137:11434`)
- Access to external APIs:
  - `https://api.airplanes.live/v2` (Aircraft tracking)
  - RSS feeds (News sources)
  - AIS ship tracking APIs

---

## Installation Methods

### Method 1: Automated Script (Easiest)

```bash
# 1. Download the script
wget https://raw.githubusercontent.com/yourusername/worldmonitor/main/install.sh

# 2. Make it executable
chmod +x install.sh

# 3. Run with sudo
sudo ./install.sh

# 4. Follow the prompts
```

**Environment Variables:**
```bash
INSTALL_DIR=/opt/worldmonitor        # Installation directory
BACKEND_PORT=3000                    # Backend port
FRONTEND_PORT=3001                   # Frontend port
DOMAIN=localhost                     # Domain name
OLLAMA_URL=http://192.168.8.137:11434  # Ollama server URL
ENABLE_SSL=false                     # Enable SSL/TLS
```

### Method 2: Docker Compose (Recommended for Production)

```bash
# 1. Clone repositories
mkdir worldmonitor && cd worldmonitor
git clone https://github.com/yourusername/worldmonitor-backend.git
git clone https://github.com/yourusername/worldmonitor-frontend.git

# 2. Create environment file
cat > .env << EOF
DB_PASSWORD=your_secure_password_here
OLLAMA_URL=http://192.168.8.137:11434
EOF

# 3. Start services
docker-compose up -d

# 4. Check logs
docker-compose logs -f
```

### Method 3: Manual Installation

```bash
# 1. Update system
sudo apt-get update && sudo apt-get upgrade -y

# 2. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 3. Install PostgreSQL
sudo apt-get install -y postgresql postgresql-contrib

# 4. Install Nginx
sudo apt-get install -y nginx

# 5. Create database
sudo -u postgres psql << EOF
CREATE DATABASE worldmonitor;
CREATE USER worldmonitor WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE worldmonitor TO worldmonitor;
EOF

# 6. Clone and setup backend
git clone https://github.com/yourusername/worldmonitor-backend.git
cd worldmonitor-backend
npm install
npm run build

# 7. Clone and setup frontend
git clone https://github.com/yourusername/worldmonitor-frontend.git
cd worldmonitor-frontend
npm install
npm run build

# 8. Configure Nginx (see nginx.conf)
sudo cp nginx.conf /etc/nginx/sites-available/worldmonitor
sudo ln -s /etc/nginx/sites-available/worldmonitor /etc/nginx/sites-enabled/
sudo systemctl reload nginx

# 9. Start backend service
sudo systemctl start worldmonitor-backend
```

---

## Configuration

### Backend Configuration

Edit `/opt/worldmonitor/backend/.env`:

```env
# Server
PORT=3000
NODE_ENV=production

# Database
DATABASE_URL=postgresql://worldmonitor:password@localhost:5432/worldmonitor

# Ollama AI
OLLAMA_URL=http://192.168.8.137:11434
OLLAMA_MODEL=gemma:2b

# External APIs
AIRPLANES_LIVE_API=https://api.airplanes.live/v2

# CORS
CORS_ORIGIN=http://localhost:3001,https://yourdomain.com

# Logging
LOG_LEVEL=info
```

### Frontend Configuration

Edit `/opt/worldmonitor/frontend/.env.production`:

```env
VITE_API_URL=http://localhost:3000
VITE_APP_NAME=World Monitor
```

### Nginx Configuration

The `nginx.conf` file is automatically deployed. Key features:
- Reverse proxy for backend API
- Static file serving with caching
- WebSocket support
- Security headers
- Gzip compression
- SSL/TLS ready

### SSL/TLS Setup

```bash
# Install Certbot
sudo apt-get install -y certbot python3-certbot-nginx

# Generate certificate
sudo certbot --nginx -d yourdomain.com

# Auto-renewal is enabled by default
sudo systemctl enable certbot.timer
```

---

## Post-Installation

### Verify Installation

```bash
# Check backend
curl http://localhost:3000/health

# Check frontend
curl http://localhost/

# Check database
psql -U worldmonitor -d worldmonitor -c "SELECT version();"

# Check services
systemctl status worldmonitor-backend.service
systemctl status nginx
systemctl status postgresql
```

### Initial Setup

1. **Access the dashboard**: Open `http://yourdomain.com` in a browser
2. **Verify Ollama connection**: Check System Status tab
3. **Test voice commands**: Try asking a question in the Voice tab
4. **Monitor logs**: `journalctl -u worldmonitor-backend.service -f`

### Create Admin User (Optional)

```bash
# Connect to database
psql -U worldmonitor -d worldmonitor

# Create admin user
INSERT INTO users (email, password, role, created_at) 
VALUES ('admin@example.com', 'hashed_password', 'admin', NOW());
```

---

## Troubleshooting

### Backend Won't Start

```bash
# Check logs
journalctl -u worldmonitor-backend.service -n 50

# Check port availability
sudo lsof -i :3000

# Restart service
sudo systemctl restart worldmonitor-backend.service
```

### Database Connection Error

```bash
# Test PostgreSQL connection
psql -U worldmonitor -d worldmonitor -h localhost

# Check PostgreSQL status
sudo systemctl status postgresql

# View PostgreSQL logs
sudo tail -f /var/log/postgresql/postgresql-*.log
```

### Nginx Not Proxying Requests

```bash
# Test Nginx configuration
sudo nginx -t

# Check Nginx logs
sudo tail -f /var/log/nginx/error.log

# Reload Nginx
sudo systemctl reload nginx
```

### Ollama Connection Failed

```bash
# Test Ollama connectivity
curl http://192.168.8.137:11434/api/tags

# Check backend logs for Ollama errors
journalctl -u worldmonitor-backend.service | grep -i ollama

# Update Ollama URL in .env
sudo nano /opt/worldmonitor/backend/.env
sudo systemctl restart worldmonitor-backend.service
```

### High Memory Usage

```bash
# Check memory usage
free -h

# Check Node.js memory
ps aux | grep node

# Increase swap (if needed)
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
```

---

## Maintenance

### Regular Backups

```bash
# Backup database
sudo -u postgres pg_dump worldmonitor > backup_$(date +%Y%m%d).sql

# Backup application files
tar -czf worldmonitor_backup_$(date +%Y%m%d).tar.gz /opt/worldmonitor/

# Backup to external storage
scp backup_*.sql user@backup-server:/backups/
```

### Update Application

```bash
# Backend update
cd /opt/worldmonitor/backend
git pull origin main
npm install
npm run build
sudo systemctl restart worldmonitor-backend.service

# Frontend update
cd /opt/worldmonitor/frontend
git pull origin main
npm install
npm run build
sudo systemctl reload nginx
```

### Monitor System Health

```bash
# CPU and Memory
top -b -n 1 | head -20

# Disk usage
df -h

# Network connections
netstat -an | grep ESTABLISHED

# Service status
systemctl status worldmonitor-backend.service postgresql nginx
```

### Log Rotation

The system automatically rotates logs. To configure:

```bash
# Edit logrotate config
sudo nano /etc/logrotate.d/worldmonitor

# Add:
/var/log/nginx/worldmonitor*.log {
    daily
    rotate 14
    compress
    delaycompress
    notifempty
    create 0640 www-data www-data
    sharedscripts
}
```

### Performance Tuning

```bash
# Increase file descriptors
sudo nano /etc/security/limits.conf
# Add: * soft nofile 65536
#      * hard nofile 65536

# Optimize PostgreSQL
sudo nano /etc/postgresql/*/main/postgresql.conf
# Adjust: shared_buffers, effective_cache_size, work_mem

# Optimize Nginx
sudo nano /etc/nginx/nginx.conf
# Adjust: worker_processes, worker_connections
```

---

## Useful Commands

### Service Management

```bash
# Start/stop/restart services
sudo systemctl start worldmonitor-backend.service
sudo systemctl stop worldmonitor-backend.service
sudo systemctl restart worldmonitor-backend.service

# Enable/disable auto-start
sudo systemctl enable worldmonitor-backend.service
sudo systemctl disable worldmonitor-backend.service

# View service status
sudo systemctl status worldmonitor-backend.service

# View service logs
journalctl -u worldmonitor-backend.service -f
journalctl -u worldmonitor-backend.service --since "1 hour ago"
```

### Database Management

```bash
# Connect to database
psql -U worldmonitor -d worldmonitor

# Backup database
pg_dump -U worldmonitor worldmonitor > backup.sql

# Restore database
psql -U worldmonitor worldmonitor < backup.sql

# List databases
psql -U worldmonitor -l
```

### File Management

```bash
# View installation directory
ls -la /opt/worldmonitor/

# View logs
tail -f /var/log/nginx/worldmonitor_access.log
tail -f /var/log/nginx/worldmonitor_error.log

# Edit configuration
sudo nano /opt/worldmonitor/backend/.env
sudo nano /opt/worldmonitor/frontend/.env.production
```

---

## Support & Resources

- **Documentation**: `/opt/worldmonitor/README.md`
- **Backend API**: `http://localhost:3000/api`
- **Ollama Docs**: https://ollama.ai
- **PostgreSQL Docs**: https://www.postgresql.org/docs/
- **Nginx Docs**: https://nginx.org/en/docs/

---

## License

World Monitor is provided as-is for deployment and use.

---

**Last Updated**: March 2026
**Version**: 1.0.0
