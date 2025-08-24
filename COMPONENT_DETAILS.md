# JSONGenie - Component Details Documentation

## Table of Contents
1. [Main Page Component](#main-page-component)
2. [Progress Bar Component](#progress-bar-component)
3. [AppBasics Component](#appbasics-component)
4. [UserRoles Component](#userroles-component)
5. [Features Component](#features-component)
6. [Integrations Component](#integrations-component)
7. [Monetization Component](#monetization-component)
8. [Results Component](#results-component)

---

## Main Page Component

### File: `frontend/app/page.tsx`

#### Component Overview
The main page component serves as the orchestrator for the entire multi-step form application. It manages the global state and coordinates between different step components.

#### State Management
```typescript
const [currentStep, setCurrentStep] = useState(1)
const [appIdea, setAppIdea] = useState<AppIdea>(initialAppIdea)
```

**State Variables Explanation**:
- `currentStep`: Integer (1-6) tracking which step the user is currently on
- `appIdea`: Complete form data object containing all user inputs

#### Data Interface
```typescript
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
```

#### Initial State
```typescript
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
```

#### Core Functions

##### Update Function
```typescript
const updateAppIdea = (updates: Partial<AppIdea>) => {
  setAppIdea(prev => ({ ...prev, ...updates }))
}
```

**Function Analysis**:
- **Parameter**: `Partial<AppIdea>` - Allows updating any subset of fields
- **Logic**: Uses spread operator to merge existing and new data
- **Immutable**: Creates new object, never modifies existing state
- **Type Safety**: TypeScript ensures only valid fields can be updated

##### Navigation Functions
```typescript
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
```

**Navigation Logic**:
- **Boundary Checks**: Prevents going beyond valid step range
- **Step 6**: Results page (no progress bar needed)
- **Validation**: Ensures step progression is logical

##### Reset Function
```typescript
const resetForm = () => {
  setAppIdea(initialAppIdea)
  setCurrentStep(1)
}
```

**Reset Logic**:
- **Complete Reset**: Returns to initial state
- **Step Reset**: Returns to first step
- **Data Preservation**: No data is lost until reset is called

#### Component Rendering Logic
```typescript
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
    // ... other cases
  }
}
```

**Rendering Pattern**:
- **Switch Statement**: Efficient for multiple conditions
- **Consistent Props**: Each component receives same interface
- **Navigation Props**: Back/Next functions passed appropriately
- **Conditional Rendering**: Only current step is rendered

#### JSX Structure
```typescript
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
```

**Layout Structure**:
- **Full Height**: `min-h-screen` ensures full viewport height
- **Centered Content**: `max-w-4xl mx-auto` centers and limits width
- **Conditional Progress**: Only shows for steps 1-5
- **Responsive**: `px-4` adds padding on smaller screens

---

## Progress Bar Component

### File: `frontend/components/ProgressBar.tsx`

#### Component Overview
The ProgressBar component provides visual feedback about the user's progress through the multi-step form. It shows completed steps with checkmarks and current/future steps with numbers.

#### Props Interface
```typescript
interface Step {
  id: number
  name: string
}

interface ProgressBarProps {
  steps: Step[]
  currentStep: number
}
```

#### Visual Logic
```typescript
{step.id < currentStep ? (
  <Check className="w-4 h-4" />
) : (
  step.id
)}
```

**Logic Breakdown**:
- **Completed Steps**: `step.id < currentStep` shows checkmark
- **Current Step**: `step.id === currentStep` shows number
- **Future Steps**: `step.id > currentStep` shows number
- **Icon Usage**: Lucide React Check icon for completed steps

#### Styling Logic
```typescript
className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
  step.id < currentStep
    ? 'bg-primary-600 text-white'
    : step.id === currentStep
    ? 'bg-primary-600 text-white'
    : 'bg-gray-200 text-gray-600'
}`}
```

**Style States**:
- **Completed**: Blue background (`bg-primary-600`), white text
- **Current**: Blue background, white text (same as completed)
- **Future**: Gray background (`bg-gray-200`), gray text

#### Step Labels
```typescript
<span
  className={`text-xs mt-1 ${
    step.id <= currentStep
      ? 'text-primary-600 font-medium'
      : 'text-gray-500'
  }`}
>
  {step.name}
</span>
```

**Label Logic**:
- **Active Labels**: Current and completed steps get blue color
- **Inactive Labels**: Future steps get gray color
- **Font Weight**: Active labels are bold (`font-medium`)

#### Connection Lines
```typescript
{index < steps.length - 1 && (
  <div
    className={`w-12 h-0.5 mx-2 ${
      step.id < currentStep ? 'bg-primary-600' : 'bg-gray-200'
    }`}
  />
)}
```

**Line Logic**:
- **Conditional Rendering**: Only shows between steps (not after last)
- **Active Lines**: Blue for completed sections
- **Inactive Lines**: Gray for future sections
- **Dimensions**: Fixed width and height for consistency

---

## AppBasics Component

### File: `frontend/components/steps/AppBasics.tsx`

#### Component Overview
The AppBasics component handles the first step of the form, collecting basic information about the app including name, type, and target platforms.

#### Props Interface
```typescript
interface AppBasicsProps {
  appIdea: AppIdea
  updateAppIdea: (updates: Partial<AppIdea>) => void
  onNext: () => void
}
```

#### Data Constants
```typescript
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
```

**Constants Purpose**:
- **App Types**: Predefined list of application categories
- **Platforms**: Supported platform options
- **Maintainability**: Easy to add/remove options

#### Platform Selection Logic
```typescript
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
```

**Logic Breakdown**:
- **Add Platform**: Spread operator adds to existing array
- **Remove Platform**: Filter method removes from array
- **Immutable Updates**: Creates new arrays, never modifies existing
- **Conditional Logic**: Handles both add and remove cases

#### Form Fields

##### App Name Input
```typescript
<input
  type="text"
  value={appIdea.appName}
  onChange={(e) => updateAppIdea({ appName: e.target.value })}
  className="input-field"
  placeholder="Enter your app name"
/>
```

**Field Analysis**:
- **Controlled Component**: Value comes from state
- **Real-time Updates**: Changes reflect immediately
- **Direct Update**: Simple string field update
- **Placeholder**: User guidance text

##### App Type Select
```typescript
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
```

**Select Analysis**:
- **Dynamic Options**: Generated from appTypes array
- **Accessibility**: aria-label for screen readers
- **Key Prop**: React optimization for list rendering
- **Value Binding**: Controlled by appIdea.appType

##### Platform Checkboxes
```typescript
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
```

**Checkbox Analysis**:
- **Grid Layout**: 2-column responsive grid
- **Checked State**: Determined by array inclusion
- **Event Handling**: Passes platform and checked state
- **Styling**: Custom checkbox styling with focus states

#### Navigation
```typescript
<div className="flex justify-between mt-8">
  <div></div>
  <button
    onClick={onNext}
    className="btn-primary flex items-center"
  >
    Next →
  </button>
</div>
```

**Navigation Analysis**:
- **No Back Button**: First step doesn't need back navigation
- **Next Button**: Primary action to proceed
- **Flex Layout**: Justifies content to opposite ends
- **Icon**: Arrow indicates forward progression

---

## UserRoles Component

### File: `frontend/components/steps/UserRoles.tsx`

#### Component Overview
The UserRoles component manages the creation and configuration of user roles with their associated permissions. It supports dynamic addition and removal of roles.

#### Props Interface
```typescript
interface UserRolesProps {
  appIdea: AppIdea
  updateAppIdea: (updates: Partial<AppIdea>) => void
  onNext: () => void
  onBack: () => void
}
```

#### Data Constants
```typescript
const permissions = ['Create', 'Read', 'Update', 'Delete']
```

**Permissions Logic**:
- **CRUD Operations**: Standard database operations
- **Fixed List**: Predefined permission types
- **Consistency**: Ensures uniform permission structure

#### Core Functions

##### Add Role Function
```typescript
const addRole = () => {
  const newRole = {
    role: `User Role ${appIdea.userRoles.length + 1}`,
    permissions: ['Create']
  }
  updateAppIdea({
    userRoles: [...appIdea.userRoles, newRole]
  })
}
```

**Add Logic**:
- **Dynamic Naming**: Auto-generates role names based on count
- **Default Permissions**: New roles start with 'Create' permission
- **Array Expansion**: Adds to existing roles array
- **Immutable Update**: Creates new array

##### Remove Role Function
```typescript
const removeRole = (index: number) => {
  updateAppIdea({
    userRoles: appIdea.userRoles.filter((_, i) => i !== index)
  })
}
```

**Remove Logic**:
- **Index-based Removal**: Uses array index for identification
- **Filter Method**: Creates new array without target element
- **Underscore Parameter**: Ignores element value, uses index only
- **Safe Operation**: No mutation of original array

##### Update Role Function
```typescript
const updateRole = (index: number, field: 'role' | 'permissions', value: string | string[]) => {
  const updatedRoles = [...appIdea.userRoles]
  updatedRoles[index] = {
    ...updatedRoles[index],
    [field]: value
  }
  updateAppIdea({ userRoles: updatedRoles })
}
```

**Update Logic**:
- **Generic Function**: Works for both role name and permissions
- **Type Safety**: Union type ensures valid field names
- **Computed Property**: Dynamic property assignment with `[field]`
- **Deep Copy**: Creates new array and new object
- **Partial Update**: Only updates specified field

##### Toggle Permission Function
```typescript
const togglePermission = (roleIndex: number, permission: string) => {
  const role = appIdea.userRoles[roleIndex]
  const permissions = role.permissions.includes(permission)
    ? role.permissions.filter(p => p !== permission)
    : [...role.permissions, permission]
  
  updateRole(roleIndex, 'permissions', permissions)
}
```

**Toggle Logic**:
- **Ternary Operator**: Checks if permission exists
- **Conditional Logic**: Removes if exists, adds if doesn't
- **Array Methods**: Uses filter and spread for manipulation
- **Function Composition**: Calls updateRole for consistency

#### Role Rendering
```typescript
{appIdea.userRoles.map((role, index) => (
  <div key={index} className="border border-gray-200 rounded-lg p-4">
    <div className="flex items-center justify-between mb-4">
      <label className="block text-sm font-medium text-gray-700">
        User Role {index + 1}
      </label>
      <button
        onClick={() => removeRole(index)}
        className="text-red-500 hover:text-red-700"
        aria-label="Delete role"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
    
    <input
      type="text"
      value={role.role}
      onChange={(e) => updateRole(index, 'role', e.target.value)}
      className="input-field mb-4"
      placeholder="Enter role name"
    />

    <div>
      <p className="text-sm font-medium text-gray-700 mb-2">
        What can this user do?
      </p>
      <div className="grid grid-cols-2 gap-2">
        {permissions.map((permission) => (
          <label key={permission} className="flex items-center">
            <input
              type="checkbox"
              checked={role.permissions.includes(permission)}
              onChange={() => togglePermission(index, permission)}
              className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <span className="ml-2 text-sm text-gray-700">{permission}</span>
          </label>
        ))}
      </div>
    </div>
  </div>
))}
```

**Rendering Analysis**:
- **Dynamic Rendering**: Maps over userRoles array
- **Key Prop**: Uses index for React optimization
- **Card Layout**: Each role in bordered container
- **Header Section**: Role label and delete button
- **Input Field**: Editable role name
- **Permission Grid**: 2-column checkbox layout
- **Delete Button**: Red styling with trash icon

#### Add Role Button
```typescript
<button
  onClick={addRole}
  className="w-full flex items-center justify-center py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-primary-500 hover:text-primary-600 transition-colors"
>
  <Plus className="w-4 h-4 mr-2" />
  Add Another Role
</button>
```

**Button Analysis**:
- **Full Width**: Spans entire container width
- **Dashed Border**: Visual indicator for add action
- **Hover Effects**: Color transitions on interaction
- **Icon**: Plus icon indicates addition
- **Accessibility**: Clear action description

#### Navigation
```typescript
<div className="flex justify-between mt-8">
  <button onClick={onBack} className="btn-secondary flex items-center">
    ← Back
  </button>
  <button onClick={onNext} className="btn-primary flex items-center">
    Next →
  </button>
</div>
```

**Navigation Analysis**:
- **Both Directions**: Back and Next buttons
- **Consistent Styling**: Uses predefined button classes
- **Arrow Icons**: Visual direction indicators
- **Flex Layout**: Justifies buttons to opposite ends

---

## Features Component

### File: `frontend/components/steps/Features.tsx`

#### Component Overview
The Features component manages the selection of app features across different categories. It supports complex nested state management for features with multiple options.

#### Props Interface
```typescript
interface FeaturesProps {
  appIdea: AppIdea
  updateAppIdea: (updates: Partial<AppIdea>) => void
  onNext: () => void
  onBack: () => void
}
```

#### Data Constants
```typescript
const featureCategories = {
  'Authentication': ['Email', 'Facebook', 'Google', 'Phone Number'],
  'Payments': ['Stripe', 'Crypto', 'PayPal', 'None'],
  'Notifications': ['Email', 'Push', 'SMS'],
  'Media': ['File uploads', 'Video support', 'Image gallery'],
  'Custom Features': []
}
```

**Categories Structure**:
- **Object Format**: Category name as key, options as array
- **Flexible Options**: Each category has different option sets
- **Empty Categories**: Custom Features starts empty
- **Maintainable**: Easy to add new categories or options

#### Core Functions

##### Toggle Feature Option
```typescript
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
```

**Complex Logic Breakdown**:
- **Find Existing**: Locates feature by name using find method
- **Conditional Creation**: Creates new feature if doesn't exist
- **Option Toggle**: Adds/removes option from existing feature
- **Array Mapping**: Updates specific feature while preserving others
- **Nested State**: Handles complex object structure

##### Selection State Check
```typescript
const isOptionSelected = (featureName: string, option: string) => {
  const feature = appIdea.features.find(f => f.name === featureName)
  return feature?.options.includes(option) || false
}
```

**Check Logic**:
- **Optional Chaining**: Safely accesses nested properties
- **Fallback Value**: Returns false if feature doesn't exist
- **Reusable Function**: Used for checkbox checked state
- **Type Safety**: Handles undefined feature gracefully

#### Feature Rendering
```typescript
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
```

**Rendering Analysis**:
- **Scrollable Container**: `max-h-96 overflow-y-auto` for long lists
- **Object.entries**: Iterates over category object
- **Category Cards**: Each category in bordered container
- **Grid Layout**: 2-column checkbox arrangement
- **Dynamic Options**: Renders options for each category
- **Consistent Styling**: Uniform checkbox and label styling

#### Layout Structure
```typescript
return (
  <div className="card max-w-2xl mx-auto">
    <h1 className="text-3xl font-bold text-gray-900 mb-2">
      What features do you need?
    </h1>
    <p className="text-gray-600 mb-8">
      Select the core features your app will have. Don't worry, you can always add more later!
    </p>

    {/* Feature categories rendering */}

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
```

**Layout Analysis**:
- **Card Container**: Consistent styling with other steps
- **Centered Layout**: `max-w-2xl mx-auto` centers content
- **Clear Hierarchy**: Title, subtitle, content, navigation
- **Responsive Design**: Adapts to different screen sizes

---

## Integrations Component

### File: `frontend/components/steps/Integrations.tsx`

#### Component Overview
The Integrations component manages third-party service integrations and technical requirements. It supports both predefined options and custom integrations.

#### Props Interface
```typescript
interface IntegrationsProps {
  appIdea: AppIdea
  updateAppIdea: (updates: Partial<AppIdea>) => void
  onNext: () => void
  onBack: () => void
}
```

#### Data Constants
```typescript
const thirdPartyServices = [
  'Stripe', 'Twilio', 'Firebase', 'SendGrid', 'Zoom',
  'Google Maps', 'OpenAI', 'AWS', 'Shopify', 'Slack'
]

const technicalRequirements = [
  'Real-time updates', 'Analytics', 'Multi-language support', 'Admin dashboard',
  'Scalable backend', 'Offline support', 'API documentation', 'Data export/import'
]
```

**Constants Purpose**:
- **Third-party Services**: Popular integration options
- **Technical Requirements**: Common technical capabilities
- **Maintainable Lists**: Easy to add/remove options

#### State Management
```typescript
const [customIntegration, setCustomIntegration] = useState('')
```

**Local State**:
- **Input Management**: Tracks custom integration input
- **Temporary Storage**: Holds value until added
- **Form Control**: Manages input field state

#### Core Functions

##### Toggle Third-party Services
```typescript
const toggleThirdParty = (service: string) => {
  const updated = appIdea.integrations.thirdParty.includes(service)
    ? appIdea.integrations.thirdParty.filter(s => s !== service)
    : [...appIdea.integrations.thirdParty, service]
  
  updateAppIdea({
    integrations: { ...appIdea.integrations, thirdParty: updated }
  })
}
```

**Toggle Logic**:
- **Array Inclusion Check**: Determines if service is selected
- **Conditional Update**: Removes if exists, adds if doesn't
- **Nested State Update**: Updates specific integration type
- **Immutable Pattern**: Creates new arrays and objects

##### Toggle Technical Requirements
```typescript
const toggleTechnical = (requirement: string) => {
  const updated = appIdea.integrations.technical.includes(requirement)
    ? appIdea.integrations.technical.filter(r => r !== requirement)
    : [...appIdea.integrations.technical, requirement]
  
  updateAppIdea({
    integrations: { ...appIdea.integrations, technical: updated }
  })
}
```

**Technical Logic**:
- **Same Pattern**: Identical logic to third-party toggle
- **Consistent API**: Same function structure
- **Type Safety**: Handles string arrays
- **State Preservation**: Maintains other integration types

##### Add Custom Integration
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

**Add Logic**:
- **Input Validation**: Checks for non-empty trimmed value
- **Nested Update**: Updates custom integrations array
- **State Clearing**: Resets input field after adding
- **Immutable Update**: Creates new integrations object

##### Remove Custom Integration
```typescript
const removeCustomIntegration = (integration: string) => {
  updateAppIdea({
    integrations: {
      ...appIdea.integrations,
      custom: appIdea.integrations.custom.filter(c => c !== integration)
    }
  })
}
```

**Remove Logic**:
- **Filter Method**: Removes specific integration
- **Array Update**: Creates new custom integrations array
- **State Preservation**: Maintains other integration types
- **Immutable Pattern**: No direct array modification

#### Integration Sections

##### Third-party Services Section
```typescript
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
</div>
```

**Section Analysis**:
- **Grid Layout**: 2-column checkbox arrangement
- **Dynamic Rendering**: Maps over services array
- **Checked State**: Determined by array inclusion
- **Consistent Styling**: Uniform checkbox appearance

##### Custom Integration Input
```typescript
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
```

**Input Analysis**:
- **Flex Layout**: Input and button side by side
- **Enter Key Support**: Adds integration on Enter press
- **Button Styling**: Gray button with hover effect
- **Accessibility**: Proper aria-label for screen readers

##### Custom Integration Tags
```typescript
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
```

**Tags Analysis**:
- **Conditional Rendering**: Only shows if custom integrations exist
- **Flex Wrap**: Tags wrap to new lines as needed
- **Tag Styling**: Colored background with rounded corners
- **Remove Button**: × symbol for deletion
- **Accessibility**: Descriptive aria-labels

##### Technical Requirements Section
```typescript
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
```

**Technical Analysis**:
- **Same Pattern**: Identical to third-party services
- **Consistent UI**: Same checkbox and layout structure
- **State Management**: Uses technical integrations array
- **User Experience**: Familiar interaction pattern

---

## Monetization Component

### File: `frontend/components/steps/Monetization.tsx`

#### Component Overview
The Monetization component allows users to select their app's revenue strategy from predefined options, with additional information displayed for selected strategies.

#### Props Interface
```typescript
interface MonetizationProps {
  appIdea: AppIdea
  updateAppIdea: (updates: Partial<AppIdea>) => void
  onNext: () => void
  onBack: () => void
}
```

#### Data Constants
```typescript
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
```

**Options Structure**:
- **Value**: Internal identifier for the strategy
- **Description**: User-friendly explanation
- **Comprehensive**: Covers major monetization models
- **Educational**: Helps users understand each option

#### Helper Function
```typescript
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
```

**Info Logic**:
- **Switch Statement**: Efficient for multiple conditions
- **Conditional Info**: Only shows info for specific strategies
- **Educational Content**: Provides additional context
- **Default Case**: Returns empty string for no info

#### Option Rendering
```typescript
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
```

**Rendering Analysis**:
- **Radio Buttons**: Single selection (mutually exclusive)
- **Card Layout**: Each option in bordered container
- **Hover Effects**: Visual feedback on interaction
- **Two-line Display**: Value and description
- **Accessibility**: Proper label association

#### Information Display
```typescript
{getMonetizationInfo(appIdea.monetization) && (
  <div className="mt-4 p-3 bg-gray-100 rounded-lg">
    <p className="text-sm text-gray-700">{getMonetizationInfo(appIdea.monetization)}</p>
  </div>
)}
```

**Info Display**:
- **Conditional Rendering**: Only shows when info exists
- **Gray Background**: Subtle visual separation
- **Rounded Corners**: Consistent with design system
- **Small Text**: Appropriate for supplementary information

#### Navigation
```typescript
<div className="flex justify-between mt-8">
  <button onClick={onBack} className="btn-secondary flex items-center">
    ← Back
  </button>
  <button onClick={onNext} className="btn-primary flex items-center">
    Next →
  </button>
</div>
```

**Navigation Analysis**:
- **Both Directions**: Back and Next buttons
- **Consistent Styling**: Uses predefined button classes
- **Arrow Icons**: Visual direction indicators
- **Flex Layout**: Justifies buttons to opposite ends

---

## Results Component

### File: `frontend/components/steps/Results.tsx`

#### Component Overview
The Results component displays the final output of the form in two formats: structured JSON and a Product Requirements Document (PRD). It provides copy and download functionality.

#### Props Interface
```typescript
interface ResultsProps {
  appIdea: AppIdea
  onReset: () => void
}
```

#### State Management
```typescript
const [activeTab, setActiveTab] = useState<'json' | 'prd'>('json')
```

**Tab State**:
- **Union Type**: Ensures only valid tab values
- **Default State**: Shows JSON tab initially
- **Local State**: Manages tab switching independently

#### Data Generation

##### JSON Output
```typescript
const jsonOutput = JSON.stringify(appIdea, null, 2)
```

**JSON Logic**:
- **Stringify**: Converts object to JSON string
- **Pretty Printing**: `null, 2` adds 2-space indentation
- **Real-time**: Updates when appIdea changes
- **Readable Format**: Human-friendly JSON structure

##### PRD Generation
```typescript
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
```

**PRD Logic**:
- **Template Literals**: Dynamic content insertion
- **Array Methods**: Maps data to formatted strings
- **Markdown Formatting**: Creates structured document
- **Consistent Structure**: Standard PRD format
- **Join Methods**: Combines arrays with separators

#### File Operations

##### Copy to Clipboard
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

**Copy Logic**:
- **Async Function**: Handles clipboard API
- **Error Handling**: Graceful failure handling
- **User Feedback**: Alert confirms successful copy
- **Type Safety**: Union type for content type

##### Download File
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

**Download Logic**:
- **Blob Creation**: Creates downloadable file content
- **Object URL**: Generates temporary URL for blob
- **Programmatic Click**: Triggers download
- **Memory Cleanup**: Revokes object URL
- **DOM Manipulation**: Creates and removes anchor element

#### Tab Management
```typescript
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
```

**Tab Analysis**:
- **Conditional Styling**: Active tab gets primary color
- **Hover Effects**: Inactive tabs have hover states
- **Transition**: Smooth color transitions
- **Consistent Layout**: Both tabs same size and spacing

#### Content Display

##### JSON Display
```typescript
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
  // PRD display
)}
```

**JSON Display Analysis**:
- **Header Section**: Title and action buttons
- **Action Buttons**: Copy and download functionality
- **Pre Element**: Preserves formatting and enables scrolling
- **Syntax Highlighting**: Gray background for code appearance

##### PRD Display
```typescript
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
```

**PRD Display Analysis**:
- **Same Structure**: Consistent with JSON display
- **Markdown Extension**: Downloads as .md file
- **Whitespace Preservation**: Maintains formatting
- **Readable Text**: Appropriate font size and spacing

#### Reset Functionality
```typescript
<div className="text-center mt-8">
  <button
    onClick={onReset}
    className="btn-secondary flex items-center mx-auto"
  >
    <RotateCcw className="w-4 h-4 mr-2" />
    Start Over
  </button>
</div>
```

**Reset Analysis**:
- **Centered Layout**: Button centered in container
- **Icon Usage**: Rotate icon indicates restart
- **Secondary Styling**: Less prominent than primary actions
- **Clear Action**: Descriptive button text

---

## Conclusion

This component documentation provides detailed insights into each component's implementation, logic, and design decisions. Each component follows consistent patterns while serving specific purposes in the multi-step form application.

### Key Patterns Across Components

1. **Props Interface**: Consistent prop structure with appIdea, updateAppIdea, and navigation functions
2. **State Management**: Local state for component-specific data, parent state for form data
3. **Event Handling**: Consistent patterns for user interactions
4. **Styling**: Uniform use of Tailwind CSS classes and design system
5. **Accessibility**: Proper ARIA labels and semantic HTML
6. **Error Handling**: Graceful handling of edge cases and failures

### Component Relationships

- **Main Page**: Orchestrates all components and manages global state
- **Progress Bar**: Visual feedback for user progress
- **Step Components**: Each handles specific form section
- **Results**: Displays final output and provides export functionality

This modular architecture ensures maintainability, reusability, and clear separation of concerns throughout the application.
