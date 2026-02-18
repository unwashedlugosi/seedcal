import { useState } from 'react'

export default function ZipEntry({ onSubmit, error }) {
  const [input, setInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const cleaned = input.trim()
    if (/^\d{5}$/.test(cleaned)) {
      onSubmit(cleaned)
    }
  }

  const isValid = /^\d{5}$/.test(input.trim())

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-8">
        <div className="text-center mb-6">
          <div className="text-5xl mb-3">🌻</div>
          <h2
            className="text-2xl text-stone-800 mb-2"
            style={{ fontFamily: "'DM Serif Display', serif" }}
          >
            When should you plant?
          </h2>
          <p className="text-stone-500 text-sm">
            Enter your US zip code and we'll build a personalized planting calendar based on your local frost dates.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="flex gap-2">
            <input
              type="text"
              inputMode="numeric"
              maxLength={5}
              value={input}
              onChange={(e) => setInput(e.target.value.replace(/\D/g, ''))}
              placeholder="e.g. 90210"
              className="flex-1 px-4 py-3 rounded-xl border border-stone-300 text-lg text-center tracking-widest focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 placeholder:text-stone-300 placeholder:tracking-normal"
              autoFocus
            />
            <button
              type="submit"
              disabled={!isValid}
              className="px-6 py-3 bg-stone-800 text-amber-50 rounded-xl font-medium hover:bg-stone-700 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
            >
              Go
            </button>
          </div>
        </form>

        {error && (
          <p className="mt-3 text-sm text-orange-600 text-center">{error}</p>
        )}

        <p className="text-xs text-stone-400 text-center mt-4">
          Works for all US zip codes. Frost dates are approximate averages.
        </p>
      </div>

      <div className="mt-8 text-center">
        <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wider mb-3">What you'll get</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-stone-200">
            <div className="text-2xl mb-1">📅</div>
            <p className="text-xs text-stone-600">Month-by-month planting timeline</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-stone-200">
            <div className="text-2xl mb-1">🌡️</div>
            <p className="text-xs text-stone-600">Based on your local frost dates</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-stone-200">
            <div className="text-2xl mb-1">🥕</div>
            <p className="text-xs text-stone-600">50+ vegetables, herbs & flowers</p>
          </div>
        </div>
      </div>

      <div className="mt-10 max-w-md mx-auto bg-white rounded-2xl shadow-sm border border-stone-200 p-6">
        <h3
          className="text-lg text-stone-700 mb-3"
          style={{ fontFamily: "'DM Serif Display', serif" }}
        >
          Why I built this
        </h3>
        <p className="text-sm text-stone-500 leading-relaxed">
          Last spring I moved from Miami to Ohio and confidently planted tomatoes in March. They died immediately. Then I planted lettuce in July. It bolted almost immediately. I killed $80 worth of seedlings before I realized the problem wasn't my thumb — it was my timing.
        </p>
        <p className="text-sm text-stone-500 leading-relaxed mt-3">
          SeedCal is free and always will be. If it saves you from my mistakes,{' '}
          <a
            href="https://ko-fi.com/seedcal"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-600 hover:text-amber-700 underline decoration-amber-300"
          >
            a coffee would make my day
          </a>.
        </p>
      </div>
    </div>
  )
}
