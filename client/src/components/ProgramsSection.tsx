import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const PROGRAMS = [
  {
    title: "High Intensity Shred",
    category: "Cardio",
    level: "Advanced",
    image: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=800&auto=format&fit=crop&q=60",
    description: "Burn maximum calories in minimum time with our signature HIIT protocol."
  },
  {
    title: "Power Builder",
    category: "Strength",
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&auto=format&fit=crop&q=60",
    description: "Build raw strength and muscle mass with compound movements and progressive overload."
  },
  {
    title: "Mobility Flow",
    category: "Yoga",
    level: "All Levels",
    image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=800&auto=format&fit=crop&q=60",
    description: "Enhance flexibility, reduce injury risk, and improve recovery with dynamic flow."
  }
];

export function ProgramsSection() {
  return (
    <section id="programs" className="py-20 md:py-32 bg-secondary/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
              Explore Our <span className="text-primary">Programs</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Designed by world-class coaches to help you achieve specific goals.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Button variant="outline" className="gap-2 border-primary/20 hover:border-primary hover:bg-primary/5 hover:text-primary">
              View All Programs <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROGRAMS.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden bg-card border border-border/50 hover:border-primary/50 transition-all duration-300"
            >
              {/* Image Container with Overlay */}
              <div className="aspect-[4/3] overflow-hidden relative">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10" />
                {/* Unsplash Image with description */}
                {/* Fitness program thumbnail: {program.title} */}
                <img 
                  src={program.image} 
                  alt={program.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 z-20 flex gap-2">
                  <Badge className="bg-primary text-primary-foreground hover:bg-primary font-bold">{program.category}</Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent">{program.level}</span>
                </div>
                <h3 className="text-2xl font-bold font-display mb-2 group-hover:text-primary transition-colors">{program.title}</h3>
                <p className="text-muted-foreground mb-6 line-clamp-2">
                  {program.description}
                </p>
                <Button className="w-full bg-secondary hover:bg-white hover:text-black transition-colors">
                  Start Program
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
