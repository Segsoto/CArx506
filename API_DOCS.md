# 📖 Documentación de APIs

Esta documentación describe cómo usar las APIs de Photo Editor Pro para integrar las funcionalidades en tus propias aplicaciones.

## 🚀 Endpoints Disponibles

### 1. Eliminar Fondo
**Endpoint**: `POST /api/remove-background`

Elimina automáticamente el fondo de una imagen usando IA avanzada.

```javascript
// Ejemplo de uso
const formData = new FormData()
formData.append('image', imageFile)

const response = await fetch('/api/remove-background', {
  method: 'POST',
  body: formData
})

if (response.ok) {
  const blob = await response.blob()
  const imageUrl = URL.createObjectURL(blob)
  // Usar imageUrl para mostrar o descargar
} else {
  const error = await response.json()
  console.error('Error:', error.message)
}
```

**Parámetros**:
- `image` (File, requerido): Archivo de imagen

**Respuesta**:
- **200**: Imagen procesada (blob/binary)
- **400**: Error de validación
- **500**: Error interno del servidor

---

### 2. Mejorar Calidad
**Endpoint**: `POST /api/enhance-image`

Mejora la calidad y resolución de una imagen usando super-resolución.

```javascript
// Ejemplo de uso
const formData = new FormData()
formData.append('image', imageFile)

const response = await fetch('/api/enhance-image', {
  method: 'POST',
  body: formData
})

if (response.ok) {
  const blob = await response.blob()
  const enhancedImageUrl = URL.createObjectURL(blob)
  // Usar enhancedImageUrl
}
```

**Parámetros**:
- `image` (File, requerido): Archivo de imagen

**Respuesta**:
- **200**: Imagen mejorada (blob/binary)
- **400**: Error de validación
- **500**: Error interno del servidor

---

### 3. Redimensionar Imagen
**Endpoint**: `POST /api/resize-image`

Redimensiona una imagen manteniendo la calidad óptima.

```javascript
// Ejemplo de uso
const formData = new FormData()
formData.append('image', imageFile)
formData.append('width', '1080')
formData.append('height', '1080')
formData.append('maintainAspectRatio', 'true')

const response = await fetch('/api/resize-image', {
  method: 'POST',
  body: formData
})

if (response.ok) {
  const blob = await response.blob()
  const resizedImageUrl = URL.createObjectURL(blob)
  // Usar resizedImageUrl
}
```

**Parámetros**:
- `image` (File, requerido): Archivo de imagen
- `width` (string, opcional): Ancho en píxeles (default: 800)
- `height` (string, opcional): Alto en píxeles (default: 600)
- `maintainAspectRatio` (string, opcional): 'true' o 'false' (default: 'true')

**Respuesta**:
- **200**: Imagen redimensionada (blob/binary)
- **400**: Error de validación
- **500**: Error interno del servidor

## 🔧 Implementación Completa

### Componente React de ejemplo

```javascript
import { useState } from 'react'

export default function ImageProcessor() {
  const [selectedImage, setSelectedImage] = useState(null)
  const [processedImage, setProcessedImage] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const handleImageUpload = (event) => {
    const file = event.target.files[0]
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(file)
      setProcessedImage(null)
    }
  }

  const processImage = async (type, options = {}) => {
    if (!selectedImage) return

    setIsProcessing(true)
    
    try {
      const formData = new FormData()
      formData.append('image', selectedImage)
      
      // Agregar parámetros específicos para redimensionamiento
      if (type === 'resize') {
        formData.append('width', options.width || '800')
        formData.append('height', options.height || '600')
        formData.append('maintainAspectRatio', options.maintainAspectRatio || 'true')
      }

      const endpoint = {
        'remove-background': '/api/remove-background',
        'enhance': '/api/enhance-image',
        'resize': '/api/resize-image'
      }[type]

      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData
      })

      if (response.ok) {
        const blob = await response.blob()
        setProcessedImage(URL.createObjectURL(blob))
      } else {
        const error = await response.json()
        alert(`Error: ${error.error}`)
      }
    } catch (error) {
      console.error('Error procesando imagen:', error)
      alert('Error al procesar la imagen')
    } finally {
      setIsProcessing(false)
    }
  }

  const downloadImage = () => {
    if (processedImage) {
      const link = document.createElement('a')
      link.href = processedImage
      link.download = 'processed-image.png'
      link.click()
    }
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Image Processor</h2>
      
      {/* Upload */}
      <div className="mb-4">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      {/* Original Image */}
      {selectedImage && (
        <div className="mb-4">
          <img
            src={URL.createObjectURL(selectedImage)}
            alt="Original"
            className="w-full h-48 object-cover rounded"
          />
        </div>
      )}

      {/* Action Buttons */}
      <div className="grid grid-cols-1 gap-2 mb-4">
        <button
          onClick={() => processImage('remove-background')}
          disabled={!selectedImage || isProcessing}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
        >
          {isProcessing ? 'Procesando...' : 'Eliminar Fondo'}
        </button>
        
        <button
          onClick={() => processImage('enhance')}
          disabled={!selectedImage || isProcessing}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
        >
          {isProcessing ? 'Procesando...' : 'Mejorar Calidad'}
        </button>
        
        <button
          onClick={() => processImage('resize', { width: '500', height: '500' })}
          disabled={!selectedImage || isProcessing}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
        >
          {isProcessing ? 'Procesando...' : 'Redimensionar (500x500)'}
        </button>
      </div>

      {/* Processed Image */}
      {processedImage && (
        <div className="mb-4">
          <img
            src={processedImage}
            alt="Processed"
            className="w-full h-48 object-cover rounded border-2 border-green-400"
          />
          <button
            onClick={downloadImage}
            className="w-full mt-2 px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-800"
          >
            Descargar Resultado
          </button>
        </div>
      )}
    </div>
  )
}
```

