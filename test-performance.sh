#!/bin/bash

# 🚀 Performance Testing Script
# Ejecuta pruebas de rendimiento y genera reportes

echo "🔍 Iniciando pruebas de rendimiento..."
echo ""

# Colores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# URL del sitio (cambiar si es necesario)
SITE_URL="${1:-http://localhost:4322}"

echo -e "${BLUE}🌐 URL de testing: ${SITE_URL}${NC}"
echo ""

# Verificar si el servidor está corriendo
echo "✓ Verificando servidor..."
if ! curl -s --head "$SITE_URL" > /dev/null; then
    echo -e "${YELLOW}⚠️  El servidor no está corriendo en $SITE_URL${NC}"
    echo "   Ejecuta: npm run preview"
    exit 1
fi
echo -e "${GREEN}✓ Servidor activo${NC}"
echo ""

# Lighthouse
echo "🔦 Ejecutando Lighthouse..."
echo ""
npx lighthouse "$SITE_URL" \
    --only-categories=performance \
    --output=html \
    --output-path=./lighthouse-report.html \
    --preset=desktop \
    --quiet

echo ""
echo -e "${GREEN}✓ Reporte de Lighthouse generado: lighthouse-report.html${NC}"
echo ""

# Resumen rápido con curl
echo "📊 Análisis de recursos:"
echo ""

# Obtener tamaño del HTML
HTML_SIZE=$(curl -s "$SITE_URL" | wc -c)
echo -e "  HTML: ${BLUE}$(echo "scale=2; $HTML_SIZE/1024" | bc)KB${NC}"

# Verificar imágenes WebP
echo ""
echo "🖼️  Verificando formato de imágenes..."
WEBP_COUNT=$(curl -s "$SITE_URL" | grep -o "\.webp" | wc -l)
echo -e "  Imágenes WebP detectadas: ${GREEN}${WEBP_COUNT}${NC}"

echo ""
echo -e "${GREEN}✅ Testing completado!${NC}"
echo ""
echo "📄 Abrir reporte: open lighthouse-report.html"
echo ""
