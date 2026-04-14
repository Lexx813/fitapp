'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

interface WaitlistFormProps {
  source?: string
}

export default function WaitlistForm({ source = 'hero' }: WaitlistFormProps) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    if (!supabase) {
      console.log('Waitlist signup (Supabase not configured):', email, source)
      setStatus('success')
      setEmail('')
      return
    }

    try {
      const { error } = await supabase
        .from('waitlist')
        .insert([
          {
            email,
            source,
            signed_up_at: new Date().toISOString()
          }
        ])

      if (error) {
        if (error.code === '23505') {
          setErrorMessage('You\'re already on the list!')
          setStatus('error')
        } else {
          throw error
        }
      } else {
        setStatus('success')
        setEmail('')
      }
    } catch (err) {
      console.error('Waitlist signup error:', err)
      setErrorMessage('Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="px-6 py-4 border border-accent bg-accent-glow text-accent animate-fade-in-up">
        🎉 You&apos;re on the list! We&apos;ll be in touch soon.
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        required
        disabled={status === 'loading'}
        className="flex-1 px-6 py-4 bg-bg-card border border-border text-text-primary placeholder-text-muted outline-none transition-colors focus:border-accent disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="px-8 py-4 bg-accent text-bg-primary font-semibold uppercase tracking-wider transition-all hover:bg-accent-dim hover:-translate-y-0.5 hover:shadow-[0_10px_30px_var(--color-accent-glow)] disabled:opacity-50 disabled:hover:translate-y-0 whitespace-nowrap"
      >
        {status === 'loading' ? 'Joining...' : 'Join Waitlist'}
      </button>
      {status === 'error' && (
        <p className="text-red-400 text-sm mt-2 sm:absolute sm:bottom-[-2rem]">{errorMessage}</p>
      )}
    </form>
  )
}
