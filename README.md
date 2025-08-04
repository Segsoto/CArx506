# Photo Editor Pro 📸

Una aplicación web profesional para fotógrafos que permite editar imágenes con herramientas de inteligencia artificial. Elimina fondos, mejora la calidad y redimensiona imágenes de forma rápida y gratuita.

## 🎯 Características

- **Eliminación de fondo** usando IA avanzada (RMBG-1.4)
- **Mejora de calidad** con super-resolución (SwinIR)
- **Redimensionamiento inteligente** con Sharp.js
- **Interfaz moderna** y fácil de usar
- **100% gratuito** y sin marcas de agua
- **Optimizado para Vercel** y fácil de mantener

## 🚀 Tecnologías

- **Frontend**: Next.js 14, React, Tailwind CSS
- **Backend**: Next.js API Routes, Sharp.js
- **IA**: Hugging Face Inference API
- **Deployment**: Vercel
- **Styling**: Tailwind CSS con diseño responsivo

## 📦 Instalación

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/photo-editor-pro.git
cd photo-editor-pro
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Crea un archivo `.env.local` en la raíz del proyecto:

```env
# Opcional: Token de Hugging Face para mejores límites de rate
HUGGINGFACE_API_KEY=tu_token_aqui
```

> **Nota**: La aplicación funciona sin API key, pero con límites más restrictivos.

### 4. Ejecutar en desarrollo
```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🔧 Configuración de Hugging Face API

### Obtener API Key (Opcional pero recomendado)

1. Ve a [Hugging Face](https://huggingface.co/)
2. Crea una cuenta gratuita
3. Ve a [Settings > Access Tokens](https://huggingface.co/settings/tokens)
4. Crea un nuevo token con permisos de "Read"
5. Agrega el token a tu archivo `.env.local`

### Modelos utilizados

- **Eliminación de fondo**: `briaai/RMBG-1.4`
- **Mejora de calidad**: `caidas/swin2SR-lightweight-x2-64`
- **Redimensionamiento**: Sharp.js (local)

## 🚢 Despliegue en Vercel

### Método 1: Desde GitHub (Recomendado)

1. Sube tu código a GitHub
2. Ve a [vercel.com](https://vercel.com/)
3. Conecta tu cuenta de GitHub
4. Importa tu repositorio
5. Agrega la variable de entorno `HUGGINGFACE_API_KEY`
6. ¡Despliega!

### Método 2: Desde CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Hacer login
vercel login

# Desplegar
vercel

# Agregar variable de entorno
vercel env add HUGGINGFACE_API_KEY
```

### Configuración en Vercel

En tu panel de Vercel, ve a **Settings > Environment Variables** y agrega:

```
HUGGINGFACE_API_KEY = tu_token_aqui
```

## 📚 Uso de la API

### Eliminar fondo
```javascript
const formData = new FormData()
formData.append('image', imageFile)

const response = await fetch('/api/remove-background', {
  method: 'POST',
  body: formData
})

const blob = await response.blob()
```

### Mejorar calidad
```javascript
const formData = new FormData()
formData.append('image', imageFile)

const response = await fetch('/api/enhance-image', {
  method: 'POST',
  body: formData
})

const blob = await response.blob()
```

### Redimensionar
```javascript
const formData = new FormData()
formData.append('image', imageFile)
formData.append('width', '1080')
formData.append('height', '1080')
formData.append('maintainAspectRatio', 'true')

const response = await fetch('/api/resize-image', {
  method: 'POST',
  body: formData
})

const blob = await response.blob()
```

## 🎨 Personalización

### Cambiar colores del tema
Edita `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      'photo-primary': '#tu-color-primario',
      'photo-secondary': '#tu-color-secundario',
      // ...
    }
  }
}
```

### Agregar nuevos modelos de IA
En las API routes, puedes cambiar los endpoints:

```javascript
// En src/app/api/enhance-image/route.js
const API_URL = 'https://api-inference.huggingface.co/models/tu-modelo-preferido'
```

### Límites de archivos
Modifica en `next.config.js`:

```javascript
api: {
  bodyParser: {
    sizeLimit: '20mb', // Cambiar límite
  },
}
```

## 📊 Límites y consideraciones

### Hugging Face API (Sin token)
- ~1,000 requests por mes
- Límite de velocidad: ~10 requests por minuto

### Hugging Face API (Con token gratuito)
- ~10,000 requests por mes
- Límite de velocidad: ~100 requests por minuto

### Vercel (Plan gratuito)
- 100GB de ancho de banda por mes
- 10,000 invocaciones de función por mes
- Timeout de 10 segundos por función

## 🔍 Resolución de problemas

### Error "Model is currently loading"
- Los modelos de Hugging Face pueden tardar en cargar
- Espera 1-2 minutos y vuelve a intentar
- La aplicación incluye fallbacks automáticos

### Imágenes muy lentas
- Reduce el tamaño de la imagen antes de procesar
- Usa el redimensionamiento local primero
- Considera usar modelos más rápidos

### Errores de deployment en Vercel
- Verifica que Sharp.js esté en `dependencies` (no devDependencies)
- Asegúrate de que `HUGGINGFACE_API_KEY` esté configurado
- Revisa los logs en el dashboard de Vercel

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📝 Ideas para mejoras

- [ ] Soporte para más formatos de imagen
- [ ] Batch processing (múltiples imágenes)
- [ ] Historial de procesamiento
- [ ] Filtros adicionales (blur, sharpen, etc.)
- [ ] Watermarks personalizados
- [ ] Integración con almacenamiento en la nube
- [ ] API pública para desarrolladores

## 📄 Licencia

MIT License - ve el archivo [LICENSE](LICENSE) para detalles.

## 👨‍💻 Autor

Creado con ❤️ para fotógrafos profesionales que buscan herramientas rápidas y eficientes.

---

**¿Necesitas ayuda?** Abre un [issue](https://github.com/tu-usuario/photo-editor-pro/issues) o contacta al desarrollador.

## 🔗 Enlaces útiles

- [Documentación de Next.js](https://nextjs.org/docs)
- [Hugging Face Models](https://huggingface.co/models)
- [Vercel Deployment Docs](https://vercel.com/docs)
- [Sharp.js Documentation](https://sharp.pixelplumbing.com/)
- [Tailwind CSS](https://tailwindcss.com/docs)
