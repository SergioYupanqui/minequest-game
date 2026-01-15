#!/bin/bash
# Script para reconstruir el proyecto con configuración correcta

echo "🧹 Limpiando build anterior..."
rm -rf dist

echo "📦 Reconstruyendo proyecto..."
npm run build

echo "✅ Build completado!"
echo ""
echo "📋 Verificando rutas en dist/index.html..."
if grep -q 'href="/assets/' dist/index.html; then
    echo "⚠️  ADVERTENCIA: Se encontraron rutas absolutas!"
    echo "   Verifica que vite.config.js tenga: base: './'"
else
    echo "✅ Rutas relativas encontradas correctamente"
fi

echo ""
echo "🚀 Para probar localmente:"
echo "   npm run preview"
echo ""
echo "📤 Para desplegar:"
echo "   git add dist/"
echo "   git commit -m 'Build: Fix CSS paths'"
echo "   git push"

