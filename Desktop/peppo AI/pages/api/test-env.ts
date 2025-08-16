import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const falApiKey = process.env.FAL_API_KEY
  const hasKey = !!falApiKey
  const keyPreview = falApiKey ? `${falApiKey.substring(0, 10)}...` : 'NOT SET'
  
  console.log('🔍 Environment Check:')
  console.log('FAL_API_KEY exists:', hasKey)
  console.log('FAL_API_KEY preview:', keyPreview)
  console.log('All env vars:', Object.keys(process.env).filter(key => key.includes('API')))
  
  res.status(200).json({
    falApiKeyExists: hasKey,
    falApiKeyPreview: keyPreview,
    allApiKeys: Object.keys(process.env).filter(key => key.includes('API')),
    nodeEnv: process.env.NODE_ENV
  })
} 