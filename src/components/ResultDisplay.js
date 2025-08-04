'use client'

export default function ResultDisplay({ originalImage, processedImage, isProcessing, processType }) {
  
  const handleDownload = () => {
    if (processedImage) {
      const link = document.createElement('a')
      link.href = processedImage
      link.download = `processed-image-${Date.now()}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  const getProcessingMessage = () => {
    switch (processType) {
      case 'remove-background':
        return {
          title: 'Eliminando fondo...',
          description: 'La IA está analizando tu imagen para detectar y remover el fondo',
          icon: '🗑️'
        }
      case 'enhance':
        return {
          title: 'Mejorando calidad...',
          description: 'Aplicando algoritmos de super-resolución para mejorar los detalles',
          icon: '✨'
        }
      case 'resize':
        return {
          title: 'Redimensionando...',
          description: 'Cambiando el tamaño de la imagen manteniendo la calidad óptima',
          icon: '📏'
        }
      default:
        return {
          title: 'Procesando...',
          description: 'Trabajando en tu imagen',
          icon: '⚡'
        }
    }
  }

  if (isProcessing) {
    const processing = getProcessingMessage()
    return (
      <div className="text-center py-8">
        <div className="relative">
          {/* Animación de carga */}
          <div className="mx-auto w-20 h-20 relative mb-6">
            <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-photo-primary border-t-transparent rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl">{processing.icon}</span>
            </div>
          </div>
          
          <h3 className="text-lg font-semibold text-photo-dark mb-2">
            {processing.title}
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            {processing.description}
          </p>
          
          {/* Barra de progreso simulada */}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
            <div className="bg-photo-primary h-2 rounded-full animate-pulse" style={{width: '60%'}}></div>
          </div>
          
          <p className="text-xs text-gray-500">
            Esto puede tomar unos segundos...
          </p>
        </div>
      </div>
    )
  }

  if (!originalImage && !processedImage) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">📸</span>
        </div>
        <h3 className="text-lg font-medium text-gray-600 mb-2">
          Sin imagen seleccionada
        </h3>
        <p className="text-sm text-gray-500">
          Sube una imagen y elige una herramienta de edición para ver el resultado aquí.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Imagen original */}
      {originalImage && (
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">📷 Imagen Original</h4>
          <div className="relative">
            <img
              src={originalImage}
              alt="Original"
              className="w-full h-auto max-h-48 object-cover rounded-lg shadow-md border-2 border-gray-200"
            />
            <div className="absolute top-2 left-2 bg-black/50 text-white px-2 py-1 rounded text-xs">
              Original
            </div>
          </div>
        </div>
      )}

      {/* Imagen procesada */}
      {processedImage && (
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">✨ Resultado Procesado</h4>
          <div className="relative">
            <img
              src={processedImage}
              alt="Processed"
              className="w-full h-auto max-h-48 object-cover rounded-lg shadow-md border-2 border-green-400"
            />
            <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs">
              Procesado
            </div>
            <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full p-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
          </div>

          {/* Botón de descarga */}
          <button
            onClick={handleDownload}
            className="w-full mt-3 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-4 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
            <span className="font-medium">Descargar Resultado</span>
          </button>

          {/* Información del resultado */}
          <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-200">
            <h5 className="font-medium text-green-800 mb-1 text-sm">🎉 ¡Procesamiento Completado!</h5>
            <p className="text-xs text-green-700">
              Tu imagen ha sido procesada exitosamente. Puedes descargarla usando el botón de arriba.
            </p>
          </div>
        </div>
      )}

      {/* Comparación lado a lado si ambas imágenes están disponibles */}
      {originalImage && processedImage && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="text-sm font-medium text-gray-700 mb-3">🔍 Comparación</h4>
          <div className="grid grid-cols-2 gap-3">
            <div className="text-center">
              <img
                src={originalImage}
                alt="Original"
                className="w-full h-24 object-cover rounded border"
              />
              <p className="text-xs text-gray-600 mt-1">Antes</p>
            </div>
            <div className="text-center">
              <img
                src={processedImage}
                alt="Processed"
                className="w-full h-24 object-cover rounded border-2 border-green-400"
              />
              <p className="text-xs text-green-600 mt-1 font-medium">Después</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