## 🌐 Uso desde otras aplicaciones

### Ejemplo con fetch (JavaScript vanilla)

```javascript
async function removeBackground(imageFile) {
  const formData = new FormData()
  formData.append('image', imageFile)
  
  try {
    const response = await fetch('https://tu-app.vercel.app/api/remove-background', {
      method: 'POST',
      body: formData
    })
    
    if (response.ok) {
      return await response.blob()
    } else {
      throw new Error('Error al procesar imagen')
    }
  } catch (error) {
    console.error('Error:', error)
    throw error
  }
}

// Uso
const fileInput = document.getElementById('imageInput')
fileInput.addEventListener('change', async (e) => {
  const file = e.target.files[0]
  if (file) {
    try {
      const processedBlob = await removeBackground(file)
      const imageUrl = URL.createObjectURL(processedBlob)
      
      // Mostrar imagen
      const img = document.createElement('img')
      img.src = imageUrl
      document.body.appendChild(img)
    } catch (error) {
      alert('Error al procesar imagen')
    }
  }
})
```

### Ejemplo con Python (requests)

```python
import requests

def remove_background(image_path, api_url):
    with open(image_path, 'rb') as image_file:
        files = {'image': image_file}
        response = requests.post(f"{api_url}/api/remove-background", files=files)
        
        if response.status_code == 200:
            with open('output_no_background.png', 'wb') as output_file:
                output_file.write(response.content)
            return True
        else:
            print(f"Error: {response.status_code}")
            return False

# Uso
api_url = "https://tu-app.vercel.app"
success = remove_background("input.jpg", api_url)
if success:
    print("Fondo eliminado exitosamente")
```

## 📊 Códigos de respuesta

| Código | Descripción |
|--------|-------------|
| 200 | Procesamiento exitoso |
| 400 | Error de validación (archivo inválido, tamaño excedido, etc.) |
| 413 | Archivo demasiado grande |
| 429 | Demasiadas requests (rate limiting) |
| 500 | Error interno del servidor |
| 503 | Servicio temporalmente no disponible |

## 🔒 Limitaciones

### Tamaños de archivo
- **Máximo**: 10 MB por imagen
- **Formatos soportados**: JPEG, PNG, WEBP, TIFF, GIF
- **Resolución recomendada**: 1920x1080 o inferior para mejor rendimiento

### Rate Limiting
- **Sin API key**: ~10 requests por minuto
- **Con API key**: ~100 requests por minuto
- **Vercel Free**: 10,000 invocaciones por mes

### Timeouts
- **Vercel Free**: 10 segundos máximo por función
- **Vercel Pro**: 60 segundos máximo por función

## 🛠️ Personalización

### Cambiar modelos de IA

En `src/app/api/remove-background/route.js`:
```javascript
// Cambiar modelo de eliminación de fondo
const API_URL = 'https://api-inference.huggingface.co/models/tu-modelo-preferido'
```

En `src/app/api/enhance-image/route.js`:
```javascript
// Cambiar modelo de mejora de calidad
const API_URL = 'https://api-inference.huggingface.co/models/otro-modelo-super-resolucion'
```

### Agregar nuevos endpoints

```javascript
// src/app/api/nueva-funcionalidad/route.js
import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    // Tu lógica aquí
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
```

## 🧪 Testing

### Probar APIs con curl

```bash
# Eliminar fondo
curl -X POST http://localhost:3000/api/remove-background \
  -F "image=@test-image.jpg" \
  --output result-no-bg.png

# Mejorar calidad
curl -X POST http://localhost:3000/api/enhance-image \
  -F "image=@test-image.jpg" \
  --output result-enhanced.png

# Redimensionar
curl -X POST http://localhost:3000/api/resize-image \
  -F "image=@test-image.jpg" \
  -F "width=500" \
  -F "height=500" \
  -F "maintainAspectRatio=true" \
  --output result-resized.png
```

## 📞 Soporte

Para reportar problemas o solicitar nuevas características:
1. Abre un issue en el repositorio de GitHub
2. Incluye detalles del error y pasos para reproducir
3. Adjunta ejemplos de imágenes si es relevante

---

¿Necesitas más ejemplos o tienes preguntas? Consulta el [README.md](README.md) principal o contacta al desarrollador.
