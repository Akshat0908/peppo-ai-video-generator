import { useState, useCallback } from 'react'
import Head from 'next/head'
import VideoPlayer from '../components/VideoPlayer'
import PromptSuggestions from '../components/PromptSuggestions'
import StatsDashboard from '../components/StatsDashboard'

interface VideoSettings {
  duration: number
  fps: number
  aspectRatio: string
  quality: string
}

interface VideoResult {
  id: string
  prompt: string
  videoUrl: string
  createdAt: string
  model: string
  processingTime: number
  settings: VideoSettings
  status: 'generating' | 'completed' | 'failed'
}

const ASPECT_RATIOS = [
  { value: '16:9', label: 'Widescreen (16:9)' },
  { value: '9:16', label: 'Portrait (9:16)' },
  { value: '1:1', label: 'Square (1:1)' },
  { value: '4:3', label: 'Standard (4:3)' },
]

const QUALITY_OPTIONS = [
  { value: 'low', label: 'Low (Fast)', description: 'Quick generation, lower quality' },
  { value: 'medium', label: 'Medium (Balanced)', description: 'Good balance of speed and quality' },
  { value: 'high', label: 'High (Slow)', description: 'Best quality, longer generation time' },
]

export default function Home() {
  const [prompt, setPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [currentVideo, setCurrentVideo] = useState<VideoResult | null>(null)
  const [videoHistory, setVideoHistory] = useState<VideoResult[]>([])
  const [error, setError] = useState('')
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [settings, setSettings] = useState<VideoSettings>({
    duration: 6,
    fps: 24,
    aspectRatio: '16:9',
    quality: 'medium',
  })

  const handleGenerateVideo = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt')
      return
    }

    setIsGenerating(true)
    setError('')

    // Create a temporary video result for real-time updates
    const tempVideo: VideoResult = {
      id: `temp_${Date.now()}`,
      prompt: prompt.trim(),
      videoUrl: '',
      createdAt: new Date().toISOString(),
      model: 'Processing...',
      processingTime: 0,
      settings,
      status: 'generating',
    }

    setCurrentVideo(tempVideo)

    try {
      const response = await fetch('/api/generate-stability', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          prompt: prompt.trim(),
          settings 
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate video')
      }

      const result = await response.json()
      
      const videoResult: VideoResult = {
        id: result.id || Date.now().toString(),
        prompt: prompt.trim(),
        videoUrl: result.videoUrl,
        createdAt: new Date().toISOString(),
        model: result.model || 'AI Model',
        processingTime: result.processingTime || 0,
        settings,
        status: 'completed',
      }

      setCurrentVideo(videoResult)
      setVideoHistory(prev => [videoResult, ...prev])
      setPrompt('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      if (tempVideo) {
        setCurrentVideo({
          ...tempVideo,
          status: 'failed',
          model: 'Failed',
        })
      }
    } finally {
      setIsGenerating(false)
    }
  }, [prompt, settings])

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isGenerating) {
      handleGenerateVideo()
    }
  }

  const handleSettingChange = (key: keyof VideoSettings, value: string | number) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  const clearHistory = () => {
    setVideoHistory([])
    setCurrentVideo(null)
  }

  const downloadVideo = (video: VideoResult) => {
    if (video.videoUrl) {
      const link = document.createElement('a')
      link.href = video.videoUrl
      link.download = `video_${video.id}.mp4`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  return (
    <>
      <Head>
        <title>Peppo AI - Advanced Video Generator</title>
        <meta name="description" content="AI-powered video generation with advanced controls" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">
              Peppo AI Video Generator
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transform your ideas into stunning videos with AI. Advanced controls, multiple models, and professional quality output.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Main Input Section */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                <div className="mb-6">
                  <label htmlFor="prompt" className="block text-lg font-semibold text-gray-800 mb-3">
                    Describe your video
                  </label>
                  <textarea
                    id="prompt"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="e.g., A futuristic city skyline with flying cars at sunset, cinematic lighting, 8K quality, smooth camera movement"
                    className="input-field h-28 resize-none text-lg"
                    disabled={isGenerating}
                  />
                  <div className="mt-2 text-sm text-gray-500">
                    {prompt.length}/500 characters
                  </div>
                </div>

                {/* Advanced Settings Toggle */}
                <div className="mb-6">
                  <button
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    className="flex items-center text-blue-600 hover:text-blue-700 font-medium"
                  >
                    <svg className={`w-5 h-5 mr-2 transition-transform ${showAdvanced ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    Advanced Settings
                  </button>
                </div>

                {/* Advanced Settings Panel */}
                {showAdvanced && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6 p-6 bg-gray-50 rounded-xl">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Duration (seconds)
                      </label>
                      <input
                        type="range"
                        min="3"
                        max="15"
                        value={settings.duration}
                        onChange={(e) => handleSettingChange('duration', parseInt(e.target.value))}
                        className="w-full"
                      />
                      <div className="text-sm text-gray-600 mt-1">{settings.duration}s</div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        FPS
                      </label>
                      <select
                        value={settings.fps}
                        onChange={(e) => handleSettingChange('fps', parseInt(e.target.value))}
                        className="input-field"
                      >
                        <option value={24}>24 FPS (Film)</option>
                        <option value={30}>30 FPS (Standard)</option>
                        <option value={60}>60 FPS (Smooth)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Aspect Ratio
                      </label>
                      <select
                        value={settings.aspectRatio}
                        onChange={(e) => handleSettingChange('aspectRatio', e.target.value)}
                        className="input-field"
                      >
                        {ASPECT_RATIOS.map(ratio => (
                          <option key={ratio.value} value={ratio.value}>
                            {ratio.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Quality
                      </label>
                      <select
                        value={settings.quality}
                        onChange={(e) => handleSettingChange('quality', e.target.value)}
                        className="input-field"
                      >
                        {QUALITY_OPTIONS.map(option => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      <div className="text-xs text-gray-500 mt-1">
                        {QUALITY_OPTIONS.find(q => q.value === settings.quality)?.description}
                      </div>
                    </div>
                  </div>
                )}
                
                <button
                  onClick={handleGenerateVideo}
                  disabled={isGenerating || !prompt.trim()}
                  className="btn-primary w-full text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
                >
                  <span className="relative z-10">
                    {isGenerating ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                        Generating Video...
                      </div>
                    ) : (
                      'Generate Video'
                    )}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>

                {error && (
                  <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      <p className="text-red-700">{error}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <PromptSuggestions
                onSelectPrompt={setPrompt}
                className="sticky top-8"
              />
              
              <StatsDashboard
                videoHistory={videoHistory}
                className="sticky top-8"
              />
            </div>
          </div>

          {/* Current Video Display */}
          {currentVideo && (
            <div className="max-w-5xl mx-auto mb-8">
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-3xl font-bold text-gray-900">Generated Video</h2>
                  <div className="flex gap-3">
                    <button
                      onClick={() => downloadVideo(currentVideo)}
                      className="btn-secondary flex items-center"
                      disabled={currentVideo.status !== 'completed'}
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download
                    </button>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-gray-700 mb-3 text-lg">
                    <strong>Prompt:</strong> {currentVideo.prompt}
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="font-medium text-gray-600">Model</div>
                      <div className="text-gray-900">{currentVideo.model}</div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="font-medium text-gray-600">Processing Time</div>
                      <div className="text-gray-900">{currentVideo.processingTime}s</div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="font-medium text-gray-600">Duration</div>
                      <div className="text-gray-900">{currentVideo.settings.duration}s</div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="font-medium text-gray-600">Quality</div>
                      <div className="text-gray-900 capitalize">{currentVideo.settings.quality}</div>
                    </div>
                  </div>
                </div>

                <div className="relative">
                  {currentVideo.status === 'generating' ? (
                    <div className="bg-gray-100 rounded-lg p-12 text-center">
                      <div className="animate-pulse-slow">
                        <svg className="w-16 h-16 text-blue-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-lg text-gray-600">AI is creating your video...</p>
                        <p className="text-sm text-gray-500 mt-2">This may take a few minutes</p>
                      </div>
                    </div>
                  ) : currentVideo.status === 'failed' ? (
                    <div className="bg-red-50 rounded-lg p-12 text-center">
                      <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      <p className="text-lg text-red-600">Video generation failed</p>
                      <p className="text-sm text-red-500 mt-2">Please try again with a different prompt</p>
                    </div>
                  ) : (
                    <VideoPlayer
                      src={currentVideo.videoUrl}
                      poster="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg"
                      className="w-full h-96"
                    />
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Video History */}
          {videoHistory.length > 0 && (
            <div className="max-w-7xl mx-auto">
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-3xl font-bold text-gray-900">Video Gallery</h2>
                  <button
                    onClick={clearHistory}
                    className="text-red-600 hover:text-red-700 font-medium"
                  >
                    Clear History
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {videoHistory.map((video) => (
                    <div key={video.id} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                      <p className="text-gray-700 mb-3 line-clamp-2 font-medium">
                        {video.prompt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                        <span>{video.model}</span>
                        <span>{video.processingTime}s</span>
                      </div>
                      <VideoPlayer
                        src={video.videoUrl}
                        poster="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg"
                        className="w-full h-48 mb-4"
                      />
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">
                          {new Date(video.createdAt).toLocaleDateString()}
                        </span>
                        <button
                          onClick={() => downloadVideo(video)}
                          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                        >
                          Download
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  )
} 