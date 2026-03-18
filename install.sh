#!/bin/bash

################################################################################
# World Monitor - Complete Installation Script for Ubuntu Server
# 
# This script automates the installation and setup of the World Monitor system
# including backend, frontend, database, and all dependencies.
#
# Usage: sudo bash install.sh
# 
# Requirements:
# - Ubuntu 20.04 LTS or later
# - Sudo privileges
# - At least 2GB RAM and 10GB disk space
#
################################################################################

set -e  # Exit on error

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
INSTALL_DIR="/opt/worldmonitor"
BACKEND_PORT=3000
FRONTEND_PORT=3001
DB_NAME="worldmonitor"
DB_USER="worldmonitor"
OLLAMA_URL="${OLLAMA_URL:-http://192.168.8.137:11434}"
DOMAIN="${DOMAIN:-localhost}"
ENABLE_SSL="${ENABLE_SSL:-false}"

# Functions
print_header() {
    echo -e "\n${BLUE}================================${NC}"
    echo -e "${BLUE}$1${NC}"
    echo -e "${BLUE}================================${NC}\n"
}

print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_info() {
    echo -e "${YELLOW}ℹ $1${NC}"
}

check_root() {
    if [[ $EUID -ne 0 ]]; then
        print_error "This script must be run as root (use sudo)"
        exit 1
    fi
}

check_ubuntu() {
    if ! grep -q "Ubuntu" /etc/os-release; then
        print_error "This script is designed for Ubuntu. Your system may not be compatible."
        exit 1
    fi
    print_success "Ubuntu system detected"
}

update_system() {
    print_header "Updating System Packages"
    apt-get update
    apt-get upgrade -y
    print_success "System packages updated"
}

install_nodejs() {
    print_header "Installing Node.js and npm"
    
    if command -v node &> /dev/null; then
        print_info "Node.js already installed: $(node -v)"
        return
    fi
    
    curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
    apt-get install -y nodejs
    
    print_success "Node.js installed: $(node -v)"
    print_success "npm installed: $(npm -v)"
}

install_postgresql() {
    print_header "Installing PostgreSQL"
    
    if command -v psql &> /dev/null; then
        print_info "PostgreSQL already installed"
        return
    fi
    
    apt-get install -y postgresql postgresql-contrib
    
    # Start PostgreSQL
    systemctl start postgresql
    systemctl enable postgresql
    
    print_success "PostgreSQL installed and started"
}

setup_database() {
    print_header "Setting up PostgreSQL Database"
    
    # Generate random password
    DB_PASSWORD=$(openssl rand -base64 32)
    
    # Create database and user
    sudo -u postgres psql << EOF
CREATE DATABASE $DB_NAME;
CREATE USER $DB_USER WITH PASSWORD '$DB_PASSWORD';
ALTER ROLE $DB_USER SET client_encoding TO 'utf8';
ALTER ROLE $DB_USER SET default_transaction_isolation TO 'read committed';
ALTER ROLE $DB_USER SET default_transaction_deferrable TO on;
ALTER ROLE $DB_USER SET default_transaction_read_only TO off;
ALTER ROLE $DB_USER SET timezone TO 'UTC';
GRANT ALL PRIVILEGES ON DATABASE $DB_NAME TO $DB_USER;
EOF
    
    print_success "Database created: $DB_NAME"
    print_success "Database user created: $DB_USER"
    print_info "Database password: $DB_PASSWORD (save this!)"
    
    # Save credentials
    echo "DATABASE_URL=postgresql://$DB_USER:$DB_PASSWORD@localhost:5432/$DB_NAME" > /tmp/db_credentials.txt
    chmod 600 /tmp/db_credentials.txt
}

install_nginx() {
    print_header "Installing Nginx"
    
    if command -v nginx &> /dev/null; then
        print_info "Nginx already installed"
        return
    fi
    
    apt-get install -y nginx
    systemctl start nginx
    systemctl enable nginx
    
    print_success "Nginx installed and started"
}

