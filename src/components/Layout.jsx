import React from 'react'
import { Navbar } from './Navbar'

export const Layout = ({ children, title }) => {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Navbar />
      <main className="flex-1 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {title && (
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-dark-600">{title}</h1>
              <div className="h-1 w-16 bg-orange-primary rounded-full mt-2"></div>
            </div>
          )}
          {children}
        </div>
      </main>
    </div>
  )
}
