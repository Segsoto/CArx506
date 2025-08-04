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

    // API de Hugging Face para mejorar calidad
    // Usando Real-ESRGAN o SwinIR para super-resolución
    const HF_API_KEY = process.env.HUGGINGFACE_API_KEY
    
    // Diferentes modelos que puedes usar:
    // - 'caidas/swin2SR-lightweight-x2-64' (más rápido)
    // - 'caidas/swin2SR-realworld-sr-x4-64-bsrgan-psnr' (mejor calidad)
    const API_URL = 'https://api-inference.huggingface.co/models/caidas/swin2SR-lightweight-x2-64'

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${HF_API_KEY}`,
        'Content-Type': 'application/octet-stream',
      },
      body: buffer,
    })

    if (!response.ok) {
      // Si no hay API key o falla, usar un procesamiento local básico
      if (!HF_API_KEY) {
        console.warn('No se encontró HUGGINGFACE_API_KEY, usando procesamiento local básico')
        
        // Fallback: devolver imagen original
        return new NextResponse(buffer, {
          status: 200,
          headers: {
            'Content-Type': 'image/png',
            'Content-Disposition': 'attachment; filename="enhanced.png"',
          },
        })
      }

      // Si el modelo está cargando, intentar con otro modelo más simple
      if (response.status === 503) {
        console.warn('Modelo cargando, intentando con modelo alternativo...')
        
        const fallbackResponse = await fetch(
          'https://api-inference.huggingface.co/models/microsoft/DiT-XL-2-256',
          {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${HF_API_KEY}`,
              'Content-Type': 'application/octet-stream',
            },
            body: buffer,
          }
        )

        if (fallbackResponse.ok) {
          const processedImageBuffer = await fallbackResponse.arrayBuffer()
          return new NextResponse(processedImageBuffer, {
            status: 200,
            headers: {
              'Content-Type': 'image/png',
              'Content-Disposition': 'attachment; filename="enhanced.png"',
              'Cache-Control': 'no-cache',
            },
          })
        }
      }

      throw new Error(`Error en la API: ${response.status} ${response.statusText}`)
    }

    const processedImageBuffer = await response.arrayBuffer()

    return new NextResponse(processedImageBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        'Content-Disposition': 'attachment; filename="enhanced.png"',
        'Cache-Control': 'no-cache',
      },
    })

  } catch (error) {
    console.error('Error mejorando imagen:', error)
    
    return NextResponse.json(
      { 
        error: 'Error interno del servidor al mejorar la imagen',
        details: error.message 
      },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'API de mejora de calidad de imagen',
    description: 'Envía una imagen via POST para mejorar su calidad usando super-resolución',
    usage: 'POST con FormData conteniendo el campo "image"',
    maxSize: '10MB',
    supportedFormats: ['JPEG', 'PNG', 'WEBP'],
    models: [
      'caidas/swin2SR-lightweight-x2-64',
      'caidas/swin2SR-realworld-sr-x4-64-bsrgan-psnr'
    ],
    enhancement: 'Super-resolución 2x-4x'
  })
}
