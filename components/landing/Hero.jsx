'use client'
import { motion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight } from 'lucide-react'

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show  : { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen text-center px-4 overflow-hidden">

      {/* Background grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(hsl(var(--border))_1px,transparent_1px),linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px)] bg-size-[48px_48px] opacity-40" />

      {/* Radial fade over grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(ellipse_60%_50%_at_50%_50%,transparent_40%,hsl(var(--background))_100%)]" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col items-center gap-6 max-w-3xl"
      >
        {/* Badge */}
        <motion.div variants={item}>
          <Badge variant="outline" className="text-xs px-3 py-1 rounded-full text-muted-foreground">
            Just shipped v1.0
          </Badge>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={item}
          className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.1]"
        >
          Build faster,{' '}
          <span className="text-primary">ship sooner.</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={item}
          className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed"
        >
          The boilerplate that gets out of your way. Auth, database, and payments
          wired up so you can focus on what actually matters.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={item} className="flex items-center gap-3 flex-wrap justify-center">
          <Button size="lg" className="rounded-full px-6 gap-2">
            Get Started <ArrowRight className="w-4 h-4" />
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-6">
            View Docs
          </Button>
        </motion.div>

        {/* Social proof */}
        <motion.p variants={item} className="text-xs text-muted-foreground">
          Trusted by{' '}
          <span className="text-foreground font-medium">2,000+ developers</span>{' '}
          worldwide
        </motion.p>
      </motion.div>
    </section>
  )
}