# JSONGenie - Component Implementation Guide

## Overview
This guide provides detailed explanations of each component's implementation, logic, and design decisions in the JSONGenie application.

## Main Page Component (`page.tsx`)

### State Management
```typescript
const [currentStep, setCurrentStep] = useState(1)
const [appIdea, setAppIdea] = useState<AppIdea>(initialAppIdea)
```

**Purpose**: 
- `currentStep`: Tracks form progression (1-6)
- `appIdea`: Single source of truth for all form data

### Update Function
```typescript
const updateAppIdea = (updates: Partial<AppIdea>) => {
  setAppIdea(prev => ({ ...prev, ...updates }))
}
```

**Logic**:
- `Partial<AppIdea>`: Allows updating subset of fields
- `...prev`: Preserves existing data
- `...updates`: Overwrites with new data
- **Immutable**: Creates new object, never modifies existing

### Component Rendering
```typescript
const renderStep = () => {
  switch (currentStep) {
    case 1: return <AppBasics appIdea={appIdea} updateAppIdea={updateAppIdea} onNext={nextStep} />
    case 2: return <UserRoles appIdea={appIdea} updateAppIdea={updateAppIdea} onNext={nextStep} onBack={prevStep} />
    // ... other cases
  }
}
```

**Pattern**: Switch statement for efficient conditional rendering

## Progress Bar Component (`ProgressBar.tsx`)

### Visual Logic
```typescript
{step.id < currentStep ? <Check className="w-4 h-4" /> : step.id}
```

**Logic**: Shows checkmark for completed steps, number for current/future

### Styling States
- **Completed**: Blue background, white text, checkmark
- **Current**: Blue background, white text, number  
- **Future**: Gray background, gray text, number

## AppBasics Component (`AppBasics.tsx`)

### Platform Selection
```typescript
const handlePlatformChange = (platform: string, checked: boolean) => {
  if (checked) {
    updateAppIdea({ platforms: [...appIdea.platforms, platform] })
  } else {
    updateAppIdea({ platforms: appIdea.platforms.filter(p => p !== platform) })
  }
}
```

**Logic**: Array manipulation with immutable updates

### Form Fields
- **App Name**: Text input with direct state update
- **App Type**: Select dropdown with predefined options
- **Platforms**: Checkbox grid with array management

## UserRoles Component (`UserRoles.tsx`)

### Dynamic Role Management
```typescript
const addRole = () => {
  const newRole = {
    role: `User Role ${appIdea.userRoles.length + 1}`,
    permissions: ['Create']
  }
  updateAppIdea({ userRoles: [...appIdea.userRoles, newRole] })
}
```

**Logic**: Auto-generates role names and provides default permissions

### Permission Toggle
```typescript
const togglePermission = (roleIndex: number, permission: string) => {
  const role = appIdea.userRoles[roleIndex]
  const permissions = role.permissions.includes(permission)
    ? role.permissions.filter(p => p !== permission)
    : [...role.permissions, permission]
  
  updateRole(roleIndex, 'permissions', permissions)
}
```

**Logic**: Ternary operator for add/remove conditional logic

### Generic Update Function
```typescript
const updateRole = (index: number, field: 'role' | 'permissions', value: string | string[]) => {
  const updatedRoles = [...appIdea.userRoles]
  updatedRoles[index] = { ...updatedRoles[index], [field]: value }
  updateAppIdea({ userRoles: updatedRoles })
}
```

**Logic**: Handles both role name and permissions updates

## Features Component (`Features.tsx`)

### Feature Categories
```typescript
const featureCategories = {
  'Authentication': ['Email', 'Facebook', 'Google', 'Phone Number'],
  'Payments': ['Stripe', 'Crypto', 'PayPal', 'None'],
  'Notifications': ['Email', 'Push', 'SMS'],
  'Media': ['File uploads', 'Video support', 'Image gallery'],
  'Custom Features': []
}
```

**Structure**: Object with category names as keys and option arrays as values

### Complex Toggle Logic
```typescript
const toggleFeatureOption = (featureName: string, option: string) => {
  const existingFeature = appIdea.features.find(f => f.name === featureName)
  
  if (existingFeature) {
    // Update existing feature
    const updatedOptions = existingFeature.options.includes(option)
      ? existingFeature.options.filter(o => o !== option)
      : [...existingFeature.options, option]
    
    const updatedFeatures = appIdea.features.map(f =>
      f.name === featureName ? { ...f, options: updatedOptions } : f
    )
    
    updateAppIdea({ features: updatedFeatures })
  } else {
    // Create new feature
    updateAppIdea({
      features: [...appIdea.features, { name: featureName, options: [option] }]
    })
  }
}
```

