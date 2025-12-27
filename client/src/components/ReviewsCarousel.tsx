import useEmblaCarousel from "embla-carousel-react";
import { Star, Quote } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback } from "react";

const REVIEWS = [
  {
    name: "Alex Morgan",
    role: "Member since 2023",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=faces",
    rating: 5,
    text: "The personalized coaching completely changed my approach to fitness. I've never felt stronger or more confident in my body."
  },
  {
    name: "Marcus Chen",
    role: "Pro Athlete",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=faces",
    rating: 5,
    text: "As a professional, I need precise data. FitCore's analytics are unmatched in the industry. It's an essential tool for my training."
  },
  {
    name: "Sarah Jenkins",
    role: "Yoga Instructor",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=200&fit=crop&crop=faces",
    rating: 5,
    text: "The community here is incredible. It's not just about working out; it's about supporting each other through every milestone."
  }
];

export function ReviewsCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section id="reviews" className="py-20 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
              Success <span className="text-primary">Stories</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Hear from people who transformed their lives.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={scrollPrev} className="rounded-full hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="icon" onClick={scrollNext} className="rounded-full hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-4">
            {REVIEWS.map((review, index) => (
              <div key={index} className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.33%] pl-4 min-w-0">
                <Card className="h-full bg-card border-border/50 p-8 relative hover:border-primary/30 transition-colors">
                  <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/10 rotate-180" />
                  <CardContent className="p-0 flex flex-col h-full">
                    <div className="flex gap-1 mb-6">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-lg text-foreground/90 leading-relaxed mb-8 flex-grow">
                      "{review.text}"
                    </p>
                    <div className="flex items-center gap-4 mt-auto">
                      <Avatar className="w-12 h-12 border-2 border-primary/20">
                        <AvatarImage src={review.image} alt={review.name} />
                        <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-bold text-foreground">{review.name}</div>
                        <div className="text-sm text-muted-foreground">{review.role}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
