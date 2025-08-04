# 🚀 Guía de Despliegue en Vercel

Esta guía te llevará paso a paso para desplegar tu aplicación Photo Editor Pro en Vercel de forma gratuita.

## 📋 Prerrequisitos

- [ ] Cuenta de GitHub
- [ ] Cuenta de Vercel (gratuita)
- [ ] Token de Hugging Face (opcional pero recomendado)

## 🔑 Paso 1: Obtener API Key de Hugging Face (Recomendado)

### ¿Por qué necesitas esto?
- Sin API key: ~1,000 requests/mes, 10 req/min
- Con API key: ~10,000 requests/mes, 100 req/min

### Obtener tu token gratuito:

1. Ve a [huggingface.co](https://huggingface.co/) y crea una cuenta gratuita
2. Ve a tu perfil → [Settings](https://huggingface.co/settings)
3. Haz clic en [Access Tokens](https://huggingface.co/settings/tokens)
4. Crea un "New token":
   - **Name**: `photo-editor-pro`
   - **Role**: `Read`
   - **Token type**: `Fine-grained`
5. Copia el token (empieza con `hf_...`)

> ⚠️ **Importante**: Guarda el token, solo lo verás una vez.

## 📤 Paso 2: Subir código a GitHub

### Opción A: Desde línea de comandos
```bash
# Inicializar git (si no está inicializado)
git init

# Agregar archivos
git add .

# Hacer commit
git commit -m "Initial commit: Photo Editor Pro"

# Conectar con GitHub (reemplaza tu-usuario y tu-repo)
git remote add origin https://github.com/tu-usuario/photo-editor-pro.git

# Subir código
git push -u origin main
```

### Opción B: Desde GitHub Desktop
1. Abre GitHub Desktop
2. File → Add Local Repository
3. Selecciona la carpeta del proyecto
4. Publica el repositorio

## 🚀 Paso 3: Desplegar en Vercel

### Método 1: Desde la web (Más fácil)

1. Ve a [vercel.com](https://vercel.com/)
2. Haz clic en "Sign up" y conecta con GitHub
3. Una vez logueado, haz clic en "New Project"
4. Importa tu repositorio `photo-editor-pro`
5. Configura el proyecto:
   - **Project Name**: `photo-editor-pro`
   - **Framework Preset**: Next.js (se detecta automáticamente)
   - **Root Directory**: `./` (por defecto)
   - **Build Command**: `npm run build` (por defecto)
   - **Output Directory**: `.next` (por defecto)

6. **IMPORTANTE**: Antes de desplegar, agrega la variable de entorno:
   - Haz clic en "Environment Variables"
   - **Name**: `HUGGINGFACE_API_KEY`
   - **Value**: Tu token de Hugging Face (el que copiaste)
   - **Environment**: All (Production, Preview, Development)

7. Haz clic en "Deploy"

### Método 2: Desde CLI
```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Desplegar
vercel

# Seguir las instrucciones:
# - Set up and deploy? Yes
# - Which scope? (tu cuenta)
# - Link to existing project? No
# - What's your project's name? photo-editor-pro
# - In which directory is your code located? ./
# - Want to override the settings? No

# Agregar variable de entorno
vercel env add HUGGINGFACE_API_KEY
# Pegar tu token cuando lo pida
# Seleccionar: Production, Preview, Development (todas)
```

## 🔧 Paso 4: Configurar dominio personalizado (Opcional)

1. En tu dashboard de Vercel, ve a tu proyecto
2. Haz clic en "Settings" → "Domains"
3. Agregar dominio personalizado:
   - Si tienes dominio propio: `tudominio.com`
   - Subdominio gratuito de Vercel: `tu-proyecto.vercel.app`

## 📊 Paso 5: Verificar el despliegue

### Checklist de verificación:
- [ ] La página principal carga correctamente
- [ ] Puedes subir una imagen
- [ ] La eliminación de fondo funciona
- [ ] La mejora de calidad funciona
- [ ] El redimensionamiento funciona
- [ ] Las descargas funcionan

### URLs a probar:
- `https://tu-proyecto.vercel.app/` - Página principal
- `https://tu-proyecto.vercel.app/api/remove-background` - API fondo
- `https://tu-proyecto.vercel.app/api/enhance-image` - API mejora
- `https://tu-proyecto.vercel.app/api/resize-image` - API redimensión

## 🐛 Solución de problemas comunes

### Error: "Module not found: Can't resolve 'sharp'"
```bash
# Asegúrate de que Sharp esté en dependencies, no devDependencies
npm install sharp --save
git add package.json package-lock.json
git commit -m "Fix sharp dependency"
git push
```

### Error: "HUGGINGFACE_API_KEY is not defined"
1. Ve a Vercel Dashboard → Settings → Environment Variables
2. Verifica que `HUGGINGFACE_API_KEY` esté configurado
3. Redeploy: Deployments → ⋯ → Redeploy

### Error: "Model is currently loading"
- Es normal cuando el modelo de IA no se ha usado recientemente
- Espera 1-2 minutos y vuelve a intentar
- La app tiene fallbacks automáticos

### Función timeout (más de 10 segundos)
1. En Vercel, las funciones gratuitas tienen timeout de 10s
2. Para imágenes muy grandes, prueba redimensionar primero
3. Considera el plan Pro de Vercel si necesitas más tiempo

## 🔄 Actualizaciones automáticas

Una vez configurado, cada vez que hagas `git push` a tu repositorio de GitHub, Vercel automáticamente:
1. Detectará los cambios
2. Construirá la nueva versión
3. La desplegará
4. Te notificará por email

## 📈 Monitoreo y analytics

### En tu dashboard de Vercel puedes ver:
- **Functions**: Cuántas veces se usan tus APIs
- **Bandwidth**: Cuánta data se transfiere
- **Build time**: Tiempo de construcción
- **Error logs**: Si algo falla

### Límites del plan gratuito:
- 100 GB de bandwidth por mes
- 100 GB-hrs de función serverless
- 10,000 invocaciones por mes

## 🎯 Optimizaciones de producción

### 1. Caching
Ya configurado en `next.config.js`:
```javascript
images: {
  minimumCacheTTL: 60, // Cache 1 minuto
}
```

### 2. Compresión de imágenes
Sharp.js ya optimiza automáticamente:
- PNG con compresión nivel 6
- Calidad 90% para balance perfecto

### 3. Headers de seguridad
Ya configurado en `vercel.json` para CORS.

## 🎉 ¡Listo!

Tu aplicación ya está desplegada y funcionando. Comparte el enlace:
`https://tu-proyecto.vercel.app`

### Próximos pasos sugeridos:
1. Personaliza los colores en `tailwind.config.js`
2. Agrega Google Analytics si lo necesitas
3. Configura un dominio personalizado
4. Considera agregar más funcionalidades

---

¿Problemas con el despliegue? Abre un issue en el repositorio o contacta al desarrollador.
