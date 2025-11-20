import Hero from '@/components/Hero'
import Problem from '@/components/Problem'
import Architecture from '@/components/Architecture'
import Economics from '@/components/Economics'
import Team from '@/components/Team'
import Footer from '@/components/Footer'
import CustomCursor from '@/components/CustomCursor'
import Effects from '@/components/Effects'

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Effects />
      <main className="relative">
        <Hero />
        <Problem />
        <Architecture />
        <Economics />
        <Team />
        <Footer />
      </main>
    </>
  )
}
