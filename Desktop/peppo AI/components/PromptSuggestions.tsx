import { useState } from 'react'

interface PromptSuggestion {
  category: string
  examples: string[]
  description: string
}

const PROMPT_SUGGESTIONS: PromptSuggestion[] = [
  {
    category: 'Nature & Landscapes',
    description: 'Beautiful outdoor scenes and natural environments',
    examples: [
      'A serene mountain lake at sunrise with mist rolling over the water',
      'A dense forest with golden sunlight filtering through the trees',
      'A cascading waterfall in a tropical rainforest with exotic birds',
      'A peaceful meadow filled with wildflowers swaying in the breeze'
    ]
  },
  {
    category: 'Urban & Cityscapes',
    description: 'Modern city environments and urban architecture',
    examples: [
      'A futuristic city skyline with flying cars and neon lights',
      'A bustling street market with people shopping and vendors calling out',
      'A modern office building with glass facades reflecting the sunset',
      'A subway station with commuters rushing to catch their trains'
    ]
  },
  {
    category: 'Sci-Fi & Fantasy',
    description: 'Imaginative and otherworldly scenes',
    examples: [
      'A spaceship traveling through colorful nebulas with distant planets',
      'A magical forest with glowing mushrooms and floating orbs of light',
      'A robot city with mechanical beings going about their daily tasks',
      'A floating island in the sky with waterfalls cascading into clouds'
    ]
  },
  {
    category: 'People & Activities',
    description: 'Human interactions and daily life moments',
    examples: [
      'A cozy coffee shop with people chatting and enjoying their drinks',
      'A street musician playing guitar while passersby stop to listen',
      'A family having a picnic in the park on a sunny afternoon',
      'A yoga class in a peaceful garden with flowing movements'
    ]
  },
  {
    category: 'Abstract & Artistic',
    description: 'Creative and conceptual visual ideas',
    examples: [
      'Flowing ribbons of light dancing through a dark void',
      'Geometric shapes morphing and transforming in 3D space',
      'Paint mixing and swirling in slow motion with vibrant colors',
      'A kaleidoscope of patterns and colors constantly changing'
    ]
  }
]

interface PromptSuggestionsProps {
  onSelectPrompt: (prompt: string) => void
  className?: string
}

export default function PromptSuggestions({ onSelectPrompt, className = '' }: PromptSuggestionsProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)
  const [showAll, setShowAll] = useState(false)

  const toggleCategory = (category: string) => {
    setExpandedCategory(expandedCategory === category ? null : category)
  }

  const displayedSuggestions = showAll ? PROMPT_SUGGESTIONS : PROMPT_SUGGESTIONS.slice(0, 3)

  return (
    <div className={`bg-white rounded-xl shadow-lg p-6 border border-gray-100 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900">Prompt Inspiration</h3>
        <button
          onClick={() => setShowAll(!showAll)}
          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
        >
          {showAll ? 'Show Less' : 'Show More'}
        </button>
      </div>

      <div className="space-y-4">
        {displayedSuggestions.map((suggestion) => (
          <div key={suggestion.category} className="border border-gray-200 rounded-lg">
            <button
              onClick={() => toggleCategory(suggestion.category)}
              className="w-full p-4 text-left hover:bg-gray-50 transition-colors rounded-lg"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900">{suggestion.category}</h4>
                  <p className="text-sm text-gray-600">{suggestion.description}</p>
                </div>
                <svg
                  className={`w-5 h-5 text-gray-400 transition-transform ${
                    expandedCategory === suggestion.category ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>

            {expandedCategory === suggestion.category && (
              <div className="px-4 pb-4 space-y-3">
                {suggestion.examples.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => onSelectPrompt(example)}
                    className="block w-full text-left p-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 rounded-md transition-colors border border-gray-100"
                  >
                    "{example}"
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-2">💡 Pro Tips for Better Prompts</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Be specific about lighting, mood, and atmosphere</li>
          <li>• Include camera movements like "panning", "zooming", or "dolly shot"</li>
          <li>• Specify art styles like "cinematic", "artistic", or "photorealistic"</li>
          <li>• Add details about time of day, weather, and season</li>
          <li>• Mention quality terms like "8K", "4K", or "high resolution"</li>
        </ul>
      </div>
    </div>
  )
} 