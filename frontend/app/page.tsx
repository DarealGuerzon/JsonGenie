'use client'

import { useState } from 'react'
import AppBasics from '@/components/steps/AppBasics'
import UserRoles from '@/components/steps/UserRoles'
import Features from '@/components/steps/Features'
import Integrations from '@/components/steps/Integrations'
import Monetization from '@/components/steps/Monetization'
import Results from '@/components/steps/Results'
import ProgressBar from '@/components/ProgressBar'

export interface AppIdea {
  appName: string
  appType: string
  platforms: string[]
  userRoles: Array<{
    role: string
    permissions: string[]
  }>
  features: Array<{
    name: string
    options: string[]
  }>
  integrations: {
    thirdParty: string[]
    technical: string[]
    custom: string[]
  }
  monetization: string
}

const initialAppIdea: AppIdea = {
  appName: 'JsonGenie',
  appType: 'SaaS',
  platforms: ['Web'],
  userRoles: [
    {
      role: 'Admin',
      permissions: ['Create', 'Update', 'Read', 'Delete']
    },
    {
      role: 'Customer',
      permissions: ['Create']
    }
  ],
  features: [
    {
      name: 'Authentication',
      options: ['Google']
    },
    {
      name: 'Payments',
      options: ['PayPal']
    },
    {
      name: 'Notifications',
      options: ['Email']
    }
  ],
  integrations: {
    thirdParty: ['Firebase'],
    technical: ['Real-time updates', 'Analytics'],
    custom: []
  },
  monetization: 'Freemium'
}

export default function Home() {
  const [currentStep, setCurrentStep] = useState(1)
  const [appIdea, setAppIdea] = useState<AppIdea>(initialAppIdea)

  const steps = [
    { id: 1, name: 'App Basics' },
    { id: 2, name: 'User Roles' },
    { id: 3, name: 'Features' },
    { id: 4, name: 'Integrations' },
    { id: 5, name: 'Monetization' }
  ]

  const updateAppIdea = (updates: Partial<AppIdea>) => {
    setAppIdea(prev => ({ ...prev, ...updates }))
  }

  const nextStep = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const resetForm = () => {
    setAppIdea(initialAppIdea)
    setCurrentStep(1)
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <AppBasics
            appIdea={appIdea}
            updateAppIdea={updateAppIdea}
            onNext={nextStep}
          />
        )
      case 2:
        return (
          <UserRoles
            appIdea={appIdea}
            updateAppIdea={updateAppIdea}
            onNext={nextStep}
            onBack={prevStep}
          />
        )
      case 3:
        return (
          <Features
            appIdea={appIdea}
            updateAppIdea={updateAppIdea}
            onNext={nextStep}
            onBack={prevStep}
          />
        )
      case 4:
        return (
          <Integrations
            appIdea={appIdea}
            updateAppIdea={updateAppIdea}
            onNext={nextStep}
            onBack={prevStep}
          />
        )
      case 5:
        return (
          <Monetization
            appIdea={appIdea}
            updateAppIdea={updateAppIdea}
            onNext={() => setCurrentStep(6)}
            onBack={prevStep}
          />
        )
      case 6:
        return <Results appIdea={appIdea} onReset={resetForm} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {currentStep <= 5 && (
          <ProgressBar steps={steps} currentStep={currentStep} />
        )}
        <div className="mt-8">
          {renderStep()}
        </div>
      </div>
    </div>
  )
}
