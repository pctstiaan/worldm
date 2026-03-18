# World Monitor - Quick Start Guide

Get World Monitor running on your Ubuntu server in 5 minutes!

## Prerequisites

- Ubuntu 20.04 LTS or later
- Sudo access
- At least 2GB RAM and 10GB disk space
- Internet connection
- Ollama server running at `http://192.168.8.137:11434` (or update the URL during installation)

## Installation

### Step 1: Clone the Repository

```bash
git clone https://github.com/pctstiaan/worldm.git
cd worldm
```

### Step 2: Run the Installation Script

```bash
sudo bash install.sh
```

The script will:
- ✅ Update system packages
- ✅ Install Node.js, PostgreSQL, Nginx
- ✅ Create database and user
- ✅ Clone and build backend and frontend
- ✅ Configure Nginx reverse proxy
- ✅ Set up systemd service for backend
- ✅ Configure firewall
- ✅ Start all services

### Step 3: Access the Application

After installation completes, open your browser and visit:

```
http://yourdomain.com
```

Or locally:

```
http://localhost
```

## Configuration

### Environment Variables

Edit `/opt/worldmonitor/backend/.env` to customize:

```bash
sudo nano /opt/worldmonitor/backend/.env
```

Key variables:
- `OLLAMA_URL` - Ollama server address (default: http://192.168.8.137:11434)
- `CORS_ORIGIN` - Allowed domains
- `LOG_LEVEL` - Logging level (info, debug, error)

### SSL/TLS Setup

To enable HTTPS with Let's Encrypt:

```bash
sudo bash setup-ssl.sh yourdomain.com
```

## Verification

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

### Test API Connectivity

```bash
# Backend health check
curl http://localhost:3000/health

# Frontend
curl http://localhost/

# Database
psql -U worldmonitor -d worldmonitor -h localhost -c "SELECT version();"
```

### View Logs

```bash
# Backend logs
journalctl -u worldmonitor-backend.service -f

# Nginx access logs
tail -f /var/log/nginx/worldmonitor_access.log

# Nginx error logs
tail -f /var/log/nginx/worldmonitor_error.log
```

## Common Tasks

### Restart Services

```bash
# Restart backend
sudo systemctl restart worldmonitor-backend.service

# Reload Nginx
sudo systemctl reload nginx

# Restart all services
sudo systemctl restart worldmonitor-backend.service postgresql nginx
```

### Update Application

```bash
cd /opt/worldmonitor

# Backend update
cd backend
git pull origin main
npm install
npm run build
sudo systemctl restart worldmonitor-backend.service

# Frontend update
cd ../frontend
git pull origin main
npm install
npm run build
sudo systemctl reload nginx
```

### Backup Database

```bash
# Backup to file
sudo -u postgres pg_dump worldmonitor > backup_$(date +%Y%m%d).sql

# Backup to external storage
scp backup_*.sql user@backup-server:/backups/
```

### View System Status

```bash
# Check installation directory
ls -la /opt/worldmonitor/

# Check database
psql -U worldmonitor -d worldmonitor -l

# Check services
systemctl status worldmonitor-backend.service postgresql nginx

# Check ports
sudo lsof -i :80,443,3000,5432
```

## Troubleshooting

### Installation Failed

1. Check system requirements: `uname -a`, `free -h`, `df -h`
2. Review logs: `journalctl -u worldmonitor-backend.service -n 50`
3. Check internet connection: `ping github.com`
4. Verify sudo access: `sudo whoami`

### Backend Won't Start

```bash
# Check logs
journalctl -u worldmonitor-backend.service -f

# Check port availability
sudo lsof -i :3000

# Restart service
sudo systemctl restart worldmonitor-backend.service
```

### Database Connection Error

```bash
# Test PostgreSQL
psql -U worldmonitor -d worldmonitor -h localhost

# Check credentials in .env
cat /opt/worldmonitor/backend/.env | grep DATABASE_URL

# Check PostgreSQL status
sudo systemctl status postgresql
```

### Ollama Connection Failed

```bash
# Test Ollama connectivity
curl http://192.168.8.137:11434/api/tags

# Update Ollama URL
sudo nano /opt/worldmonitor/backend/.env

# Restart backend
sudo systemctl restart worldmonitor-backend.service
```

### Website Not Loading

```bash
# Check Nginx status
sudo systemctl status nginx

# Test Nginx configuration
sudo nginx -t

# Check Nginx logs
sudo tail -f /var/log/nginx/worldmonitor_error.log

# Restart Nginx
sudo systemctl restart nginx
```

## Performance Tuning

### Increase File Descriptors

```bash
sudo nano /etc/security/limits.conf

# Add these lines:
* soft nofile 65536
* hard nofile 65536
```

### Optimize PostgreSQL

```bash
sudo nano /etc/postgresql/*/main/postgresql.conf

# Adjust these settings based on your system:
shared_buffers = 256MB
effective_cache_size = 1GB
work_mem = 16MB
```

### Monitor System Resources

```bash
# Real-time monitoring
htop

# Check memory usage
free -h

# Check disk usage
df -h

# Check network connections
netstat -an | grep ESTABLISHED
```

## Useful Commands

```bash
# Service management
sudo systemctl start worldmonitor-backend.service
sudo systemctl stop worldmonitor-backend.service
sudo systemctl restart worldmonitor-backend.service
sudo systemctl enable worldmonitor-backend.service
sudo systemctl disable worldmonitor-backend.service

# View logs
journalctl -u worldmonitor-backend.service -f
journalctl -u worldmonitor-backend.service --since "1 hour ago"

# Database management
psql -U worldmonitor -d worldmonitor
pg_dump -U worldmonitor worldmonitor > backup.sql
psql -U worldmonitor worldmonitor < backup.sql

# File management
ls -la /opt/worldmonitor/
tail -f /var/log/nginx/worldmonitor_access.log
tail -f /var/log/nginx/worldmonitor_error.log

# System information
uname -a
lsb_release -a
systemctl list-units --type=service --state=running
```

## Next Steps

1. **Configure Ollama URL** — Update `OLLAMA_URL` in backend .env if using a different server
2. **Set up SSL** — Run `sudo bash setup-ssl.sh yourdomain.com` for HTTPS
3. **Configure Firewall** — Adjust firewall rules for your network
4. **Set up Backups** — Schedule regular database backups
5. **Monitor System** — Set up monitoring and alerts

## Support

For detailed documentation, see:
- **INSTALLATION_README.md** — Complete installation guide
- **UBUNTU_DEPLOYMENT.md** — Detailed deployment instructions
- **WEBSITE_GUIDE.md** — Website usage guide
- **README.md** — Project overview

## License

World Monitor is provided as-is for deployment and use.

---

**Version**: 1.0.0  
**Last Updated**: March 2026
