
import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

function SkeletonScreen() {
  return (
    <div className="fixed inset-0 z-[9999] min-h-screen overflow-y-auto bg-[#080d18] p-5 sm:p-8">

      {/* Skeleton Navbar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="dc-skeleton h-10 w-36 rounded-lg" />
        <div className="hidden gap-8 md:flex">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="dc-skeleton h-4 w-16 rounded" />
          ))}
        </div>
        <div className="dc-skeleton h-10 w-10 rounded-xl md:hidden" />
      </div>

      {/* Skeleton Hero */}
      <div className="mx-auto grid max-w-7xl items-center gap-12 py-24 lg:grid-cols-2 lg:py-32">

        <div className="space-y-6">
          <div className="dc-skeleton h-8 w-64 max-w-full rounded-full" />
          <div className="space-y-3">
            <div className="dc-skeleton h-10 w-full max-w-lg rounded-lg sm:h-14" />
            <div className="dc-skeleton h-10 w-3/4 max-w-sm rounded-lg sm:h-14" />
          </div>

          <div className="space-y-2">
            <div className="dc-skeleton h-4 w-full max-w-lg rounded" />
            <div className="dc-skeleton h-4 w-5/6 max-w-md rounded" />
            <div className="dc-skeleton h-4 w-2/3 max-w-sm rounded" />
          </div>

          <div className="flex flex-wrap gap-4 pt-3">
            <div className="dc-skeleton h-12 w-40 rounded-full" />
            <div className="dc-skeleton h-12 w-40 rounded-full" />
          </div>
        </div>

        {/* Skeleton Dashboard */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
          <div className="mb-6 flex items-center justify-between">
            <div className="dc-skeleton h-6 w-40 rounded" />
            <div className="dc-skeleton h-6 w-20 rounded-full" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="space-y-3 rounded-xl border border-white/5 bg-[#111a2b] p-4"
              >
                <div className="dc-skeleton h-3 w-20 rounded" />
                <div className="dc-skeleton h-7 w-28 max-w-full rounded" />
                <div className="dc-skeleton h-3 w-14 rounded" />
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-white/5 bg-[#111a2b] p-5">
            <div className="dc-skeleton mb-6 h-4 w-40 rounded" />
            <div className="flex h-24 items-end gap-2">
              {[35, 55, 45, 80, 60, 95, 70, 85].map((height, i) => (
                <div
                  key={i}
                  className="dc-skeleton flex-1 rounded-t-md"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Skeleton Services */}
      <div className="mx-auto max-w-7xl pb-16">
        <div className="dc-skeleton mx-auto mb-4 h-8 w-52 rounded" />
        <div className="dc-skeleton mx-auto mb-10 h-4 w-72 max-w-full rounded" />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="space-y-4 rounded-2xl border border-white/5 bg-white/[0.03] p-6"
            >
              <div className="dc-skeleton h-12 w-12 rounded-xl" />
              <div className="dc-skeleton h-5 w-3/4 rounded" />
              <div className="dc-skeleton h-3 w-full rounded" />
              <div className="dc-skeleton h-3 w-5/6 rounded" />
              <div className="dc-skeleton h-4 w-28 rounded" />
            </div>
          ))}
        </div>
      </div>

      {/* Loading Indicator */}
      <div className="fixed bottom-6 left-0 flex w-full items-center justify-center gap-3">
        <div className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
        <p className="text-xs tracking-widest text-slate-400">
          PREPARING YOUR DIGITAL EXPERIENCE
        </p>
      </div>
    </div>
  )
}

function Root() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 900)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {loading ? (
        <SkeletonScreen />
      ) : (
        <div className="dc-page-enter">
          <App />
        </div>
      )}
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
