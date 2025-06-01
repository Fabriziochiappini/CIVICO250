# Guida Deploy VPS Hetzner - B&B Civico 250

## 1. Setup VPS Hetzner (€4/mese)

### Creazione VPS:
- Server: CX11 (1 vCPU, 4GB RAM)
- OS: Ubuntu 22.04 LTS
- Datacenter: Falkenstein (Germania)

### Connessione iniziale:
```bash
ssh root@your-server-ip
```

## 2. Installazione software base

```bash
# Aggiorna sistema
apt update && apt upgrade -y

# Installa Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
apt-get install -y nodejs

# Installa PostgreSQL
apt install postgresql postgresql-contrib -y

# Installa Nginx
apt install nginx -y

# Installa PM2 globalmente
npm install -g pm2

# Installa Git
apt install git -y
```

## 3. Setup PostgreSQL

```bash
# Configura utente PostgreSQL
sudo -u postgres psql
CREATE USER civico250 WITH ENCRYPTED PASSWORD 'password_sicura';
CREATE DATABASE civico250_db OWNER civico250;
GRANT ALL PRIVILEGES ON DATABASE civico250_db TO civico250;
\q
```

## 4. Deploy applicazione

```bash
# Clona repository (dopo averlo caricato su GitHub)
cd /var/www
git clone https://github.com/tuousername/civico250.git
cd civico250

# Installa dipendenze
npm install

# Build applicazione
npm run build

# Configura variabili ambiente
cp .env.example .env.production
# Modifica DATABASE_URL con i dati PostgreSQL
```

## 5. Setup PM2

```bash
# Avvia applicazione con PM2
pm2 start ecosystem.config.js --env production

# Salva configurazione PM2
pm2 save
pm2 startup
```

## 6. Configurazione Nginx

Crea file `/etc/nginx/sites-available/civico250`:

```nginx
server {
    listen 80;
    server_name civico250.it www.civico250.it;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Abilita sito
ln -s /etc/nginx/sites-available/civico250 /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx
```

## 7. SSL con Certbot

```bash
# Installa Certbot
apt install certbot python3-certbot-nginx -y

# Ottieni certificato SSL
certbot --nginx -d civico250.it -d www.civico250.it
```

## Costi mensili per 10 siti:
- VPS Hetzner: €4/mese
- Costo per sito: €0.40/mese
- Margine: €2.60 per sito (da €40/anno cliente)

## Script di automazione per nuovi siti

Ogni nuovo sito richiede:
1. Nuovo database PostgreSQL
2. Nuova porta (3002, 3003, etc.)
3. Nuovo virtual host Nginx
4. Nuovo processo PM2