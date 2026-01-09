import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Signal, Euro } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Programs() {
  const [category, setCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("all");

  const { data: programs, isLoading } = useQuery({
    queryKey: [api.programs.list.path],
  });

  const filteredPrograms = programs?.filter((p) => {
    const categoryMatch = category === "all" || p.category.toLowerCase() === category.toLowerCase();
    const difficultyMatch = difficulty === "all" || p.difficulty.toLowerCase() === difficulty.toLowerCase();
    return categoryMatch && difficultyMatch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-24">
        <header className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400"
          >
            Nos Programmes d'Entraînement
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Trouvez le programme qui correspond à vos objectifs et commencez votre transformation dès aujourd'hui.
          </motion.p>
        </header>

        <section className="flex flex-col md:flex-row gap-8 mb-12 items-center justify-between">
          <Tabs defaultValue="all" className="w-full md:w-auto" onValueChange={setCategory}>
            <TabsList>
              <TabsTrigger value="all">Tous</TabsTrigger>
              <TabsTrigger value="Cardio">Cardio</TabsTrigger>
              <TabsTrigger value="Strength">Musculation</TabsTrigger>
              <TabsTrigger value="Yoga">Yoga</TabsTrigger>
            </TabsList>
          </Tabs>

          <Tabs defaultValue="all" className="w-full md:w-auto" onValueChange={setDifficulty}>
            <TabsList>
              <TabsTrigger value="all">Toutes difficultés</TabsTrigger>
              <TabsTrigger value="Beginner">Débutant</TabsTrigger>
              <TabsTrigger value="Intermediate">Intermédiaire</TabsTrigger>
              <TabsTrigger value="Advanced">Avancé</TabsTrigger>
            </TabsList>
          </Tabs>
        </section>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-[400px] bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredPrograms?.map((program) => (
                <motion.div
                  key={program.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="overflow-hidden hover-elevate border-border/50 bg-card/50 backdrop-blur-sm">
                    <div className="aspect-video relative overflow-hidden">
                      <img 
                        src={program.image || "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop"} 
                        alt={program.title}
                        className="object-cover w-full h-full transition-transform hover:scale-105 duration-500"
                      />
                      <Badge className="absolute top-4 left-4" variant="secondary">
                        {program.category}
                      </Badge>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-xl">{program.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground text-sm line-clamp-2">
                        {program.description}
                      </p>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{program.duration} min</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Signal className="w-4 h-4" />
                          <span>{program.difficulty}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Euro className="w-4 h-4" />
                          <span className="font-bold text-foreground">{program.price} €</span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full group">
                        Voir les détails
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
}