install_certbot() {
    print_header "Installing Certbot for SSL"
    
    if command -v certbot &> /dev/null; then
        print_info "Certbot already installed"
        return
    fi
    
    apt-get install -y certbot python3-certbot-nginx
    print_success "Certbot installed"
}

setup_world_monitor() {
    print_header "Setting up World Monitor Application"
    
    # Create installation directory
    mkdir -p $INSTALL_DIR
    cd $INSTALL_DIR
    
    print_info "Cloning World Monitor from GitHub..."
    
    # Clone the complete repository
    if [ ! -d ".git" ]; then
        git clone https://github.com/pctstiaan/worldm.git .
    else
        git pull origin main
    fi
    
    # Verify all components exist
    if [ ! -d "backend" ] || [ ! -d "frontend" ]; then
        print_error "Backend or frontend directory not found"
        exit 1
    fi
    
    print_success "World Monitor repository cloned"
}

setup_backend() {
    print_header "Setting up Backend Server"
    
    cd $INSTALL_DIR/backend
    
    # Install dependencies
    npm install
    
    # Create .env file
    cat > .env << EOF
PORT=$BACKEND_PORT
NODE_ENV=production
DATABASE_URL=postgresql://$DB_USER:$DB_PASSWORD@localhost:5432/$DB_NAME
OLLAMA_URL=$OLLAMA_URL
OLLAMA_MODEL=gemma:2b
AIRPLANES_LIVE_API=https://api.airplanes.live/v2
CORS_ORIGIN=http://localhost:$FRONTEND_PORT,https://$DOMAIN
LOG_LEVEL=info
EOF
    
    # Build backend
    npm run build
    
    print_success "Backend setup complete"
}

setup_frontend() {
    print_header "Setting up Frontend Website"
    
    cd $INSTALL_DIR/frontend
    
    # Install dependencies
    npm install
    
    # Create .env file
    cat > .env.production << EOF
VITE_API_URL=http://localhost:$BACKEND_PORT
VITE_APP_NAME=World Monitor
EOF
    
    # Build frontend
    npm run build
    
    print_success "Frontend built and ready"
}

