import React from 'react'

export const TwoColumnLayout = ({
  title,
  subtitle,
  leftPanel,
  rightPanel,
  gap = 'gap-8'
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-dark-600">{title}</h1>
        {subtitle && <p className="text-muted mt-1">{subtitle}</p>}
      </div>

      <div className={`grid grid-cols-1 lg:grid-cols-12 ${gap}`}>

        <div className="lg:col-span-4 bg-cream rounded-xl p-6 border border-orange-100 shadow-sm h-fit lg:sticky lg:top-20">
          {leftPanel}
        </div>

        <div className="lg:col-span-8 bg-white rounded-xl p-6 border border-orange-100 shadow-sm">
          {rightPanel}
        </div>
      </div>
    </div>
  )
}
