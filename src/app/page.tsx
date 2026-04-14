import Navbar from '@/components/Navbar'
import WaitlistForm from '@/components/WaitlistForm'
import FeatureCard from '@/components/FeatureCard'
import { 
  CalendarIcon, 
  ChartIcon, 
  DocumentIcon, 
  MessageIcon, 
  CreditCardIcon, 
  ClockIcon 
} from '@/components/Icons'

export default function Home() {
  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-24 pb-16 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-[-50%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,var(--accent-glow)_0%,transparent_70%)] pointer-events-none" />
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--bg-card)] border border-[var(--border)] rounded-full text-sm text-[var(--text-secondary)] mb-8 animate-fade-in-up">
          <span className="w-2 h-2 bg-[var(--accent)] rounded-full animate-pulse-dot" />
          Coming Soon — Early Access 2025
        </div>
        
        {/* Headline */}
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tight mb-6 animate-fade-in-up-delay-1">
          TRAIN SMARTER.<br />
          <span className="text-[var(--accent)]">GROW FASTER.</span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-xl mb-10 font-light animate-fade-in-up-delay-2">
          The all-in-one platform for personal trainers to schedule clients, track progress, and build their fitness empire.
        </p>
        
        {/* Waitlist Form */}
        <div className="animate-fade-in-up-delay-3 relative">
          <WaitlistForm source="hero" />
        </div>
        
        <p className="mt-4 text-sm text-[var(--text-muted)] animate-fade-in-up-delay-4">
          Be first in line. No spam, ever.
        </p>
        
        {/* Stats */}
        <div className="flex justify-center gap-8 md:gap-16 mt-16 pt-12 border-t border-[var(--border)] animate-fade-in-up-delay-5">
          <div className="text-center">
            <div className="font-display text-3xl md:text-4xl text-[var(--accent)]">500+</div>
            <div className="text-xs text-[var(--text-muted)] uppercase tracking-widest mt-1">Early Signups</div>
          </div>
          <div className="text-center">
            <div className="font-display text-3xl md:text-4xl text-[var(--accent)]">10X</div>
            <div className="text-xs text-[var(--text-muted)] uppercase tracking-widest mt-1">Time Saved</div>
          </div>
          <div className="text-center">
            <div className="font-display text-3xl md:text-4xl text-[var(--accent)]">100%</div>
            <div className="text-xs text-[var(--text-muted)] uppercase tracking-widest mt-1">Free to Start</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 md:py-32 px-6 md:px-16 bg-[var(--bg-secondary)] relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--border)] to-transparent" />
        
        <div className="text-center mb-16">
          <div className="text-sm text-[var(--accent)] uppercase tracking-[3px] mb-4">Features</div>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl">
            EVERYTHING YOU NEED.<br />NOTHING YOU DON&apos;T.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <FeatureCard 
            icon={<CalendarIcon />}
            title="SMART SCHEDULING"
            description="Let clients book sessions instantly. No more back-and-forth texts. Automated reminders keep everyone on track."
          />
          <FeatureCard 
            icon={<ChartIcon />}
            title="PROGRESS TRACKING"
            description="Track weight, measurements, and progress photos. Visual charts that keep clients motivated and coming back."
          />
          <FeatureCard 
            icon={<DocumentIcon />}
            title="WORKOUT PLANS"
            description="Create and assign custom workout programs. Clients access everything from their phone. No more printed PDFs."
          />
          <FeatureCard 
            icon={<MessageIcon />}
            title="CLIENT MESSAGING"
            description="Keep all communication in one place. Share tips, check in on progress, and build stronger client relationships."
          />
          <FeatureCard 
            icon={<CreditCardIcon />}
            title="PAYMENTS & PACKAGES"
            description="Sell session packages and memberships. Get paid automatically. Less chasing, more training."
          />
          <FeatureCard 
            icon={<ClockIcon />}
            title="ANALYTICS DASHBOARD"
            description="See your business at a glance. Track revenue, client retention, and growth trends. Make data-driven decisions."
          />
        </div>
      </section>

      {/* Audience Section */}
      <section className="py-24 md:py-32 px-6 md:px-16 text-center">
        <div className="text-sm text-[var(--accent)] uppercase tracking-[3px] mb-4">Built For</div>
        <h2 className="font-display text-4xl md:text-6xl lg:text-7xl mb-16">TRAINERS OF ALL TYPES</h2>
        
        <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
          <div className="flex-1 min-w-[250px] max-w-[300px] p-8 bg-[var(--bg-card)] border border-[var(--border)] transition-colors hover:border-[var(--accent)]">
            <div className="text-4xl mb-4">🏋️</div>
            <h3 className="font-display text-xl tracking-wider mb-2">INDEPENDENT TRAINERS</h3>
            <p className="text-sm text-[var(--text-muted)]">Run your own show with pro-level tools</p>
          </div>
          <div className="flex-1 min-w-[250px] max-w-[300px] p-8 bg-[var(--bg-card)] border border-[var(--border)] transition-colors hover:border-[var(--accent)]">
            <div className="text-4xl mb-4">🏢</div>
            <h3 className="font-display text-xl tracking-wider mb-2">GYM-BASED TRAINERS</h3>
            <p className="text-sm text-[var(--text-muted)]">Manage your clients alongside gym duties</p>
          </div>
          <div className="flex-1 min-w-[250px] max-w-[300px] p-8 bg-[var(--bg-card)] border border-[var(--border)] transition-colors hover:border-[var(--accent)]">
            <div className="text-4xl mb-4">💻</div>
            <h3 className="font-display text-xl tracking-wider mb-2">ONLINE COACHES</h3>
            <p className="text-sm text-[var(--text-muted)]">Scale your coaching business globally</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 px-6 md:px-16 text-center bg-[var(--bg-secondary)] relative">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,var(--accent-glow)_0%,transparent_70%)] pointer-events-none" />
        
        <h2 className="font-display text-4xl md:text-6xl lg:text-7xl mb-6 relative">
          READY TO<br />LEVEL UP?
        </h2>
        <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-md mx-auto mb-10 relative">
          Join the waitlist and be the first to transform how you train clients.
        </p>
        
        <div className="flex justify-center relative">
          <WaitlistForm source="cta" />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 md:px-16 border-t border-[var(--border)] flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="font-display text-xl tracking-wider">
          FIT<span className="text-[var(--accent)]">APP</span>
        </div>
        <p className="text-sm text-[var(--text-muted)]">
          © 2025 FitApp. All rights reserved.
        </p>
      </footer>
    </>
  )
}
