#!/bin/bash

# Frontend-Backend Connection Test Script
# This script tests all API endpoints to verify the connection

echo ""
echo "=========================================="
echo "🔗 Frontend-Backend Connection Test"
echo "=========================================="
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# API Base URL
API_URL="http://localhost:4000/api"

# Test functions
test_health() {
    echo -e "${YELLOW}Testing Health Check...${NC}"
    response=$(curl -s "$API_URL/health")
    if echo "$response" | grep -q "running"; then
        echo -e "${GREEN}✅ Health Check: PASSED${NC}"
        return 0
    else
        echo -e "${RED}❌ Health Check: FAILED${NC}"
        echo "Response: $response"
        return 1
    fi
}

test_get_foods() {
    echo -e "${YELLOW}Testing Get Foods API...${NC}"
    response=$(curl -s "$API_URL/food")
    if echo "$response" | grep -q "success\|id"; then
        echo -e "${GREEN}✅ Get Foods: PASSED${NC}"
        return 0
    else
        echo -e "${RED}❌ Get Foods: FAILED${NC}"
        echo "Response: $response"
        return 1
    fi
}

test_register() {
    echo -e "${YELLOW}Testing User Registration...${NC}"
    response=$(curl -s -X POST "$API_URL/user/register" \
        -H "Content-Type: application/json" \
        -d '{
            "name":"Test User",
            "email":"test'$(date +%s)'@example.com",
            "password":"password123"
        }')
    if echo "$response" | grep -q "success\|token"; then
        echo -e "${GREEN}✅ Registration: PASSED${NC}"
        # Extract token for further tests
        TOKEN=$(echo "$response" | grep -o '"token":"[^"]*' | head -1 | cut -d'"' -f4)
        return 0
    else
        echo -e "${RED}❌ Registration: FAILED${NC}"
        echo "Response: $response"
        return 1
    fi
}

test_ports() {
    echo -e "${YELLOW}Checking if servers are running...${NC}"
    
    # Check backend
    if timeout 2 bash -c "echo > /dev/tcp/localhost/4000" 2>/dev/null; then
        echo -e "${GREEN}✅ Backend (Port 4000): RUNNING${NC}"
    else
        echo -e "${RED}❌ Backend (Port 4000): NOT RUNNING${NC}"
        return 1
    fi
    
    # Check frontend
    if timeout 2 bash -c "echo > /dev/tcp/localhost/5173" 2>/dev/null; then
        echo -e "${GREEN}✅ Frontend (Port 5173): RUNNING${NC}"
    else
        echo -e "${YELLOW}⚠️  Frontend (Port 5173): NOT RUNNING (this is okay for API tests)${NC}"
    fi
}

# Run tests
echo "Starting connection tests..."
echo ""

test_ports
echo ""

test_health
echo ""

test_get_foods
echo ""

test_register
echo ""

echo "=========================================="
echo "🔗 Connection Test Complete"
echo "=========================================="
echo ""
echo "If all tests passed: ✅ Frontend and Backend are connected!"
echo ""
echo "To run the full application:"
echo "  Windows: start.bat"
echo "  Linux/Mac: bash start.sh"
echo ""
