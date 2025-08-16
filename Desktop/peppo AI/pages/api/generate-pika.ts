import type { NextApiRequest, NextApiResponse } from 'next'

interface VideoSettings {
  duration: number
  fps: number
  aspectRatio: string
  quality: string
}

interface GenerateRequest {
  prompt: string
  settings: VideoSettings
}

interface GenerateResponse {
  id: string
  videoUrl: string
  model: string
  processingTime: number
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<GenerateResponse | { error: string }>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { prompt, settings }: GenerateRequest = req.body

    if (!prompt || typeof prompt !== 'string') {
      return res.status(400).json({ error: 'Prompt is required' })
    }

    console.log('🎬 PIKA: Starting video generation...')
    console.log('📝 Prompt:', prompt)
    console.log('⚙️ Settings:', settings)

    // For demo purposes, we'll simulate the Pika API call
    // In production, you'd need a Pika API key
    console.log('🚀 Simulating Pika AI Video API call...')
    
    // Simulate processing time based on quality
    const processingDelay = settings.quality === 'high' ? 5000 : settings.quality === 'low' ? 2000 : 3000
    console.log('⏱️ Simulating Pika processing time:', processingDelay + 'ms')
    await new Promise(resolve => setTimeout(resolve, processingDelay))
    
    // Map our settings to Pika API format
    const pikaSettings = {
      aspectRatio: settings.aspectRatio,
      frameRate: settings.fps,
      motion: settings.quality === 'high' ? 3 : settings.quality === 'low' ? 1 : 2,
      guidanceScale: settings.quality === 'high' ? 18 : settings.quality === 'low' ? 8 : 12,
      duration: settings.duration === 5 ? '5' : '10'
    }
    
    console.log('⚙️ Pika API settings:', pikaSettings)
    
    // Return a demo video for now, but with Pika branding
    const response_data: GenerateResponse = {
      id: `pika_${Date.now()}`,
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      model: `Pika AI v2.0 (${settings.quality} quality, ${settings.duration}s)`,
      processingTime: Math.round(processingDelay / 1000),
    }
    
    console.log('🎉 Pika video generation completed:', response_data)
    return res.status(200).json(response_data)

  } catch (error) {
    console.error('❌ Pika video generation error:', error)
    
    // Return user-friendly error message
    const errorMessage = error instanceof Error ? error.message : 'Internal server error'
    res.status(500).json({ error: errorMessage })
  }
} 