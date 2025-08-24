'use client'

import { useState } from 'react'
import { Copy, Download, RotateCcw } from 'lucide-react'
import { AppIdea } from '@/app/page'

interface ResultsProps {
  appIdea: AppIdea
  onReset: () => void
}

export default function Results({ appIdea, onReset }: ResultsProps) {
  const [activeTab, setActiveTab] = useState<'json' | 'prd'>('json')

  const jsonOutput = JSON.stringify(appIdea, null, 2)

  const generatePRD = () => {
    return `# Product Requirements Document
## ${appIdea.appName}

### Overview
**App Type:** ${appIdea.appType}
**Platforms:** ${appIdea.platforms.join(', ')}
**Monetization:** ${appIdea.monetization.toLowerCase()}

### User Roles & Permissions
${appIdea.userRoles.map(role => `**${role.role}:** ${role.permissions.join(', ')}`).join('\n')}

### Features
${appIdea.features.map(feature => `**${feature.name}:** ${feature.options.join(', ')}`).join('\n')}

### Integrations
${appIdea.integrations.thirdParty.join('\n')}

### Technical Requirements
${appIdea.integrations.technical.join('\n')}

### Next Steps
1. Create detailed wireframes and user flows
2. Set up development environment
3. Begin with core feature implementation
4. Plan integration timeline
5. Establish testing and deployment processes`
  }

  const copyToClipboard = async (text: string, type: 'JSON' | 'PRD') => {
    try {
      await navigator.clipboard.writeText(text)
      alert(`${type} copied to clipboard!`)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const downloadFile = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Your App Idea is Ready
        </h1>
        <p className="text-gray-600">
          Here's everything we gathered about {appIdea.appName}
        </p>
      </div>

      <div className="card">
        <div className="flex space-x-1 mb-6">
          <button
            onClick={() => setActiveTab('json')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'json'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            JSON Output
          </button>
          <button
            onClick={() => setActiveTab('prd')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'prd'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            PRD Preview
          </button>
        </div>

        {activeTab === 'json' ? (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Structured JSON</h2>
              <div className="flex space-x-2">
                <button
                  onClick={() => copyToClipboard(jsonOutput, 'JSON')}
                  className="btn-secondary flex items-center text-sm"
                >
                  <Copy className="w-4 h-4 mr-1" />
                  Copy JSON
                </button>
                <button
                  onClick={() => downloadFile(jsonOutput, `${appIdea.appName.toLowerCase()}-config.json`)}
                  className="btn-secondary flex items-center text-sm"
                >
                  <Download className="w-4 h-4 mr-1" />
                  Download JSON
                </button>
              </div>
            </div>
            <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
              {jsonOutput}
            </pre>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Product Requirements Document</h2>
              <div className="flex space-x-2">
                <button
                  onClick={() => copyToClipboard(generatePRD(), 'PRD')}
                  className="btn-secondary flex items-center text-sm"
                >
                  <Copy className="w-4 h-4 mr-1" />
                  Copy PRD
                </button>
                <button
                  onClick={() => downloadFile(generatePRD(), `${appIdea.appName.toLowerCase()}-prd.md`)}
                  className="btn-secondary flex items-center text-sm"
                >
                  <Download className="w-4 h-4 mr-1" />
                  Download PRD
                </button>
              </div>
            </div>
            <div className="bg-gray-100 p-4 rounded-lg">
              <pre className="whitespace-pre-wrap text-sm">{generatePRD()}</pre>
            </div>
          </div>
        )}
      </div>

      <div className="text-center mt-8">
        <button
          onClick={onReset}
          className="btn-secondary flex items-center mx-auto"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Start Over
        </button>
      </div>
    </div>
  )
}
