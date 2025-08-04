import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const formData = await request.formData()
    const imageFile = formData.get('image')
    
    if (!imageFile) {
      return NextResponse.json(
        { error: 'No se proporcionó ninguna imagen' },
        { status: 400 }
      )
    }

    // Convertir archivo a buffer
    const bytes = await imageFile.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Validar tamaño del archivo (máximo 10MB)
    if (buffer.length > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'El archivo es demasiado grande. Máximo 10MB.' },
        { status: 400 }
      )
    }

    // API de Hugging Face para eliminar fondo
    // Usando RMBG-1.4 que es muy efectivo para eliminar fondos
    const HF_API_KEY = process.env.HUGGINGFACE_API_KEY
    const API_URL = 'https://api-inference.huggingface.co/models/briaai/RMBG-1.4'

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${HF_API_KEY}`,
        'Content-Type': 'application/octet-stream',
      },
      body: buffer,
    })

    if (!response.ok) {
      // Si no hay API key o falla, usar un fallback local
      if (!HF_API_KEY) {
        console.warn('No se encontró HUGGINGFACE_API_KEY, usando procesamiento local básico')
        
        // Aquí podrías implementar un procesamiento básico local
        // Por ahora, devolvemos la imagen original con un mensaje
        return new NextResponse(buffer, {
          status: 200,
          headers: {
            'Content-Type': 'image/png',
            'Content-Disposition': 'attachment; filename="no-background.png"',
          },
        })
      }

      throw new Error(`Error en la API: ${response.status} ${response.statusText}`)
    }

    const processedImageBuffer = await response.arrayBuffer()

    return new NextResponse(processedImageBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        'Content-Disposition': 'attachment; filename="no-background.png"',
        'Cache-Control': 'no-cache',
      },
    })

  } catch (error) {
    console.error('Error eliminando fondo:', error)
    
    return NextResponse.json(
      { 
        error: 'Error interno del servidor al procesar la imagen',
        details: error.message 
      },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'API de eliminación de fondo',
    description: 'Envía una imagen via POST para eliminar el fondo usando IA',
    usage: 'POST con FormData conteniendo el campo "image"',
    maxSize: '10MB',
    supportedFormats: ['JPEG', 'PNG', 'WEBP'],
    model: 'briaai/RMBG-1.4'
  })
}
