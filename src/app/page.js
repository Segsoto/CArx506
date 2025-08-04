'use client'

import { useState } from 'react'
import ImageUploader from '../components/ImageUploader'
import ProcessingOptions from '../components/ProcessingOptions'
import ResultDisplay from '../components/ResultDisplay'

export default function HomePage() {
  const [selectedImage, setSelectedImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [processedImage, setProcessedImage] = useState(null)
  const [processType, setProcessType] = useState('')

  const handleImageSelect = (file) => {
    setSelectedImage(file)
    setProcessedImage(null)
    
    // Crear preview de la imagen
    const reader = new FileReader()
    reader.onload = (e) => {
      setImagePreview(e.target.result)
    }
    reader.readAsDataURL(file)
  }

  const handleProcessImage = async (type, options = {}) => {
    if (!selectedImage) return

    setIsProcessing(true)
    setProcessType(type)
    
    try {
      const formData = new FormData()
      formData.append('image', selectedImage)
      
      // Agregar opciones específicas según el tipo de procesamiento
      if (type === 'resize') {
        formData.append('width', options.width || 800)
        formData.append('height', options.height || 600)
        formData.append('maintainAspectRatio', options.maintainAspectRatio || 'true')
      }

      const endpoint = type === 'remove-background' 
        ? '/api/remove-background'
        : type === 'enhance' 
        ? '/api/enhance-image'
        : '/api/resize-image'

      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error(`Error: ${response.status} ${response.statusText}`)
      }

      const blob = await response.blob()
      const processedImageUrl = URL.createObjectURL(blob)
      setProcessedImage(processedImageUrl)
      
    } catch (error) {
      console.error('Error procesando imagen:', error)
      alert('Error al procesar la imagen. Por favor, inténtalo de nuevo.')
    } finally {
      setIsProcessing(false)
      setProcessType('')
    }
  }

  const resetAll = () => {
    setSelectedImage(null)
    setImagePreview(null)
    setProcessedImage(null)
    setProcessType('')
    setIsProcessing(false)
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Hero Section */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-photo-dark mb-4">
            Transforma tus <span className="text-photo-primary">Fotografías</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Herramientas profesionales de edición de imágenes con inteligencia artificial. 
            Elimina fondos, mejora la calidad y redimensiona tus fotos en segundos.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="flex items-center space-x-2 bg-white rounded-full px-4 py-2 shadow-md">
              <span className="text-green-500">✓</span>
              <span>Sin límites de uso</span>
            </div>
            <div className="flex items-center space-x-2 bg-white rounded-full px-4 py-2 shadow-md">
              <span className="text-green-500">✓</span>
              <span>Sin marcas de agua</span>
            </div>
            <div className="flex items-center space-x-2 bg-white rounded-full px-4 py-2 shadow-md">
              <span className="text-green-500">✓</span>
              <span>Calidad profesional</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Upload Section */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-photo-dark">
                📤 Subir Imagen
              </h3>
              <ImageUploader 
                onImageSelect={handleImageSelect}
                selectedImage={selectedImage}
                imagePreview={imagePreview}
              />
              
              {selectedImage && (
                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Archivo:</span> {selectedImage.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Tamaño:</span> {(selectedImage.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              )}

              {(selectedImage || processedImage) && (
                <button
                  onClick={resetAll}
                  className="w-full mt-4 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  🔄 Nueva Imagen
                </button>
              )}
            </div>
          </div>

          {/* Processing Options */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-photo-dark">
                🛠️ Herramientas de Edición
              </h3>
              <ProcessingOptions
                onProcess={handleProcessImage}
                disabled={!selectedImage || isProcessing}
                isProcessing={isProcessing}
                processType={processType}
              />
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-photo-dark">
                ✨ Resultado
              </h3>
              <ResultDisplay
                originalImage={imagePreview}
                processedImage={processedImage}
                isProcessing={isProcessing}
                processType={processType}
              />
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-16 bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-center mb-8 text-photo-dark">
            🎯 Características Principales
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🗑️</span>
              </div>
              <h4 className="text-lg font-semibold mb-2">Eliminar Fondo</h4>
              <p className="text-gray-600 text-sm">
                Remueve automáticamente el fondo de tus fotografías usando IA avanzada. 
                Perfecto para fotos de productos y retratos profesionales.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✨</span>
              </div>
              <h4 className="text-lg font-semibold mb-2">Mejorar Calidad</h4>
              <p className="text-gray-600 text-sm">
                Aumenta la resolución y mejora los detalles de tus imágenes usando 
                algoritmos de super-resolución de última generación.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📏</span>
              </div>
              <h4 className="text-lg font-semibold mb-2">Redimensionar</h4>
              <p className="text-gray-600 text-sm">
                Cambia el tamaño de tus imágenes manteniendo la calidad óptima. 
                Ideal para web, redes sociales y diferentes formatos de impresión.
              </p>
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8">
          <h3 className="text-xl font-semibold mb-4 text-photo-dark">
            💡 Consejos Profesionales
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div>
              <h4 className="font-medium mb-2 text-photo-primary">🎨 Para mejores resultados:</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Usa imágenes con buena iluminación</li>
                <li>• Formato JPG o PNG recomendado</li>
                <li>• Máximo 10MB por imagen</li>
                <li>• Mayor resolución = mejor calidad final</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2 text-photo-primary">⚡ Optimización:</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Procesa imágenes de una en una</li>
                <li>• Descarga inmediatamente el resultado</li>
                <li>• Las imágenes se procesan en la nube</li>
                <li>• No almacenamos tus archivos</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
