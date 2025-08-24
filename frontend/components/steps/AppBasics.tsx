import { AppIdea } from '@/app/page'

interface AppBasicsProps {
  appIdea: AppIdea
  updateAppIdea: (updates: Partial<AppIdea>) => void
  onNext: () => void
}

const appTypes = [
  'SaaS',
  'Mobile App',
  'Web App',
  'Desktop App',
  'Game',
  'E-commerce',
  'Social Media',
  'Other'
]

const platforms = ['Web', 'Android', 'iOS', 'Desktop']

export default function AppBasics({ appIdea, updateAppIdea, onNext }: AppBasicsProps) {
  const handlePlatformChange = (platform: string, checked: boolean) => {
    if (checked) {
      updateAppIdea({
        platforms: [...appIdea.platforms, platform]
      })
    } else {
      updateAppIdea({
        platforms: appIdea.platforms.filter(p => p !== platform)
      })
    }
  }

  return (
    <div className="card max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        Let's start with the basics.
      </h1>
      <p className="text-gray-600 mb-8">
        Tell us about your app idea and where you want it to be available.
      </p>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            What's your app name?
          </label>
          <input
            type="text"
            value={appIdea.appName}
            onChange={(e) => updateAppIdea({ appName: e.target.value })}
            className="input-field"
            placeholder="Enter your app name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            What type of app is it?
          </label>
          <select
            value={appIdea.appType}
            onChange={(e) => updateAppIdea({ appType: e.target.value })}
            className="input-field"
            aria-label="Select app type"
          >
            {appTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Which platforms do you want to support?
          </label>
          <div className="grid grid-cols-2 gap-3">
            {platforms.map((platform) => (
              <label key={platform} className="flex items-center">
                <input
                  type="checkbox"
                  checked={appIdea.platforms.includes(platform)}
                  onChange={(e) => handlePlatformChange(platform, e.target.checked)}
                  className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                />
                <span className="ml-2 text-sm text-gray-700">{platform}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <div></div>
        <button
          onClick={onNext}
          className="btn-primary flex items-center"
        >
          Next →
        </button>
      </div>
    </div>
  )
}
