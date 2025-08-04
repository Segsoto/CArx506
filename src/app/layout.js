import './globals.css'

export const metadata = {
  title: 'Photo Editor Pro - Herramientas para Fotógrafos',
  description: 'Elimina fondos, mejora la calidad y redimensiona tus imágenes con herramientas profesionales gratuitas.',
  keywords: 'fotografía, edición de imágenes, eliminar fondo, mejorar calidad, redimensionar',
  authors: [{ name: 'Fotógrafo Profesional' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#2563eb',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="min-h-screen bg-gradient-to-br from-photo-light to-gray-100">
        <header className="gradient-bg text-white py-6 shadow-lg">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <span className="text-xl font-bold">📸</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold">Photo Editor Pro</h1>
                  <p className="text-blue-100 text-sm">Herramientas profesionales para fotógrafos</p>
                </div>
              </div>
              <div className="hidden md:flex items-center space-x-6 text-sm">
                <span className="bg-white/20 px-3 py-1 rounded-full">🚀 Gratis</span>
                <span className="bg-white/20 px-3 py-1 rounded-full">⚡ Rápido</span>
                <span className="bg-white/20 px-3 py-1 rounded-full">🔒 Seguro</span>
              </div>
            </div>
          </div>
        </header>
        
        <main className="flex-1">
          {children}
        </main>
        
        <footer className="bg-photo-dark text-white py-8 mt-16">
          <div className="container mx-auto px-4 text-center">
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-2">Photo Editor Pro</h3>
              <p className="text-gray-300 text-sm max-w-md mx-auto">
                Herramientas profesionales de edición de imágenes diseñadas especialmente 
                para fotógrafos que buscan eficiencia y calidad.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 text-sm">
              <div>
                <h4 className="font-semibold mb-2 text-photo-accent">🎯 Características</h4>
                <ul className="text-gray-300 space-y-1">
                  <li>Eliminación de fondos IA</li>
                  <li>Mejora de calidad automática</li>
                  <li>Redimensionamiento inteligente</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-photo-accent">⚡ Ventajas</h4>
                <ul className="text-gray-300 space-y-1">
                  <li>100% gratuito</li>
                  <li>Sin registro requerido</li>
                  <li>Procesamiento rápido</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-photo-accent">🔧 Tecnología</h4>
                <ul className="text-gray-300 space-y-1">
                  <li>Inteligencia Artificial</li>
                  <li>APIs de Hugging Face</li>
                  <li>Optimizado para Vercel</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-600 pt-4 text-gray-400 text-sm">
              <p>&copy; 2025 Photo Editor Pro. Hecho con ❤️ para fotógrafos profesionales.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