setup_nginx_config() {
    print_header "Configuring Nginx"
    
    # Create Nginx configuration
    cat > /etc/nginx/sites-available/worldmonitor << EOF
upstream backend {
    server 127.0.0.1:$BACKEND_PORT;
}

server {
    listen 80;
    server_name $DOMAIN;
    client_max_body_size 50M;

    # Frontend
    location / {
        root $INSTALL_DIR/frontend/dist;
        try_files \$uri \$uri/ /index.html;
        expires 1d;
        add_header Cache-Control "public, immutable";
    }

    # Backend API
    location /api/ {
        proxy_pass http://backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }

    # Health check
    location /health {
        proxy_pass http://backend;
        access_log off;
    }
}
EOF
    
    # Enable site
    ln -sf /etc/nginx/sites-available/worldmonitor /etc/nginx/sites-enabled/
    rm -f /etc/nginx/sites-enabled/default
    
    # Test and reload
    nginx -t
    systemctl reload nginx
    
    print_success "Nginx configured"
}

setup_ssl() {
    if [ "$ENABLE_SSL" = "true" ] && [ "$DOMAIN" != "localhost" ]; then
        print_header "Setting up SSL Certificate"
        
        certbot --nginx -d $DOMAIN --non-interactive --agree-tos -m admin@$DOMAIN
        
        print_success "SSL certificate installed"
    fi
}

setup_systemd_service() {
    print_header "Creating Systemd Service for Backend"
    
    cat > /etc/systemd/system/worldmonitor-backend.service << EOF
[Unit]
Description=World Monitor Backend Service
After=network.target postgresql.service

[Service]
Type=simple
User=www-data
WorkingDirectory=$INSTALL_DIR/backend
Environment="NODE_ENV=production"
ExecStart=/usr/bin/node dist/index.js
Restart=always
RestartSec=10
StandardOutput=journal
StandardError=journal

[Install]
WantedBy=multi-user.target
EOF
    
    systemctl daemon-reload
    systemctl enable worldmonitor-backend.service
    systemctl start worldmonitor-backend.service
    
    print_success "Systemd service created and started"
}

setup_firewall() {
    print_header "Configuring Firewall"
    
    if command -v ufw &> /dev/null; then
        ufw allow 22/tcp
        ufw allow 80/tcp
        ufw allow 443/tcp
        ufw --force enable
        
        print_success "Firewall configured"
    fi
}

check_services() {
    print_header "Checking Services Status"
    
    echo -e "\n${BLUE}PostgreSQL:${NC}"
    systemctl status postgresql --no-pager | grep -E "Active|running"
    
    echo -e "\n${BLUE}Nginx:${NC}"
    systemctl status nginx --no-pager | grep -E "Active|running"
    
    echo -e "\n${BLUE}Backend Service:${NC}"
    systemctl status worldmonitor-backend.service --no-pager | grep -E "Active|running"
}

print_summary() {
    print_header "Installation Complete!"
    
    echo -e "${GREEN}World Monitor is now installed and running!${NC}\n"
    
    echo "📍 Access Points:"
    echo "   Frontend:  http://$DOMAIN"
    echo "   Backend:   http://localhost:$BACKEND_PORT"
    echo "   API Docs:  http://localhost:$BACKEND_PORT/api"
    echo ""
    
    echo "🗄️  Database:"
    echo "   Host:     localhost"
    echo "   Database: $DB_NAME"
    echo "   User:     $DB_USER"
    echo "   (Password saved in /tmp/db_credentials.txt)"
    echo ""
    
    echo "🤖 Ollama Server:"
    echo "   URL: $OLLAMA_URL"
    echo ""
    
    echo "📁 Installation Directory:"
    echo "   $INSTALL_DIR"
    echo ""
    
    echo "🔧 Useful Commands:"
    echo "   View logs:        journalctl -u worldmonitor-backend.service -f"
    echo "   Restart backend:  systemctl restart worldmonitor-backend.service"
    echo "   Check status:     systemctl status worldmonitor-backend.service"
    echo "   View Nginx logs:  tail -f /var/log/nginx/access.log"
    echo ""
    
    if [ "$ENABLE_SSL" = "true" ] && [ "$DOMAIN" != "localhost" ]; then
        echo "🔒 SSL Certificate:"
        echo "   Domain: $DOMAIN"
        echo "   Auto-renewal: Enabled (via certbot)"
        echo ""
    fi
    
    echo -e "${YELLOW}Next Steps:${NC}"
    echo "1. Verify all services are running: systemctl status worldmonitor-backend.service"
    echo "2. Check backend connectivity: curl http://localhost:$BACKEND_PORT/health"
    echo "3. Open frontend in browser: http://$DOMAIN"
    echo "4. Configure Ollama URL if different: edit $INSTALL_DIR/backend/.env"
    echo ""
}

# Main installation flow
main() {
    clear
    echo -e "${BLUE}"
    cat << "EOF"
    
    ╔═══════════════════════════════════════════════════════════╗
    ║     World Monitor - Ubuntu Server Installation Script     ║
    ║                                                           ║
    ║  Real-time Global Intelligence Dashboard                ║
    ║  with Ollama AI Integration                             ║
    ╚═══════════════════════════════════════════════════════════╝
    
EOF
    echo -e "${NC}"
    
    # Pre-checks
    check_root
    check_ubuntu
    
    # Installation steps
    update_system
    install_nodejs
    install_postgresql
    setup_database
    install_nginx
    install_certbot
    setup_world_monitor
    setup_backend
    setup_frontend
    setup_nginx_config
    setup_ssl
    setup_systemd_service
    setup_firewall
    
    # Verification
    sleep 3
    check_services
    
    # Summary
    print_summary
}

# Run main function
main "$@"
