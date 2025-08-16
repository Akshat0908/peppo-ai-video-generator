import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  console.log('🔍 DEBUG: Starting debug endpoint')
  
  // Test 1: Check environment variables
  const falApiKey = process.env.FAL_API_KEY
  console.log('🔑 FAL_API_KEY exists:', !!falApiKey)
  console.log('🔑 FAL_API_KEY value:', falApiKey ? `${falApiKey.substring(0, 10)}...` : 'NOT SET')
  
  // Test 2: Check if the API object can be created
  try {
    const testApi = {
      name: 'Fal.ai',
      key: process.env.FAL_API_KEY,
      generate: async () => ({ videoUrl: 'test', model: 'test' })
    }
    console.log('✅ Test API object created successfully:', testApi.name, !!testApi.key)
  } catch (error) {
    console.error('❌ Error creating test API object:', error)
  }
  
  // Test 3: Check the apis array
  try {
    const apis = [
      {
        name: 'Fal.ai',
        key: process.env.FAL_API_KEY,
        generate: async () => ({ videoUrl: 'test', model: 'test' })
      }
    ]
    console.log('✅ APIs array created successfully, length:', apis.length)
    console.log('🔍 First API:', apis[0].name, !!apis[0].key)
  } catch (error) {
    console.error('❌ Error creating APIs array:', error)
  }
  
  // Test 4: Check the loop logic
  try {
    const apis = [
      {
        name: 'Fal.ai',
        key: process.env.FAL_API_KEY,
        generate: async () => ({ videoUrl: 'test', model: 'test' })
      }
    ]
    
    console.log('🔍 Testing loop logic...')
    for (const api of apis) {
      console.log(`🚀 Checking ${api.name} API...`)
      if (api.key) {
        console.log(`✅ ${api.name} API key found, attempting to use...`)
        break
      } else {
        console.log(`⚠️ ${api.name} API key not configured`)
      }
    }
    console.log('✅ Loop logic completed successfully')
  } catch (error) {
    console.error('❌ Error in loop logic:', error)
  }
  
  res.status(200).json({
    message: 'Debug completed - check console',
    falApiKeyExists: !!falApiKey,
    falApiKeyPreview: falApiKey ? `${falApiKey.substring(0, 10)}...` : 'NOT SET'
  })
} 