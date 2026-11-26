# BillCrafter - Developer Guide

## Prerequisites

- **Java**: OpenJDK 21 or later
- **Maven**: 3.9+
- **Node.js**: 20+ / 22+
- **MySQL**: 8.0+
- **Expo CLI** (via `npx expo`)

## Local Setup

### 1. Database Setup
```sql
CREATE DATABASE IF NOT EXISTS billcrafter_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'billcrafter_user'@'localhost' IDENTIFIED BY 'BillCrafter@2026';
GRANT ALL PRIVILEGES ON billcrafter_db.* TO 'billcrafter_user'@'localhost';
FLUSH PRIVILEGES;
```

### 2. Backend Setup
1. Navigate to `backend/`:
   ```bash
   cd backend
   ```
2. Set environment variables or update `application-dev.yml`.
3. Run migrations and start the application:
   ```bash
   mvn clean spring-boot:run
   ```
4. Swagger UI will be accessible at: `http://localhost:8080/swagger-ui.html`

### 3. Mobile Frontend Setup
1. Navigate to `mobile/`:
   ```bash
   cd mobile
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Expo development server:
   ```bash
   npx expo start
   ```
4. For Android Emulator: Press `a` in the terminal.
   *(Note: Android Emulator maps host machine localhost to `http://10.0.2.2:8080`)*
5. For physical mobile devices: Scan QR code with Expo Go, ensuring both machine and device are on the same Wi-Fi, and setting `EXPO_PUBLIC_API_URL=http://<YOUR_LAN_IP>:8080/api/v1`.
