import { Plus } from 'lucide-react'
import { useState } from 'react'
import { AppIdea } from '@/app/page'

interface IntegrationsProps {
  appIdea: AppIdea
  updateAppIdea: (updates: Partial<AppIdea>) => void
  onNext: () => void
  onBack: () => void
}

const thirdPartyServices = [
  'Stripe', 'Twilio', 'Firebase', 'SendGrid', 'Zoom',
  'Google Maps', 'OpenAI', 'AWS', 'Shopify', 'Slack'
]

const technicalRequirements = [
  'Real-time updates', 'Analytics', 'Multi-language support', 'Admin dashboard',
  'Scalable backend', 'Offline support', 'API documentation', 'Data export/import'
]

export default function Integrations({ appIdea, updateAppIdea, onNext, onBack }: IntegrationsProps) {
  const [customIntegration, setCustomIntegration] = useState('')

  const toggleThirdParty = (service: string) => {
    const updated = appIdea.integrations.thirdParty.includes(service)
      ? appIdea.integrations.thirdParty.filter(s => s !== service)
      : [...appIdea.integrations.thirdParty, service]
    
    updateAppIdea({
      integrations: { ...appIdea.integrations, thirdParty: updated }
    })
  }

  const toggleTechnical = (requirement: string) => {
    const updated = appIdea.integrations.technical.includes(requirement)
      ? appIdea.integrations.technical.filter(r => r !== requirement)
      : [...appIdea.integrations.technical, requirement]
    
    updateAppIdea({
      integrations: { ...appIdea.integrations, technical: updated }
    })
  }

  const addCustomIntegration = () => {
    if (customIntegration.trim()) {
      updateAppIdea({
        integrations: {
          ...appIdea.integrations,
          custom: [...appIdea.integrations.custom, customIntegration.trim()]
        }
      })
      setCustomIntegration('')
    }
  }

  const removeCustomIntegration = (integration: string) => {
    updateAppIdea({
      integrations: {
        ...appIdea.integrations,
        custom: appIdea.integrations.custom.filter(c => c !== integration)
      }
    })
  }

  return (
    <div className="card max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        Integrations & Technical Requirements
      </h1>
      <p className="text-gray-600 mb-8">
        What third-party services and technical capabilities will your app need?
      </p>

      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-3">Third-party Integrations</h3>
          <div className="grid grid-cols-2 gap-2">
            {thirdPartyServices.map((service) => (
              <label key={service} className="flex items-center">
                <input
                  type="checkbox"
                  checked={appIdea.integrations.thirdParty.includes(service)}
                  onChange={() => toggleThirdParty(service)}
                  className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                />
                <span className="ml-2 text-sm text-gray-700">{service}</span>
              </label>
            ))}
          </div>
          
          <div className="mt-4 flex gap-2">
            <input
              type="text"
              value={customIntegration}
              onChange={(e) => setCustomIntegration(e.target.value)}
              placeholder="Add custom integration..."
              className="input-field flex-1"
              onKeyPress={(e) => e.key === 'Enter' && addCustomIntegration()}
            />
            <button
              onClick={addCustomIntegration}
              className="bg-gray-600 text-white p-2 rounded-lg hover:bg-gray-700"
              aria-label="Add custom integration"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          
          {appIdea.integrations.custom.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {appIdea.integrations.custom.map((integration, index) => (
                <span
                  key={index}
                  className="bg-primary-100 text-primary-800 px-2 py-1 rounded text-sm flex items-center gap-1"
                >
                  {integration}
                  <button
                    onClick={() => removeCustomIntegration(integration)}
                    className="text-primary-600 hover:text-primary-800"
                    aria-label={`Remove ${integration}`}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-3">Technical Requirements</h3>
          <div className="grid grid-cols-2 gap-2">
            {technicalRequirements.map((requirement) => (
              <label key={requirement} className="flex items-center">
                <input
                  type="checkbox"
                  checked={appIdea.integrations.technical.includes(requirement)}
                  onChange={() => toggleTechnical(requirement)}
                  className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                />
                <span className="ml-2 text-sm text-gray-700">{requirement}</span>
              </label>
            ))}
          </div>
        </div>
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
