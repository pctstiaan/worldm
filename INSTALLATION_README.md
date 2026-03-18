# World Monitor - Complete Installation & Deployment Guide

**Real-time Global Intelligence Dashboard with Voice Commands and Ollama AI Integration**

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [System Requirements](#system-requirements)
3. [Quick Start](#quick-start)
4. [Installation Methods](#installation-methods)
5. [Website Access](#website-access)
6. [Configuration](#configuration)
7. [SSL/TLS Setup](#ssltls-setup)
8. [Troubleshooting](#troubleshooting)
9. [Maintenance](#maintenance)

---

## 🌍 Overview

World Monitor is a comprehensive real-time intelligence dashboard that combines:

- **🗺️ Interactive Maps** - Real-time event tracking with color-coded layers
- **📰 News Intelligence** - Live feeds from major news sources with AI translation
- **🛩️ Aircraft Tracking** - Real-time military and civilian aircraft positions
- **📹 Webcam Feeds** - Live streams from hotspot regions
- **🎤 Voice Commands** - Ask questions and get AI-powered responses
- **🤖 Ollama AI** - Gemma 2B model for analysis and briefings

### Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   World Monitor System                  │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Frontend (React)          Backend (Node.js)           │
│  ┌──────────────┐          ┌──────────────┐           │
│  │ Website      │◄────────►│ REST API     │           │
│  │ Mobile App   │          │ Port: 3000   │           │
│  └──────────────┘          └──────────────┘           │
│                                  │                     │
│                    ┌─────────────┼─────────────┐       │
│                    │             │             │       │
│              PostgreSQL    Ollama AI      External     │
│              Database      (Gemma 2B)      APIs        │
│              (Port 5432)    (192.168.8.137) │         │
│                                             │         │
│                    ┌────────────────────────┘         │
│                    │                                  │
│            ┌───────▼────────┐                        │
│            │ Data Sources   │                        │
│            ├────────────────┤                        │
│            │ airplanes.live │                        │
│            │ RSS Feeds      │                        │
│            │ AIS Tracking   │                        │
│            │ Webcam APIs    │                        │
│            └────────────────┘                        │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## 💻 System Requirements

### Minimum Specifications
- **OS**: Ubuntu 20.04 LTS or later
- **CPU**: 2 cores (4+ recommended)
- **RAM**: 2GB minimum (4GB+ recommended)
- **Disk**: 10GB free space
- **Network**: Stable internet connection

### Required Services
- **Node.js**: 18.x or later
- **PostgreSQL**: 12 or later
- **Nginx**: Latest stable
- **Ollama Server**: Running on network (192.168.8.137:11434)

### Required Ports
| Port | Service | Purpose |
|------|---------|---------|
| 80 | HTTP | Website access |
| 443 | HTTPS | Secure website (optional) |
| 3000 | Backend API | REST API endpoints |
| 5432 | PostgreSQL | Database |

---

## 🚀 Quick Start

### 1. Automated Installation (Easiest)

```bash
# Download the installation script
wget https://raw.githubusercontent.com/yourusername/worldmonitor/main/install.sh

# Make it executable
chmod +x install.sh

# Run with sudo
sudo ./install.sh

# Follow the prompts
```

**That's it!** The script will:
- ✅ Update system packages
- ✅ Install Node.js, PostgreSQL, Nginx
- ✅ Create database and user
- ✅ Clone repositories
- ✅ Install dependencies
- ✅ Build frontend and backend
- ✅ Configure Nginx
- ✅ Start services
- ✅ Set up SSL (optional)

### 2. Docker Installation (Recommended for Production)

```bash
# Clone repositories
mkdir worldmonitor && cd worldmonitor
git clone https://github.com/yourusername/worldmonitor-backend.git
git clone https://github.com/yourusername/worldmonitor-frontend.git

# Create environment file
cat > .env << EOF
DB_PASSWORD=your_secure_password
OLLAMA_URL=http://192.168.8.137:11434
EOF

# Start all services
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

### 3. Manual Installation

See [UBUNTU_DEPLOYMENT.md](UBUNTU_DEPLOYMENT.md) for detailed step-by-step instructions.

---

## 🌐 Website Access

### After Installation

| Component | URL | Purpose |
|-----------|-----|---------|
| **Frontend** | `http://yourdomain.com` | Main dashboard |
| **Backend API** | `http://localhost:3000/api` | REST API |
| **Health Check** | `http://localhost:3000/health` | Service status |

### Default Access (Local Development)

```
Frontend:  http://localhost:3001
Backend:   http://localhost:3000
Database:  localhost:5432
```

### Features Available

✅ **Map Dashboard** - Real-time event tracking  
✅ **News Feed** - Live intelligence updates  
✅ **Aircraft Tracking** - Real-time flight data  
✅ **Webcam Viewer** - Live streams  
✅ **Voice Commands** - Ask questions, get AI responses  
✅ **System Status** - Service health monitoring  

---

## ⚙️ Configuration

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

### Environment Variables Template

Copy and customize `.env.template`:

```bash
cp .env.template .env
nano .env  # Edit with your values
```

---

## 🔒 SSL/TLS Setup

### Automatic SSL Setup

```bash
# Run the SSL setup script
sudo bash setup-ssl.sh yourdomain.com

# This will:
# ✅ Install Certbot
# ✅ Generate Let's Encrypt certificate
# ✅ Configure Nginx for HTTPS
# ✅ Set up auto-renewal
```

### Manual SSL Setup

```bash
# Install Certbot
sudo apt-get install -y certbot python3-certbot-nginx

# Generate certificate
sudo certbot --nginx -d yourdomain.com

# Verify auto-renewal
sudo systemctl status certbot.timer
```

### Verify SSL

```bash
# Check certificate
sudo certbot certificates

# Test HTTPS
curl -I https://yourdomain.com

# SSL Labs test
# Visit: https://www.ssllabs.com/ssltest/analyze.html?d=yourdomain.com
```

---

## 🔧 Verification & Testing

### Check Service Status

```bash
# Backend service
sudo systemctl status worldmonitor-backend.service

# Nginx
sudo systemctl status nginx

# PostgreSQL
sudo systemctl status postgresql

# All services
systemctl status worldmonitor-backend.service postgresql nginx
```

### Test Connectivity

```bash
# Test backend API
curl http://localhost:3000/health

# Test frontend
curl http://localhost/

# Test database
psql -U worldmonitor -d worldmonitor -c "SELECT version();"

# Test Ollama
curl http://192.168.8.137:11434/api/tags
```

### View Logs

```bash
# Backend logs
journalctl -u worldmonitor-backend.service -f

# Nginx access logs
tail -f /var/log/nginx/worldmonitor_access.log

# Nginx error logs
tail -f /var/log/nginx/worldmonitor_error.log

# PostgreSQL logs
sudo tail -f /var/log/postgresql/postgresql-*.log
```

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| `INSTALLATION_README.md` | This file - Installation overview |
| `UBUNTU_DEPLOYMENT.md` | Detailed Ubuntu deployment guide |
| `WEBSITE_GUIDE.md` | Website usage and features guide |
| `DEPLOYMENT.md` | General deployment documentation |
| `README.md` | Project overview |

---

## 🚨 Troubleshooting

### Website Won't Load

```bash
# Check if Nginx is running
sudo systemctl status nginx

# Check Nginx configuration
sudo nginx -t

# View Nginx logs
sudo tail -f /var/log/nginx/worldmonitor_error.log

# Restart Nginx
sudo systemctl restart nginx
```

### Backend API Not Responding

```bash
# Check backend service
sudo systemctl status worldmonitor-backend.service

# View backend logs
journalctl -u worldmonitor-backend.service -n 50

# Check if port 3000 is listening
sudo lsof -i :3000

# Restart backend
sudo systemctl restart worldmonitor-backend.service
```

### Database Connection Error

```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# Test database connection
psql -U worldmonitor -d worldmonitor -h localhost

# Check database credentials in .env
cat /opt/worldmonitor/backend/.env | grep DATABASE_URL

# View PostgreSQL logs
sudo tail -f /var/log/postgresql/postgresql-*.log
```

### Ollama Connection Failed

```bash
# Test Ollama connectivity
curl http://192.168.8.137:11434/api/tags

# Check backend logs for Ollama errors
journalctl -u worldmonitor-backend.service | grep -i ollama

# Update Ollama URL if needed
sudo nano /opt/worldmonitor/backend/.env

# Restart backend
sudo systemctl restart worldmonitor-backend.service
```

### High Memory Usage

```bash
# Check memory usage
free -h

# Check Node.js memory
ps aux | grep node

# Check PostgreSQL memory
ps aux | grep postgres

# Increase swap if needed
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
```

---

## 🔄 Maintenance

### Regular Backups

```bash
# Backup database
sudo -u postgres pg_dump worldmonitor > backup_$(date +%Y%m%d).sql

# Backup application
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

### Performance Tuning

```bash
# Increase file descriptors
sudo nano /etc/security/limits.conf

# Optimize PostgreSQL
sudo nano /etc/postgresql/*/main/postgresql.conf

# Optimize Nginx
sudo nano /etc/nginx/nginx.conf
```

---

## 📊 System Monitoring

### Key Metrics to Monitor

| Metric | Threshold | Action |
|--------|-----------|--------|
| CPU Usage | > 80% | Optimize queries, scale up |
| Memory Usage | > 85% | Increase RAM, optimize code |
| Disk Usage | > 90% | Clean logs, archive data |
| API Response Time | > 1s | Check database, optimize |
| Error Rate | > 1% | Review logs, fix bugs |

### Monitoring Commands

```bash
# Real-time monitoring
htop

# Process monitoring
ps aux | grep node

# Network monitoring
netstat -an | grep ESTABLISHED

# Disk I/O
iostat -x 1

# System load
uptime
```

---

## 🎓 Learning Resources

- **Ollama Documentation**: https://ollama.ai
- **PostgreSQL Docs**: https://www.postgresql.org/docs/
- **Nginx Docs**: https://nginx.org/en/docs/
- **Node.js Docs**: https://nodejs.org/en/docs/
- **React Docs**: https://react.dev
- **Let's Encrypt**: https://letsencrypt.org/

---

## 📞 Support & Help

### Getting Help

1. **Check logs**: `journalctl -u worldmonitor-backend.service -f`
2. **Review documentation**: See files listed above
3. **Test connectivity**: Use curl commands provided
4. **Restart services**: `sudo systemctl restart worldmonitor-backend.service`

### Reporting Issues

Include:
- Error messages from logs
- Steps to reproduce
- System information (`uname -a`)
- Service status output

---

## 📝 Useful Commands

### Service Management

```bash
# Start/stop/restart
sudo systemctl start worldmonitor-backend.service
sudo systemctl stop worldmonitor-backend.service
sudo systemctl restart worldmonitor-backend.service

# Enable/disable auto-start
sudo systemctl enable worldmonitor-backend.service
sudo systemctl disable worldmonitor-backend.service

# View status
sudo systemctl status worldmonitor-backend.service
```

### Database Management

```bash
# Connect to database
psql -U worldmonitor -d worldmonitor

# Backup
pg_dump -U worldmonitor worldmonitor > backup.sql

# Restore
psql -U worldmonitor worldmonitor < backup.sql
```

### File Management

```bash
# View installation
ls -la /opt/worldmonitor/

# View logs
tail -f /var/log/nginx/worldmonitor_access.log
tail -f /var/log/nginx/worldmonitor_error.log

# Edit configuration
sudo nano /opt/worldmonitor/backend/.env
```

---

## ✅ Post-Installation Checklist

- [ ] Installation script completed successfully
- [ ] All services are running (check `systemctl status`)
- [ ] Backend API responds to health check
- [ ] Frontend loads in browser
- [ ] Database is accessible
- [ ] Ollama server is reachable
- [ ] SSL certificate is installed (if applicable)
- [ ] Firewall rules are configured
- [ ] Backups are scheduled
- [ ] Monitoring is set up

---

## 🎉 You're Done!

Your World Monitor system is now ready to use!

### Next Steps

1. **Access the dashboard**: Open `http://yourdomain.com` in your browser
2. **Test voice commands**: Try asking a question in the Voice tab
3. **Monitor the system**: Check the System Status tab
4. **Review logs**: Monitor `journalctl -u worldmonitor-backend.service -f`
5. **Set up backups**: Schedule regular database backups

---

## 📄 License

World Monitor is provided as-is for deployment and use.

---

**Version**: 1.0.0  
**Last Updated**: March 2026  
**Maintained By**: World Monitor Team
