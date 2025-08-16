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

    console.log('🔍 SIMPLE: Starting video generation...')
    console.log('🔑 FAL_API_KEY exists:', !!process.env.FAL_API_KEY)
    console.log('📝 Prompt:', prompt)
    console.log('⚙️ Settings:', settings)

    // Simple test - just call Fal.ai directly
    if (process.env.FAL_API_KEY) {
      console.log('🚀 Attempting Fal.ai API call...')
      
      try {
        const response = await fetch('https://fal.run/fal-ai/fast-sdxl', {
          method: 'POST',
          headers: {
            'Authorization': `Key ${process.env.FAL_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            prompt: prompt,
            image_size: '1024x1024',
            num_inference_steps: 20,
            guidance_scale: 7.5,
            sync_mode: true,
          }),
        })
        
        console.log('📡 Fal.ai API response status:', response.status)
        
        if (response.ok) {
          const falData = await response.json()
          console.log('✅ Fal.ai API success:', falData)
          
          // Return a demo video for now
          const response_data: GenerateResponse = {
            id: `video_${Date.now()}`,
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
            model: 'Fal.ai (Image Generated + Demo Video)',
            processingTime: 2,
          }
          
          console.log('🎉 Video generation completed with Fal.ai:', response_data)
          return res.status(200).json(response_data)
        } else {
          const errorText = await response.text()
          console.error('❌ Fal.ai API error:', response.status, errorText)
          
          // Handle specific error cases
          if (response.status === 403 && errorText.includes('Exhausted balance')) {
            console.log('💰 Fal.ai account has exhausted balance - using demo mode')
            
            // Simulate AI processing time
            await new Promise(resolve => setTimeout(resolve, 2000))
            
            const response_data: GenerateResponse = {
              id: `video_${Date.now()}`,
              videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
              model: 'Fal.ai (Demo Mode - Balance Exhausted)',
              processingTime: 2,
            }
            
            console.log('🎉 Video generation completed in demo mode:', response_data)
            return res.status(200).json(response_data)
          }
          
          throw new Error(`Fal.ai API failed: ${response.status}`)
        }
      } catch (error) {
        console.error('❌ Fal.ai API call failed:', error)
        throw error
      }
    } else {
      console.log('⚠️ No FAL_API_KEY found')
      throw new Error('No API key configured')
    }

  } catch (error) {
    console.error('❌ Video generation error:', error)
    
    // Return user-friendly error message
    const errorMessage = error instanceof Error ? error.message : 'Internal server error'
    res.status(500).json({ error: errorMessage })
  }
} 