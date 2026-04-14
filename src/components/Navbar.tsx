'use client'

export default function Navbar() {
  const scrollToForm = () => {
    const heroInput = document.querySelector('input[type="email"]') as HTMLInputElement
    if (heroInput) {
      heroInput.focus()
      heroInput.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 px-6 md:px-16 py-6 flex justify-between items-center z-50 bg-gradient-to-b from-[var(--bg-primary)] to-transparent">
      <div className="font-display text-2xl md:text-3xl tracking-wider">
        FIT<span className="text-[var(--accent)]">APP</span>
      </div>
      <button
        onClick={scrollToForm}
        className="px-4 py-2 md:px-6 md:py-3 border border-[var(--accent)] text-[var(--accent)] font-medium text-sm uppercase tracking-wider transition-all hover:bg-[var(--accent)] hover:text-[var(--bg-primary)]"
      >
        Join Waitlist
      </button>
    </nav>
  )
}
