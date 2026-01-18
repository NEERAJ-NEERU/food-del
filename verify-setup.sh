#!/usr/bin/env node

# ========================================
# Food Delivery App - Setup Checklist
# ========================================
# Run this to verify everything is set up correctly

echo ""
echo "==========================================="
echo "🔍 Food Delivery App - Setup Verification"
echo "==========================================="
echo ""

# Check Node.js
echo "1️⃣  Checking Node.js..."
if command -v node &> /dev/null; then
    echo "   ✅ Node.js installed: $(node --version)"
else
    echo "   ❌ Node.js not found"
    exit 1
fi

# Check npm
echo "2️⃣  Checking npm..."
if command -v npm &> /dev/null; then
    echo "   ✅ npm installed: $(npm --version)"
else
    echo "   ❌ npm not found"
    exit 1
fi

# Check backend folder
echo "3️⃣  Checking backend folder..."
if [ -d "backend" ]; then
    echo "   ✅ backend/ folder exists"
else
    echo "   ❌ backend/ folder not found"
    exit 1
fi

# Check backend package.json
echo "4️⃣  Checking backend package.json..."
if [ -f "backend/package.json" ]; then
    echo "   ✅ backend/package.json exists"
else
    echo "   ❌ backend/package.json not found"
    exit 1
fi

# Check backend node_modules
echo "5️⃣  Checking backend dependencies..."
if [ -d "backend/node_modules" ]; then
    echo "   ✅ backend/node_modules exists"
else
    echo "   ⚠️  backend/node_modules not found (run: cd backend && npm install)"
fi

# Check frontend folder
echo "6️⃣  Checking frontend folder..."
if [ -d "frontend" ]; then
    echo "   ✅ frontend/ folder exists"
else
    echo "   ❌ frontend/ folder not found"
    exit 1
fi

# Check frontend package.json
echo "7️⃣  Checking frontend package.json..."
if [ -f "frontend/package.json" ]; then
    echo "   ✅ frontend/package.json exists"
else
    echo "   ❌ frontend/package.json not found"
    exit 1
fi

# Check frontend node_modules
echo "8️⃣  Checking frontend dependencies..."
if [ -d "frontend/node_modules" ]; then
    echo "   ✅ frontend/node_modules exists"
else
    echo "   ⚠️  frontend/node_modules not found (run: cd frontend && npm install)"
fi

# Check API client
echo "9️⃣  Checking API client..."
if [ -f "frontend/src/api/apiClient.js" ]; then
    echo "   ✅ frontend/src/api/apiClient.js exists"
else
    echo "   ❌ frontend/src/api/apiClient.js not found"
fi

# Check database
echo "🔟 Checking database..."
if [ -f "backend/fooddelivery.db" ]; then
    echo "   ✅ backend/fooddelivery.db exists"
else
    echo "   ℹ️  backend/fooddelivery.db will be created on first run"
fi

# Check env files
echo "1️⃣1️⃣  Checking .env files..."
if [ -f "backend/.env" ]; then
    echo "   ✅ backend/.env exists"
else
    echo "   ⚠️  backend/.env not found"
fi

if [ -f "frontend/.env" ]; then
    echo "   ✅ frontend/.env exists"
else
    echo "   ⚠️  frontend/.env not found"
fi

# Check documentation
echo "1️⃣2️⃣ Checking documentation..."
files=("README.md" "SETUP.md" "QUICK_REFERENCE.md" "INTEGRATION_GUIDE.md" "GET_STARTED.md")
for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "   ✅ $file exists"
    else
        echo "   ⚠️  $file not found"
    fi
done

echo ""
echo "==========================================="
echo "✅ Setup verification complete!"
echo "==========================================="
echo ""
echo "📖 Next steps:"
echo "   1. Read: GET_STARTED.md"
echo "   2. Read: README.md"
echo "   3. Run:  start.sh (Linux/Mac) or start.bat (Windows)"
echo "   4. Open: http://localhost:5173"
echo ""
echo "Happy coding! 🚀"
echo ""
