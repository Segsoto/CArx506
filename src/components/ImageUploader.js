'use client'

import { useCallback, useState } from 'react'

export default function ImageUploader({ onImageSelect, selectedImage, imagePreview }) {
  const [isDragOver, setIsDragOver] = useState(false)

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragOver(false)
    
    const files = e.dataTransfer.files
    if (files.length > 0) {
      const file = files[0]
      
      // Validar que sea una imagen
      if (file.type.startsWith('image/')) {
        // Validar tamaño (máximo 10MB)
        if (file.size <= 10 * 1024 * 1024) {
          onImageSelect(file)
        } else {
          alert('El archivo es demasiado grande. Máximo 10MB permitido.')
        }
      } else {
        alert('Por favor, selecciona solo archivos de imagen.')
      }
    }
  }, [onImageSelect])

  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
      // Validar que sea una imagen
      if (file.type.startsWith('image/')) {
        // Validar tamaño (máximo 10MB)
        if (file.size <= 10 * 1024 * 1024) {
          onImageSelect(file)
        } else {
          alert('El archivo es demasiado grande. Máximo 10MB permitido.')
        }
      } else {
        alert('Por favor, selecciona solo archivos de imagen.')
      }
    }
  }

  return (
    <div className="w-full">
      <div
        className={`
          relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300
          ${isDragOver 
            ? 'border-photo-primary bg-blue-50 scale-105' 
            : 'border-gray-300 hover:border-photo-primary hover:bg-gray-50'
          }
          ${selectedImage ? 'border-green-400 bg-green-50' : ''}
        `}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        {!selectedImage ? (
          <>
            <div className="mb-4">
              <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {isDragOver ? '¡Suelta la imagen aquí!' : 'Arrastra tu imagen aquí'}
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              o haz clic para seleccionar archivo
            </p>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div className="text-xs text-gray-500">
              Formatos: JPG, PNG, WEBP • Máximo: 10MB
            </div>
          </>
        ) : (
          <div className="space-y-4">
            {imagePreview && (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="max-w-full max-h-48 mx-auto rounded-lg shadow-md"
                />
                <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full p-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
              </div>
            )}
            <div className="text-sm text-green-600 font-medium">
              ✅ Imagen cargada correctamente
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
        )}
      </div>

      {/* Información adicional */}
      <div className="mt-4 text-xs text-gray-500 space-y-1">
        <div className="flex items-center justify-between">
          <span>Formatos soportados:</span>
          <span className="font-medium">JPG, PNG, WEBP</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Tamaño máximo:</span>
          <span className="font-medium">10 MB</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Resolución recomendada:</span>
          <span className="font-medium">1920x1080 o superior</span>
        </div>
      </div>
    </div>
  )
}
