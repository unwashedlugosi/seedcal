import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Suggestions({ zip }) {
  const [text, setText] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!text.trim()) return

    setStatus('sending')
    const { error } = await supabase
      .from('seedcal_suggestions')
      .insert({ suggestion: text.trim(), zip_code: zip || null })

    if (error) {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    } else {
      setStatus('sent')
      setText('')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  return (
    <div className="mt-10">
      <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6">
        <h2
          className="text-xl text-stone-700 mb-2"
          style={{ fontFamily: "'DM Serif Display', serif" }}
        >
          What should we add?
        </h2>
        <p className="text-sm text-stone-400 mb-4">
          This is my first app and I'm building it based on what people actually want. Got a plant we're missing? A feature idea? I read every single one of these.
        </p>

        {status === 'sent' ? (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
            <span className="text-amber-700 font-medium text-sm">Thanks! Your suggestion has been saved.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="e.g. &quot;Add garlic!&quot; or &quot;Show harvest dates&quot; or &quot;Let me save my plant list&quot;"
              className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 placeholder:text-stone-300"
              rows={3}
              maxLength={500}
            />
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-stone-300">{text.length}/500</span>
              <button
                type="submit"
                disabled={!text.trim() || status === 'sending'}
                className="px-5 py-2 bg-stone-800 text-amber-50 rounded-lg text-sm font-medium hover:bg-stone-700 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                {status === 'sending' ? 'Sending...' : status === 'error' ? 'Failed — try again' : 'Send suggestion'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
