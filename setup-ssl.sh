#!/bin/bash

################################################################################
# World Monitor - SSL/TLS Certificate Setup Script
# 
# This script sets up SSL certificates using Let's Encrypt and Certbot
# 
# Usage: sudo bash setup-ssl.sh yourdomain.com
#
################################################################################

set -e

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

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
        print_error "This script must be run as root"
        exit 1
    fi
}

check_domain() {
    if [ -z "$1" ]; then
        print_error "Domain name is required"
        echo "Usage: sudo bash setup-ssl.sh yourdomain.com"
        exit 1
    fi
    
    DOMAIN=$1
    print_info "Setting up SSL for domain: $DOMAIN"
}

install_certbot() {
    print_header "Installing Certbot"
    
    if command -v certbot &> /dev/null; then
        print_info "Certbot already installed"
        return
    fi
    
    apt-get update
    apt-get install -y certbot python3-certbot-nginx
    print_success "Certbot installed"
}

generate_certificate() {
    print_header "Generating SSL Certificate"
    
    print_info "Requesting certificate from Let's Encrypt..."
    
    certbot certonly \
        --nginx \
        --non-interactive \
        --agree-tos \
        --email admin@$DOMAIN \
        -d $DOMAIN \
        -d www.$DOMAIN
    
    if [ $? -eq 0 ]; then
        print_success "SSL certificate generated successfully"
    else
        print_error "Failed to generate certificate"
        exit 1
    fi
}

update_nginx_config() {
    print_header "Updating Nginx Configuration"
    
    # Create SSL configuration
    cat > /etc/nginx/conf.d/worldmonitor-ssl.conf << EOF
# SSL Configuration for World Monitor
ssl_protocols TLSv1.2 TLSv1.3;
ssl_ciphers HIGH:!aNULL:!MD5;
ssl_prefer_server_ciphers on;
ssl_session_cache shared:SSL:10m;
ssl_session_timeout 10m;

# HSTS
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

# Security headers
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
EOF
    
    # Update main server config
    cat > /etc/nginx/sites-available/worldmonitor-ssl << EOF
# HTTP to HTTPS redirect
server {
    listen 80;
    listen [::]:80;
    server_name $DOMAIN www.$DOMAIN;
    
    location /.well-known/acme-challenge/ {
        root /var/www/certbot;
    }
    
    location / {
        return 301 https://\$server_name\$request_uri;
    }
}

# HTTPS server
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name $DOMAIN www.$DOMAIN;
    
    # SSL certificates
    ssl_certificate /etc/letsencrypt/live/$DOMAIN/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/$DOMAIN/privkey.pem;
    
    # Include SSL configuration
    include /etc/nginx/conf.d/worldmonitor-ssl.conf;
    
    # Frontend
    location / {
        root /opt/worldmonitor/frontend/dist;
        try_files \$uri \$uri/ /index.html;
        
        # Cache static assets
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
        
        # Don't cache HTML
        location ~* \.html$ {
            expires -1;
            add_header Cache-Control "no-cache, no-store, must-revalidate";
        }
    }
    
    # Backend API
    location /api/ {
        proxy_pass http://127.0.0.1:3000;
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
        proxy_pass http://127.0.0.1:3000;
        access_log off;
    }
    
    # Deny access to sensitive files
    location ~ /\. {
        deny all;
        access_log off;
        log_not_found off;
    }
    
    # Logging
    access_log /var/log/nginx/worldmonitor_ssl_access.log;
    error_log /var/log/nginx/worldmonitor_ssl_error.log;
}
EOF
    
    # Enable SSL config
    ln -sf /etc/nginx/sites-available/worldmonitor-ssl /etc/nginx/sites-enabled/
    
    # Test and reload
    nginx -t
    systemctl reload nginx
    
    print_success "Nginx configuration updated"
}

setup_auto_renewal() {
    print_header "Setting Up Auto-Renewal"
    
    # Enable certbot timer
    systemctl enable certbot.timer
    systemctl start certbot.timer
    
    # Test renewal
    certbot renew --dry-run
    
    print_success "Auto-renewal configured"
    print_info "Certificates will auto-renew 30 days before expiration"
}

verify_ssl() {
    print_header "Verifying SSL Setup"
    
    echo -e "\n${BLUE}Certificate Information:${NC}"
    certbot certificates | grep -A 5 $DOMAIN
    
    echo -e "\n${BLUE}Testing HTTPS:${NC}"
    curl -I https://$DOMAIN 2>/dev/null | head -5
    
    echo -e "\n${BLUE}SSL Test Score:${NC}"
    print_info "Visit https://www.ssllabs.com/ssltest/analyze.html?d=$DOMAIN"
}

print_summary() {
    print_header "SSL Setup Complete!"
    
    echo -e "${GREEN}Your website is now secured with SSL/TLS!${NC}\n"
    
    echo "🔒 Certificate Details:"
    echo "   Domain: $DOMAIN"
    echo "   Path: /etc/letsencrypt/live/$DOMAIN/"
    echo "   Expiration: $(certbot certificates | grep -A 2 $DOMAIN | grep expir)"
    echo ""
    
    echo "🔄 Auto-Renewal:"
    echo "   Status: Enabled"
    echo "   Check: certbot renew --dry-run"
    echo "   Logs: journalctl -u certbot.timer -f"
    echo ""
    
    echo "🌐 Access Points:"
    echo "   HTTPS: https://$DOMAIN"
    echo "   HTTP Redirect: http://$DOMAIN → https://$DOMAIN"
    echo ""
    
    echo "📊 Useful Commands:"
    echo "   View certificates: certbot certificates"
    echo "   Renew certificate: certbot renew"
    echo "   Check renewal status: systemctl status certbot.timer"
    echo "   View renewal logs: journalctl -u certbot.timer -f"
    echo ""
    
    echo "🔗 Security Resources:"
    echo "   Mozilla SSL Config: https://ssl-config.mozilla.org/"
    echo "   SSL Labs Test: https://www.ssllabs.com/ssltest/"
    echo "   OWASP Security Headers: https://owasp.org/www-project-secure-headers/"
    echo ""
}

main() {
    clear
    echo -e "${BLUE}"
    cat << "EOF"
    
    ╔═══════════════════════════════════════════════════════════╗
    ║     World Monitor - SSL/TLS Certificate Setup             ║
    ║                                                           ║
    ║  Secure your domain with Let's Encrypt                   ║
    ╚═══════════════════════════════════════════════════════════╝
    
EOF
    echo -e "${NC}"
    
    check_root
    check_domain "$1"
    install_certbot
    generate_certificate
    update_nginx_config
    setup_auto_renewal
    verify_ssl
    print_summary
}

main "$@"
