import { NextResponse } from 'next/server'
import sharp from 'sharp'

export async function POST(request) {
  try {
    const formData = await request.formData()
    const imageFile = formData.get('image')
    const width = parseInt(formData.get('width')) || 800
    const height = parseInt(formData.get('height')) || 600
    const maintainAspectRatio = formData.get('maintainAspectRatio') === 'true'
    
    if (!imageFile) {
      return NextResponse.json(
        { error: 'No se proporcionó ninguna imagen' },
        { status: 400 }
      )
    }

    // Validar dimensiones
    if (width < 50 || width > 4000 || height < 50 || height > 4000) {
      return NextResponse.json(
        { error: 'Las dimensiones deben estar entre 50 y 4000 píxeles' },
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

    // Obtener información de la imagen original
    const imageInfo = await sharp(buffer).metadata()
    
    // Configurar opciones de redimensionamiento
    let resizeOptions = {}
    
    if (maintainAspectRatio) {
      // Mantener proporción, ajustar al tamaño que quepa dentro de las dimensiones especificadas
      resizeOptions = {
        width,
        height,
        fit: 'inside',
        withoutEnlargement: false
      }
    } else {
      // Redimensionar exacto, puede distorsionar la imagen
      resizeOptions = {
        width,
        height,
        fit: 'fill'
      }
    }

    // Procesar imagen con Sharp
    const processedImageBuffer = await sharp(buffer)
      .resize(resizeOptions)
      .png({ 
        quality: 90,
        compression: 6 
      })
      .toBuffer()

    // Obtener información de la imagen procesada
    const processedInfo = await sharp(processedImageBuffer).metadata()

    return new NextResponse(processedImageBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        'Content-Disposition': 'attachment; filename="resized.png"',
        'X-Original-Dimensions': `${imageInfo.width}x${imageInfo.height}`,
        'X-New-Dimensions': `${processedInfo.width}x${processedInfo.height}`,
        'X-Aspect-Ratio-Maintained': maintainAspectRatio.toString(),
        'Cache-Control': 'no-cache',
      },
    })

  } catch (error) {
    console.error('Error redimensionando imagen:', error)
    
    return NextResponse.json(
      { 
        error: 'Error interno del servidor al redimensionar la imagen',
        details: error.message 
      },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'API de redimensionamiento de imagen',
    description: 'Envía una imagen via POST para redimensionarla usando Sharp.js',
    usage: 'POST con FormData conteniendo: image, width, height, maintainAspectRatio',
    parameters: {
      image: 'Archivo de imagen (required)',
      width: 'Ancho en píxeles (50-4000, default: 800)',
      height: 'Alto en píxeles (50-4000, default: 600)',
      maintainAspectRatio: 'true/false (default: true)'
    },
    maxSize: '10MB',
    supportedFormats: ['JPEG', 'PNG', 'WEBP', 'TIFF', 'GIF'],
    outputFormat: 'PNG',
    quality: 'Alta calidad con compresión optimizada',
    commonSizes: {
      'Instagram Square': '1080x1080',
      'Instagram Story': '1080x1920',
      'Facebook Cover': '1200x630',
      'YouTube Thumbnail': '1280x720',
      'Twitter Header': '1500x500',
      'LinkedIn Banner': '1584x396'
    }
  })
}
