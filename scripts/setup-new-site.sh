#!/bin/bash

# Script per configurare un nuovo sito sul VPS
# Uso: ./setup-new-site.sh nome_sito porta_app

SITE_NAME=$1
PORT=$2
DB_NAME="${SITE_NAME}_db"
DB_USER="${SITE_NAME}_user"
DB_PASS=$(openssl rand -base64 32)

if [ -z "$SITE_NAME" ] || [ -z "$PORT" ]; then
    echo "Uso: ./setup-new-site.sh nome_sito porta_app"
    echo "Esempio: ./setup-new-site.sh hotelpescara 3002"
    exit 1
fi

echo "Configurazione nuovo sito: $SITE_NAME sulla porta $PORT"

# 1. Crea database PostgreSQL
sudo -u postgres psql <<EOF
CREATE USER $DB_USER WITH ENCRYPTED PASSWORD '$DB_PASS';
CREATE DATABASE $DB_NAME OWNER $DB_USER;
GRANT ALL PRIVILEGES ON DATABASE $DB_NAME TO $DB_USER;
\q
EOF

# 2. Clona repository del sito
cd /var/www
git clone https://github.com/tuousername/$SITE_NAME.git
cd $SITE_NAME

# 3. Configura ambiente
cp .env.example .env.production
sed -i "s/DATABASE_URL=.*/DATABASE_URL=postgresql:\/\/$DB_USER:$DB_PASS@localhost:5432\/$DB_NAME/" .env.production
sed -i "s/PORT=.*/PORT=$PORT/" .env.production

# 4. Installa e builda
npm install
npm run build

# 5. Setup PM2
cat > ecosystem.config.js <<EOF
module.exports = {
  apps: [{
    name: '$SITE_NAME',
    script: 'server/index.js',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '512M',
    env: {
      NODE_ENV: 'production',
      PORT: $PORT
    }
  }]
};
EOF

pm2 start ecosystem.config.js
pm2 save

# 6. Configura Nginx
cat > /etc/nginx/sites-available/$SITE_NAME <<EOF
server {
    listen 80;
    server_name $SITE_NAME.com www.$SITE_NAME.com;

    location / {
        proxy_pass http://localhost:$PORT;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }
}
EOF

ln -s /etc/nginx/sites-available/$SITE_NAME /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx

echo "Sito $SITE_NAME configurato con successo!"
echo "Database: $DB_NAME"
echo "User: $DB_USER"
echo "Password: $DB_PASS"
echo "Porta: $PORT"
echo ""
echo "Per SSL: certbot --nginx -d $SITE_NAME.com -d www.$SITE_NAME.com"