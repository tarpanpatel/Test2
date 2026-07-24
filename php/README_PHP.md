# 🐘 PHP Server Deployment Guide for Artists Farm Resort & Kitchen Management

This repository includes a full PHP + MySQL backend backend suite located in the `/php` folder so you can host this resort management system on any PHP server (cPanel, Hostinger, GoDaddy, Bluehost, AWS, DigitalOcean, or Apache/Nginx local server).

---

## 📂 Included PHP Files Overview

- **`php/config.php`**: Database credentials and CORS header settings.
- **`php/schema.sql`**: Full MySQL database schema creation script (7 tables: Guests, Kitchen Orders, Menu Items, Inventory Items, Petty Cash Outflows, Staff Attendance, Audit Security Logs).
- **`php/api.php`**: Complete REST API endpoint router to process check-ins, kitchen orders, petty cash outflows, and audit logs.
- **`php/.htaccess`**: Apache web server configuration file for clean routing and header handling.

---

## 🛠️ Step-by-Step Setup on PHP / cPanel Server

### Step 1: Create the MySQL Database
1. Open your cPanel or MySQL Database Manager (phpMyAdmin).
2. Create a new database named `artists_farm_resort`.
3. Open `phpMyAdmin`, select `artists_farm_resort`, click on the **Import** tab.
4. Choose the `php/schema.sql` file from this project and click **Execute / Import**.

### Step 2: Configure Database Credentials
Open `php/config.php` and set your database connection details:
```php
$db_host = 'localhost';
$db_name = 'artists_farm_resort';
$db_user = 'your_database_username';
$db_pass = 'your_database_password';
```

### Step 3: Build the Production Frontend
Run the build script in your terminal:
```bash
npm run build
```
This will compile all React TypeScript files into static production assets inside the `dist/` directory.

### Step 4: Upload to Server
1. Copy the contents of the compiled `dist/` folder to your server's public root (`public_html`).
2. Upload the `php/` folder (or copy `api.php` and `config.php`) into `public_html/api/`.

---

## 🌐 API Verification
Once uploaded, visit:
`https://yourdomain.com/api/api.php`

You will see:
```json
{
  "status": "online",
  "system": "Artists Farm Resort & Kitchen Management API",
  "version": "1.0.0",
  "server_time": "2026-07-23 16:30:00"
}
```
