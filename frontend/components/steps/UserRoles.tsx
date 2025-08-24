import { Trash2, Plus } from 'lucide-react'
import { AppIdea } from '@/app/page'

interface UserRolesProps {
  appIdea: AppIdea
  updateAppIdea: (updates: Partial<AppIdea>) => void
  onNext: () => void
  onBack: () => void
}

const permissions = ['Create', 'Update', 'Read', 'Delete']

export default function UserRoles({ appIdea, updateAppIdea, onNext, onBack }: UserRolesProps) {
  const addRole = () => {
    const newRole = {
      role: `User Role ${appIdea.userRoles.length + 1}`,
      permissions: ['Create']
    }
    updateAppIdea({
      userRoles: [...appIdea.userRoles, newRole]
    })
  }

  const removeRole = (index: number) => {
    updateAppIdea({
      userRoles: appIdea.userRoles.filter((_, i) => i !== index)
    })
  }

  const updateRole = (index: number, field: 'role' | 'permissions', value: string | string[]) => {
    const updatedRoles = [...appIdea.userRoles]
    updatedRoles[index] = {
      ...updatedRoles[index],
      [field]: value
    }
    updateAppIdea({ userRoles: updatedRoles })
  }

  const togglePermission = (roleIndex: number, permission: string) => {
    const role = appIdea.userRoles[roleIndex]
    const permissions = role.permissions.includes(permission)
      ? role.permissions.filter(p => p !== permission)
      : [...role.permissions, permission]
    
    updateRole(roleIndex, 'permissions', permissions)
  }

  return (
    <div className="card max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        Who will use your app?
      </h1>
      <p className="text-gray-600 mb-8">
        Define the different types of users and what they can do.
      </p>

      <div className="space-y-6">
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

        <button
          onClick={addRole}
          className="w-full flex items-center justify-center py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-primary-500 hover:text-primary-600 transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Another Role
        </button>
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
