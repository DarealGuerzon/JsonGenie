import { AppIdea } from '@/app/page'

interface FeaturesProps {
  appIdea: AppIdea
  updateAppIdea: (updates: Partial<AppIdea>) => void
  onNext: () => void
  onBack: () => void
}

const featureCategories = {
  'Authentication': ['Email', 'Facebook', 'Google', 'Phone Number'],
  'Payments': ['Stripe', 'Crypto', 'PayPal', 'None'],
  'Notifications': ['Email', 'Push', 'SMS'],
  'Media': ['File uploads', 'Video support', 'Image gallery'],
  'Custom Features': []
}

export default function Features({ appIdea, updateAppIdea, onNext, onBack }: FeaturesProps) {
  const toggleFeatureOption = (featureName: string, option: string) => {
    const existingFeature = appIdea.features.find(f => f.name === featureName)
    
    if (existingFeature) {
      const updatedOptions = existingFeature.options.includes(option)
        ? existingFeature.options.filter(o => o !== option)
        : [...existingFeature.options, option]
      
      const updatedFeatures = appIdea.features.map(f =>
        f.name === featureName ? { ...f, options: updatedOptions } : f
      )
      
      updateAppIdea({ features: updatedFeatures })
    } else {
      updateAppIdea({
        features: [...appIdea.features, { name: featureName, options: [option] }]
      })
    }
  }

  const isOptionSelected = (featureName: string, option: string) => {
    const feature = appIdea.features.find(f => f.name === featureName)
    return feature?.options.includes(option) || false
  }

  return (
    <div className="card max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        What features do you need?
      </h1>
      <p className="text-gray-600 mb-8">
        Select the core features your app will have. Don't worry, you can always add more later!
      </p>

      <div className="space-y-6 max-h-96 overflow-y-auto">
        {Object.entries(featureCategories).map(([category, options]) => (
          <div key={category} className="border border-gray-200 rounded-lg p-4">
            <h3 className="text-lg font-medium text-gray-900 mb-3">{category}</h3>
            <div className="grid grid-cols-2 gap-2">
              {options.map((option) => (
                <label key={option} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={isOptionSelected(category, option)}
                    onChange={() => toggleFeatureOption(category, option)}
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">{option}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={onBack} className="btn-secondary flex items-center">
          ← Back
        </button>
        <button onClick={onNext} className="btn-primary flex items-center">
          Next →
        </button>
      </div>
    </div>
  )
}
