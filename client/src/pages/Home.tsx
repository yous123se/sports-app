import { Navbar } from "@/components/Navbar";
import { FeaturesSection } from "@/components/FeaturesSection";
import { ProgramsSection } from "@/components/ProgramsSection";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { Footer } from "@/components/Footer";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
          {/* Hero background: Athletic person sprinting or lifting weights, dark moody lighting */}
          <img 
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1920&auto=format&fit=crop&q=80" 
            alt="Hero background" 
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 md:px-6 relative z-20 mt-10 md:mt-0">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                New Programs Available
              </div>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold font-display leading-[1.1] mb-6 tracking-tight text-white"
            >
              TRANSFORM YOUR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-white">BODY & MIND</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed"
            >
              Join the elite fitness community. Expert coaching, personalized plans, and data-driven results tailored to your lifestyle.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 h-14 rounded-full font-bold shadow-[0_0_40px_-10px_rgba(132,204,22,0.5)] hover:shadow-[0_0_60px_-10px_rgba(132,204,22,0.6)] hover:-translate-y-1 transition-all duration-300">
                Start Free Trial <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 text-lg px-8 h-14 rounded-full font-bold backdrop-blur-sm">
                View Programs
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Floating Stats Bar at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 z-30 bg-background/80 backdrop-blur-lg border-t border-white/5 py-8">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <AnimatedCounter from={0} to={500} suffix="+" label="Active Members" />
              <AnimatedCounter from={0} to={20} suffix="+" label="Expert Coaches" />
              <AnimatedCounter from={0} to={100} suffix="+" label="Workout Programs" />
              <div className="flex items-center justify-center md:justify-start gap-2">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-background overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                    </div>
                  ))}
                </div>
                <div className="text-sm font-semibold ml-2">
                  <span className="text-primary">4.9/5</span> Rating
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeaturesSection />

      {/* PROMO BANNER */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/90 z-0">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-multiply"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-black/20 backdrop-blur-sm p-12 rounded-3xl border border-white/10">
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-2">
                LIMITED TIME OFFER
              </h2>
              <p className="text-white/90 text-xl font-medium">
                Get <span className="text-black bg-white px-2 py-1 rounded font-bold mx-1">50% OFF</span> your first month of membership.
              </p>
            </div>
            <Button size="lg" className="bg-white text-black hover:bg-white/90 text-lg px-10 h-16 rounded-full font-bold shadow-2xl hover:scale-105 transition-transform duration-300">
              Claim Offer Now <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      <ProgramsSection />
      
      <ReviewsCarousel />
      
      <Footer />
    </div>
  );
}
