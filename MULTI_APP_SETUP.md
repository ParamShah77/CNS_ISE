# Configuration Guide for Three Apps

## Quick Setup for Multiple Frontends

### Theme Configuration

Each of the three apps uses a different theme by setting the `data-theme` attribute in `public/index.html`:

**App 1 (Aqua Cipher)** - Default
```html
<html lang="en" data-theme="aqua-cipher">
```

**App 2 (Graphite Mist)**
```html
<html lang="en" data-theme="graphite-mist">  
```

**App 3 (Canyon Mint)**
```html
<html lang="en" data-theme="canyon-mint">
```

### Running All Three Apps Simultaneously

#### Method 1: Different Ports (Simplest)

```bash
# App 1 - Aqua Cipher (Port 3000)
cd /app/frontend
PORT=3000 BROWSER=none yarn start &

# Wait for App 1 to start, then start App 2
sleep 10

# App 2 - Graphite Mist (Port 3001)  
# First, copy and modify for graphite theme
cp -r /app/frontend /tmp/frontend-graphite
cd /tmp/frontend-graphite
sed -i 's/data-theme="aqua-cipher"/data-theme="graphite-mist"/' public/index.html
PORT=3001 BROWSER=none yarn start &

sleep 10

# App 3 - Canyon Mint (Port 3002)
cp -r /app/frontend /tmp/frontend-canyon  
cd /tmp/frontend-canyon
sed -i 's/data-theme="aqua-cipher"/data-theme="canyon-mint"/' public/index.html
PORT=3002 BROWSER=none yarn start &
```

Access:
- App 1: http://localhost:3000
- App 2: http://localhost:3001  
- App 3: http://localhost:3002

#### Method 2: Docker Containers (Production)

Create three separate containers, each with a different theme.

### Testing Cross-App Sync

1. **Register once** in App 1:
   - Username: `testuser`
   - Password: `test123`  
   - Matrix ID: `@testuser:localhost`

2. **Login with same credentials** in App 2 and App 3

3. **Create a room** in any app

4. **Send messages** and watch them sync in real-time across all three!

### Environment Variables

All three apps share the same backend:

```bash
# frontend/.env
REACT_APP_BACKEND_URL=http://localhost:8001
```

### Color Schemes

**Aqua Cipher**
- Primary: #0E7C86 (Teal)
- Surface: #F6FAFB (Light blue-white)
- Accent: #2BAF8A (Mint green)

**Graphite Mist**
- Primary: #2A6378 (Steel blue)
- Surface: #F7F9FA (Cool gray-white)  
- Accent: #3F9FB3 (Sky blue)

**Canyon Mint**
- Primary: #49A39A (Warm teal)
- Surface: #FBF9F6 (Warm white)
- Accent: #D9A66A (Copper)

## Demo Script

```bash
#!/bin/bash
# Start Matrix, Backend, and 3 Frontend Apps

# 1. Start Matrix Synapse
cd /app/matrix-synapse
python -m synapse.app.homeserver -c homeserver.yaml > synapse.log 2>&1 &
sleep 10

# 2. Backend is managed by supervisor (already running)
echo "Backend running on port 8001"

# 3. Start Frontend App 1 (Aqua Cipher)
cd /app/frontend  
PORT=3000 BROWSER=none yarn start > /tmp/app1.log 2>&1 &
echo "App 1 (Aqua Cipher) starting on port 3000..."
sleep 15

# 4. Start Frontend App 2 (Graphite Mist)
cp -r /app/frontend /tmp/frontend-app2
cd /tmp/frontend-app2
sed -i 's/data-theme="aqua-cipher"/data-theme="graphite-mist"/' public/index.html  
PORT=3001 BROWSER=none yarn start > /tmp/app2.log 2>&1 &
echo "App 2 (Graphite Mist) starting on port 3001..."
sleep 15

# 5. Start Frontend App 3 (Canyon Mint)
cp -r /app/frontend /tmp/frontend-app3
cd /tmp/frontend-app3
sed -i 's/data-theme="aqua-cipher"/data-theme="canyon-mint"/' public/index.html
PORT=3002 BROWSER=none yarn start > /tmp/app3.log 2>&1 &
echo "App 3 (Canyon Mint) starting on port 3002..."
sleep 15

echo ""
echo "✓ All systems running!"
echo "- Matrix Synapse: http://localhost:8008"
echo "- Backend API: http://localhost:8001/api"  
echo "- App 1 (Aqua Cipher): http://localhost:3000"
echo "- App 2 (Graphite Mist): http://localhost:3001"
echo "- App 3 (Canyon Mint): http://localhost:3002"
echo ""
echo "Demo: Login with same user on all three apps and watch messages sync!"
```

Save as `/app/start_all_apps.sh` and run with `bash /app/start_all_apps.sh`