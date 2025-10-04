import React from 'react'
import aiDp from '../../assets/ai-dp.svg'

export function MessageBox() {
  return (
    <div className="flex items-start gap-2 p-2">
      <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 bg-gray-200 flex items-center justify-center">
        <img src={aiDp} alt="Avatar" className="w-half h-half object-cover" />
      </div>

      <div className="bg-gray-300 rounded-lg px-4 py-2 max-w-xs">
        <p className="text-black text-sm font-medium">
          Hey Tell me the memory of the day....
        </p>
      </div>
    </div>
  )
}
