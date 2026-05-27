#!/usr/bin/env bash
# ============================================================
#  NEXUS AI Platform — Quick Start Script
# ============================================================
set -e

GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${BLUE}"
echo "  ███╗   ██╗███████╗██╗  ██╗██╗   ██╗███████╗"
echo "  ████╗  ██║██╔════╝╚██╗██╔╝██║   ██║██╔════╝"
echo "  ██╔██╗ ██║█████╗   ╚███╔╝ ██║   ██║███████╗"
echo "  ██║╚██╗██║██╔══╝   ██╔██╗ ██║   ██║╚════██║"
echo "  ██║ ╚████║███████╗██╔╝ ██╗╚██████╔╝███████║"
echo "  ╚═╝  ╚═══╝╚══════╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝"
echo -e "${NC}"
echo -e "${GREEN}  NEXUS AI Platform — Starting all services...${NC}"
echo ""

# Check MySQL
echo -e "${YELLOW}[1/4] Checking MySQL...${NC}"
if mysql -u root -pGoutam -e "SELECT 1;" > /dev/null 2>&1; then
  echo -e "${GREEN}  ✓ MySQL connected${NC}"
else
  echo "  ✗ MySQL not running. Please start MySQL first."
  echo "    sudo systemctl start mysql"
  exit 1
fi

# Init schema
echo -e "${YELLOW}[2/4] Initializing databases...${NC}"
mysql -u root -pGoutam < database/schema.sql 2>/dev/null || true
echo -e "${GREEN}  ✓ Schema ready${NC}"

# Build backend
echo -e "${YELLOW}[3/4] Building backend services...${NC}"
mvn clean package -DskipTests -q
echo -e "${GREEN}  ✓ Build complete${NC}"

# Start services in background
echo -e "${YELLOW}[4/4] Starting microservices...${NC}"
SERVICES=(
  "nexus-auth-service:8081"
  "nexus-medical-service:8082"
  "nexus-document-service:8083"
  "nexus-ecommerce-service:8084"
  "nexus-interview-service:8085"
  "nexus-bi-service:8086"
  "nexus-security-service:8087"
  "nexus-lms-service:8088"
)

for SVC_PORT in "${SERVICES[@]}"; do
  SVC="${SVC_PORT%%:*}"
  PORT="${SVC_PORT##*:}"
  java -jar "$SVC/target/"*.jar --server.port="$PORT" > "logs/$SVC.log" 2>&1 &
  echo -e "  ${GREEN}✓ $SVC started on :$PORT${NC}"
done

mkdir -p logs

# Start frontend
echo ""
echo -e "${YELLOW}Starting frontend...${NC}"
cd nexus-frontend
npm install --silent
npm run dev &
cd ..

echo ""
echo -e "${GREEN}═══════════════════════════════════════════════${NC}"
echo -e "${GREEN}  🚀 NEXUS AI Platform is RUNNING!${NC}"
echo -e "${GREEN}═══════════════════════════════════════════════${NC}"
echo ""
echo -e "  Frontend:   ${BLUE}http://localhost:3000${NC}"
echo -e "  Gateway:    ${BLUE}http://localhost:8080${NC}"
echo -e "  Auth:       ${BLUE}http://localhost:8081/api/auth/health${NC}"
echo -e "  Medical:    ${BLUE}http://localhost:8082/api/medical/health${NC}"
echo ""
echo -e "  Login:  admin@nexus.ai / nexus1234"
echo ""
echo -e "${YELLOW}  Press Ctrl+C to stop all services${NC}"

# Wait
wait
