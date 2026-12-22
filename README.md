# Lumina Salon & Spa – Booking Website

## IMPORTANT: How to run (required for Sign In & Bookings)

Opening `index.html` by double-click uses `file://`. Browsers isolate storage **per file**, so Sign In on one page may not appear on another.

**Use a local server instead:**

### Windows
Double-click `start-server.bat`  
Then open **http://localhost:8080**

### Mac / Linux
```bash
chmod +x start-server.sh
./start-server.sh
```
Or:
```bash
python3 -m http.server 8080
```
Then open **http://localhost:8080**

## Demo account
- Email: `demo@lumina.salon`
- Password: `demo1234`

Or register a new account on the Sign In page (Register tab).

## Features
- Sign In / Register / Sign Out
- Multi-step booking wizard
- My Bookings (save + cancel)
- Services, Stylists, Gallery (local images)
- Responsive design

## Test flow
1. Start the local server
2. Open http://localhost:8080
3. Click **Sign In** → use demo account or Register
4. Book an appointment
5. Open **My Bookings** – your appointment appears
6. Sign Out / Sign In again – session persists

## Project structure
```
lumina-salon/
├── index.html, book.html, services.html, stylists.html
├── gallery.html, about.html, contact.html, my-bookings.html
├── login.html
├── start-server.sh / start-server.bat
├── js/app.js, js/booking.js
├── css/custom.css
└── assets/images/
```