**Logic**: Handles both creating new features and updating existing ones

### Selection State Check
```typescript
const isOptionSelected = (featureName: string, option: string) => {
  const feature = appIdea.features.find(f => f.name === featureName)
  return feature?.options.includes(option) || false
}
```

**Logic**: Optional chaining with fallback value

## Integrations Component (`Integrations.tsx`)

### Custom Integration Management
```typescript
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
```

**Logic**: Input validation, nested state update, and field clearing

### Integration Types
- **Third-party Services**: Predefined service options
- **Technical Requirements**: Capability checkboxes
- **Custom Integrations**: User-defined additions

## Monetization Component (`Monetization.tsx`)

### Option Structure
```typescript
const monetizationOptions = [
  {
    value: 'Free',
    description: 'No cost to users, potentially ad-supported later'
  },
  // ... other options
]
```

**Structure**: Value for internal use, description for user understanding

### Information Display
```typescript
const getMonetizationInfo = (strategy: string) => {
  switch (strategy) {
    case 'Freemium': return 'Freemium is a popular monetization model...'
    case 'Subscription': return 'Subscription models provide...'
    default: return ''
  }
}
```

**Logic**: Provides additional context for selected strategies

## Results Component (`Results.tsx`)

### Tab Management
```typescript
const [activeTab, setActiveTab] = useState<'json' | 'prd'>('json')
```

**Logic**: Local state for tab switching with type safety

### JSON Generation
```typescript
const jsonOutput = JSON.stringify(appIdea, null, 2)
```

**Logic**: Pretty-printed JSON with 2-space indentation

### PRD Generation
```typescript
const generatePRD = () => {
  return `# Product Requirements Document
## ${appIdea.appName}
### Overview
**App Type:** ${appIdea.appType}
// ... rest of template
`
}
```

**Logic**: Template literals with dynamic content insertion

### File Operations
```typescript
const copyToClipboard = async (text: string, type: 'JSON' | 'PRD') => {
  try {
    await navigator.clipboard.writeText(text)
    alert(`${type} copied to clipboard!`)
  } catch (err) {
    console.error('Failed to copy:', err)
  }
}
```

**Logic**: Modern clipboard API with error handling

```typescript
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
```

**Logic**: Programmatic file download with memory cleanup

## Key Design Patterns

### 1. Immutable State Updates
- Always create new objects/arrays
- Never modify existing state directly
- Use spread operator for merging

### 2. Component Communication
- Props down: Data flows from parent to child
- Events up: Actions flow from child to parent
- Consistent prop interface across components

### 3. Type Safety
- TypeScript interfaces for all data structures
- Union types for constrained values
- Generic functions for reusable logic

### 4. Error Handling
- Try-catch blocks for async operations
- Graceful fallbacks for edge cases
- User-friendly error messages

### 5. Accessibility
- Proper ARIA labels
- Semantic HTML structure
- Keyboard navigation support

## State Flow Architecture

```
User Input → Component State → Parent State → API Call → Database
    ↓
Database Response → API Response → Frontend State → UI Update
```

### State Update Pattern
1. User interaction triggers event
2. Event handler calls update function
3. Update function creates new state
4. React re-renders with new state
5. UI reflects changes immediately

## Performance Considerations

### React Optimization
- Use `React.memo` for expensive components
- Use `useMemo` for expensive calculations
- Avoid unnecessary re-renders

### State Management
- Keep state as close to where it's used as possible
- Lift state up only when necessary
- Use immutable updates for predictable behavior

### Bundle Optimization
- Code splitting for large components
- Tree shaking for unused code
- Optimized imports for better performance

## Security Implementation

### Input Validation
- Client-side validation for immediate feedback
- Server-side validation for data integrity
- Sanitization for XSS prevention

### Data Handling
- Secure transmission over HTTPS
- Proper error handling without information leakage
- Input sanitization and validation

## Conclusion

This component guide demonstrates modern React patterns and best practices. Each component follows consistent design principles while serving specific functionality. The modular architecture ensures maintainability, reusability, and clear separation of concerns.

### Key Takeaways

1. **Consistent Patterns**: All components follow similar structure and patterns
2. **Type Safety**: TypeScript ensures code reliability
3. **Performance**: Optimized for both development and production
4. **Accessibility**: Inclusive design for all users
5. **Maintainability**: Clean, well-documented code structure

The application serves as an excellent example of modern React development with TypeScript, demonstrating best practices for state management, component composition, and user experience design.
