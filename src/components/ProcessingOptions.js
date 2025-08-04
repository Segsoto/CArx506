'use client'

import { useState } from 'react'

export default function ProcessingOptions({ onProcess, disabled, isProcessing, processType }) {
  const [resizeOptions, setResizeOptions] = useState({
    width: 800,
    height: 600,
    maintainAspectRatio: true
  })

  const [showResizeOptions, setShowResizeOptions] = useState(false)

  const handleResize = () => {
    setShowResizeOptions(!showResizeOptions)
  }

  const handleResizeSubmit = () => {
    onProcess('resize', resizeOptions)
    setShowResizeOptions(false)
  }

  const processingOptions = [
    {
      id: 'remove-background',
      title: 'Eliminar Fondo',
      description: 'Remueve automáticamente el fondo usando IA',
      icon: '🗑️',
      color: 'from-red-400 to-red-600',
      hoverColor: 'hover:from-red-500 hover:to-red-700',
      action: () => onProcess('remove-background')
    },
    {
      id: 'enhance',
      title: 'Mejorar Calidad',
      description: 'Aumenta la resolución y mejora detalles',
      icon: '✨',
      color: 'from-green-400 to-green-600',
      hoverColor: 'hover:from-green-500 hover:to-green-700',
      action: () => onProcess('enhance')
    },
    {
      id: 'resize',
      title: 'Redimensionar',
      description: 'Cambia el tamaño manteniendo calidad',
      icon: '📏',
      color: 'from-blue-400 to-blue-600',
      hoverColor: 'hover:from-blue-500 hover:to-blue-700',
      action: handleResize
    }
  ]

  return (
    <div className="space-y-4">
      {processingOptions.map((option) => (
        <div key={option.id} className="relative">
          <button
            onClick={option.action}
            disabled={disabled}
            className={`
              w-full p-4 rounded-xl text-left transition-all duration-300 transform
              ${disabled 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                : `bg-gradient-to-r ${option.color} ${option.hoverColor} text-white hover:scale-105 hover:shadow-lg`
              }
              ${isProcessing && processType === option.id ? 'animate-pulse' : ''}
            `}
          >
            <div className="flex items-center space-x-3">
              <div className="text-2xl">{option.icon}</div>
              <div className="flex-1">
                <h4 className="font-semibold text-sm">{option.title}</h4>
                <p className={`text-xs ${disabled ? 'text-gray-400' : 'text-white/80'}`}>
                  {option.description}
                </p>
              </div>
              {isProcessing && processType === option.id && (
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              )}
            </div>
          </button>

          {/* Opciones de redimensionamiento */}
          {option.id === 'resize' && showResizeOptions && (
            <div className="mt-2 p-4 bg-gray-50 rounded-lg border-2 border-blue-200">
              <h5 className="font-medium mb-3 text-gray-800">Configuración de Redimensionamiento</h5>
              
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Ancho (px)
                  </label>
                  <input
                    type="number"
                    value={resizeOptions.width}
                    onChange={(e) => setResizeOptions(prev => ({ ...prev, width: parseInt(e.target.value) || 800 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min="100"
                    max="4000"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Alto (px)
                  </label>
                  <input
                    type="number"
                    value={resizeOptions.height}
                    onChange={(e) => setResizeOptions(prev => ({ ...prev, height: parseInt(e.target.value) || 600 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min="100"
                    max="4000"
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="flex items-center space-x-2 text-sm">
                  <input
                    type="checkbox"
                    checked={resizeOptions.maintainAspectRatio}
                    onChange={(e) => setResizeOptions(prev => ({ ...prev, maintainAspectRatio: e.target.checked }))}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700">Mantener proporción de aspecto</span>
                </label>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={handleResizeSubmit}
                  disabled={disabled || isProcessing}
                  className={`
                    flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors
                    ${disabled || isProcessing
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                    }
                  `}
                >
                  {isProcessing && processType === 'resize' ? 'Procesando...' : 'Aplicar'}
                </button>
                <button
                  onClick={() => setShowResizeOptions(false)}
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancelar
                </button>
              </div>

              {/* Presets de tamaño común */}
              <div className="mt-3 pt-3 border-t border-gray-200">
                <p className="text-xs font-medium text-gray-700 mb-2">Tamaños predefinidos:</p>
                <div className="grid grid-cols-2 gap-1 text-xs">
                  {[
                    { name: 'Instagram Square', w: 1080, h: 1080 },
                    { name: 'Instagram Story', w: 1080, h: 1920 },
                    { name: 'Facebook Cover', w: 1200, h: 630 },
                    { name: 'YouTube Thumbnail', w: 1280, h: 720 }
                  ].map((preset, index) => (
                    <button
                      key={index}
                      onClick={() => setResizeOptions(prev => ({ 
                        ...prev, 
                        width: preset.w, 
                        height: preset.h,
                        maintainAspectRatio: false 
                      }))}
                      className="p-1 text-left bg-white border border-gray-200 rounded hover:bg-gray-50 text-xs"
                    >
                      <div className="font-medium">{preset.name}</div>
                      <div className="text-gray-500">{preset.w}x{preset.h}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      ))}

      {/* Información sobre el procesamiento */}
      <div className="mt-6 p-3 bg-blue-50 rounded-lg border border-blue-200">
        <h5 className="font-medium text-blue-800 mb-2 text-sm">ℹ️ Información de Procesamiento</h5>
        <ul className="text-xs text-blue-700 space-y-1">
          <li>• <strong>Eliminar fondo:</strong> Usa IA para detectar y remover el fondo automáticamente</li>
          <li>• <strong>Mejorar calidad:</strong> Aumenta resolución usando super-resolución</li>
          <li>• <strong>Redimensionar:</strong> Cambia tamaño con algoritmos de alta calidad</li>
        </ul>
      </div>

      {isProcessing && (
        <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-yellow-600"></div>
            <div>
              <p className="text-sm font-medium text-yellow-800">
                Procesando imagen...
              </p>
              <p className="text-xs text-yellow-600">
                {processType === 'remove-background' && 'Eliminando fondo con IA...'}
                {processType === 'enhance' && 'Mejorando calidad con super-resolución...'}
                {processType === 'resize' && 'Redimensionando imagen...'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
