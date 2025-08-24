import { AppIdea } from '@/app/page'

interface MonetizationProps {
  appIdea: AppIdea
  updateAppIdea: (updates: Partial<AppIdea>) => void
  onNext: () => void
  onBack: () => void
}

const monetizationOptions = [
  {
    value: 'Free',
    description: 'No cost to users, potentially ad-supported later'
  },
  {
    value: 'Advertising',
    description: 'Free app with display ads, sponsored content'
  },
  {
    value: 'Subscription',
    description: 'Monthly or yearly recurring payments'
  },
  {
    value: 'One-time Purchase',
    description: 'Single upfront payment to download/use'
  },
  {
    value: 'Commission-based',
    description: 'Take a percentage of transactions (marketplace model)'
  },
  {
    value: 'Freemium',
    description: 'Free basic features, paid premium features'
  }
]

export default function Monetization({ appIdea, updateAppIdea, onNext, onBack }: MonetizationProps) {
  const getMonetizationInfo = (strategy: string) => {
    switch (strategy) {
      case 'Freemium':
        return 'Freemium is a popular monetization model for many successful apps.'
      case 'Subscription':
        return 'Subscription models provide predictable recurring revenue.'
      case 'Advertising':
        return 'Advertising can be effective for apps with high user engagement.'
      default:
        return ''
    }
  }

  return (
    <div className="card max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        How will you make money?
      </h1>
      <p className="text-gray-600 mb-8">
        Choose a monetization strategy that fits your app and target audience.
      </p>

      <div className="space-y-3">
        {monetizationOptions.map((option) => (
          <label key={option.value} className="flex items-start p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
            <input
              type="radio"
              name="monetization"
              value={option.value}
              checked={appIdea.monetization === option.value}
              onChange={(e) => updateAppIdea({ monetization: e.target.value })}
              className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500 mt-0.5"
            />
            <div className="ml-3">
              <div className="text-sm font-medium text-gray-900">{option.value}</div>
              <div className="text-sm text-gray-600">{option.description}</div>
            </div>
          </label>
        ))}
      </div>

      {getMonetizationInfo(appIdea.monetization) && (
        <div className="mt-4 p-3 bg-gray-100 rounded-lg">
          <p className="text-sm text-gray-700">{getMonetizationInfo(appIdea.monetization)}</p>
        </div>
      )}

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
