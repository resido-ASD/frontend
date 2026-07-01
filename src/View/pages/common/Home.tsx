import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { HeroSection } from '@/View/components/feature/home/HeroSection'
import { FeaturesSection } from '@/View/components/feature/home/FeaturesSection'
import { RolesSection } from '@/View/components/feature/home/RolesSection'

export function Home() {
  const navigate = useNavigate()

  const handleGetStarted = () => {
    navigate('/login')
  }

  return (
    <div className="p-6 md:p-8 pl-6 md:pl-48 flex flex-col gap-6">
      <HeroSection onGetStarted={handleGetStarted} />
      <FeaturesSection />
      <RolesSection />

      <section className="py-12 px-4 text-center">
        <div className="bg-white/40 backdrop-blur-md rounded-3xl p-10 shadow-3d border border-white/50 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-800 mb-3">
            Ready to simplify your building management?
          </h2>
          <p className="text-slate-500 mb-6">
            Join now and experience a smarter way to manage your residential complex.
          </p>
          <button
            onClick={handleGetStarted}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-resident-main text-white font-medium text-base transition-all hover:scale-105 active:scale-95 shadow-3d"
          >
            Learn More
            <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </div>
  )
}