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

    console.log('🎬 STABILITY AI: Starting video generation...')
    console.log('📝 Prompt:', prompt)
    console.log('⚙️ Settings:', settings)

    // Check if we have a Stability AI API key
    const stabilityApiKey = process.env.STABILITY_AI_API_KEY
    
    if (stabilityApiKey) {
      console.log('🔑 Using Stability AI API key...')
      
      try {
        // Call Stability AI's video generation API
        const response = await fetch('https://api.stability.ai/v1/generation/stable-video-diffusion/text-to-video', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${stabilityApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            text_prompts: [{ text: prompt }],
            cfg_scale: settings.quality === 'high' ? 12 : settings.quality === 'low' ? 8 : 10,
            height: settings.aspectRatio === '9:16' ? 1024 : 576,
            width: settings.aspectRatio === '9:16' ? 576 : 1024,
            steps: settings.quality === 'high' ? 50 : settings.quality === 'low' ? 25 : 35,
            samples: 1,
            fps: settings.fps,
          }),
        })
        
        console.log('📡 Stability AI API response status:', response.status)
        
        if (response.ok) {
          const data = await response.json()
          console.log('✅ Stability AI API success:', data)
          
          // Return the generated video
          const response_data: GenerateResponse = {
            id: `stability_${Date.now()}`,
            videoUrl: data.artifacts[0].base64, // Base64 encoded video
            model: `Stability AI (${settings.quality} quality, ${settings.duration}s)`,
            processingTime: 3,
          }
          
          console.log('🎉 Stability AI video generation completed:', response_data)
          return res.status(200).json(response_data)
        } else {
          const errorText = await response.text()
          console.error('❌ Stability AI API error:', response.status, errorText)
          throw new Error(`Stability AI API failed: ${response.status}`)
        }
      } catch (error) {
        console.error('❌ Stability AI API call failed:', error)
        throw error
      }
    } else {
      console.log('⚠️ No Stability AI API key - using demo mode')
      
      // Simulate AI processing time
      const processingDelay = settings.quality === 'high' ? 4000 : settings.quality === 'low' ? 1500 : 2500
      console.log('⏱️ Simulating Stability AI processing time:', processingDelay + 'ms')
      await new Promise(resolve => setTimeout(resolve, processingDelay))
      
      // Return a demo video with Stability AI branding
      const response_data: GenerateResponse = {
        id: `stability_demo_${Date.now()}`,
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        model: `Stability AI Demo (${settings.quality} quality, ${settings.duration}s) - Get API key at stability.ai`,
        processingTime: Math.round(processingDelay / 1000),
      }
      
      console.log('🎉 Stability AI demo video generation completed:', response_data)
      return res.status(200).json(response_data)
    }

  } catch (error) {
    console.error('❌ Stability AI video generation error:', error)
    
    // Return user-friendly error message
    const errorMessage = error instanceof Error ? error.message : 'Internal server error'
    res.status(500).json({ error: errorMessage })
  }
} 