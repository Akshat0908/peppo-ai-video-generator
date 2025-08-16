import { useState, useEffect } from 'react'

interface VideoResult {
  id: string
  prompt: string
  videoUrl: string
  createdAt: string
  model: string
  processingTime: number
  settings: {
    duration: number
    fps: number
    aspectRatio: string
    quality: string
  }
  status: 'generating' | 'completed' | 'failed'
}

interface StatsDashboardProps {
  videoHistory: VideoResult[]
  className?: string
}

export default function StatsDashboard({ videoHistory, className = '' }: StatsDashboardProps) {
  const [stats, setStats] = useState({
    totalVideos: 0,
    totalProcessingTime: 0,
    averageProcessingTime: 0,
    successRate: 0,
    mostUsedModel: '',
    mostUsedQuality: '',
    mostUsedAspectRatio: '',
    totalDuration: 0,
  })

  useEffect(() => {
    if (videoHistory.length === 0) {
      setStats({
        totalVideos: 0,
        totalProcessingTime: 0,
        averageProcessingTime: 0,
        successRate: 0,
        mostUsedModel: '',
        mostUsedQuality: '',
        mostUsedAspectRatio: '',
        totalDuration: 0,
      })
      return
    }

    const completedVideos = videoHistory.filter(v => v.status === 'completed')
    const totalProcessingTime = completedVideos.reduce((sum, v) => sum + v.processingTime, 0)
    const totalDuration = completedVideos.reduce((sum, v) => sum + v.settings.duration, 0)
    
    // Count occurrences
    const modelCounts: Record<string, number> = {}
    const qualityCounts: Record<string, number> = {}
    const aspectRatioCounts: Record<string, number> = {}
    
    completedVideos.forEach(video => {
      modelCounts[video.model] = (modelCounts[video.model] || 0) + 1
      qualityCounts[video.settings.quality] = (qualityCounts[video.settings.quality] || 0) + 1
      aspectRatioCounts[video.settings.aspectRatio] = (aspectRatioCounts[video.settings.aspectRatio] || 0) + 1
    })

    const mostUsedModel = Object.entries(modelCounts).sort(([,a], [,b]) => b - a)[0]?.[0] || ''
    const mostUsedQuality = Object.entries(qualityCounts).sort(([,a], [,b]) => b - a)[0]?.[0] || ''
    const mostUsedAspectRatio = Object.entries(aspectRatioCounts).sort(([,a], [,b]) => b - a)[0]?.[0] || ''

    setStats({
      totalVideos: videoHistory.length,
      totalProcessingTime,
      averageProcessingTime: completedVideos.length > 0 ? Math.round(totalProcessingTime / completedVideos.length) : 0,
      successRate: Math.round((completedVideos.length / videoHistory.length) * 100),
      mostUsedModel,
      mostUsedQuality,
      mostUsedAspectRatio,
      totalDuration,
    })
  }, [videoHistory])

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
  }

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'high': return 'text-green-600 bg-green-100'
      case 'medium': return 'text-blue-600 bg-blue-100'
      case 'low': return 'text-orange-600 bg-orange-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getAspectRatioLabel = (ratio: string) => {
    const labels: Record<string, string> = {
      '16:9': 'Widescreen',
      '9:16': 'Portrait',
      '1:1': 'Square',
      '4:3': 'Standard'
    }
    return labels[ratio] || ratio
  }

  if (videoHistory.length === 0) {
    return (
      <div className={`bg-white rounded-xl shadow-lg p-6 border border-gray-100 ${className}`}>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Statistics Dashboard</h3>
        <div className="text-center py-8 text-gray-500">
          <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <p>No videos generated yet</p>
          <p className="text-sm">Generate your first video to see statistics</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`bg-white rounded-xl shadow-lg p-6 border border-gray-100 ${className}`}>
      <h3 className="text-xl font-semibold text-gray-900 mb-6">Statistics Dashboard</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center p-4 bg-blue-50 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{stats.totalVideos}</div>
          <div className="text-sm text-blue-700">Total Videos</div>
        </div>
        
        <div className="text-center p-4 bg-green-50 rounded-lg">
          <div className="text-2xl font-bold text-green-600">{stats.successRate}%</div>
          <div className="text-sm text-green-700">Success Rate</div>
        </div>
        
        <div className="text-center p-4 bg-purple-50 rounded-lg">
          <div className="text-2xl font-bold text-purple-600">{formatTime(stats.totalDuration)}</div>
          <div className="text-sm text-purple-700">Total Duration</div>
        </div>
        
        <div className="text-center p-4 bg-orange-50 rounded-lg">
          <div className="text-2xl font-bold text-orange-600">{stats.averageProcessingTime}s</div>
          <div className="text-sm text-orange-700">Avg. Processing</div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <span className="text-sm font-medium text-gray-600">Most Used Model:</span>
          <span className="text-sm font-semibold text-gray-900">{stats.mostUsedModel || 'N/A'}</span>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <span className="text-sm font-medium text-gray-600">Preferred Quality:</span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getQualityColor(stats.mostUsedQuality)}`}>
            {stats.mostUsedQuality ? stats.mostUsedQuality.charAt(0).toUpperCase() + stats.mostUsedQuality.slice(1) : 'N/A'}
          </span>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <span className="text-sm font-medium text-gray-600">Popular Aspect Ratio:</span>
          <span className="text-sm font-semibold text-gray-900">
            {stats.mostUsedAspectRatio ? getAspectRatioLabel(stats.mostUsedAspectRatio) : 'N/A'}
          </span>
        </div>
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-2">📊 Performance Insights</h4>
        <div className="text-sm text-blue-800 space-y-1">
          {stats.averageProcessingTime > 10 && (
            <p>• High quality videos take longer to process</p>
          )}
          {stats.successRate < 90 && (
            <p>• Consider adjusting prompts for better success rate</p>
          )}
          {stats.totalVideos > 5 && (
            <p>• You're becoming a video generation expert!</p>
          )}
        </div>
      </div>
    </div>
  )
} 