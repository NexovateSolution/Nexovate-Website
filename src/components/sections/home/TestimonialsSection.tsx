import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Mulugeta Haile",
    title: "Manager at Blue Nest Hotel",
    avatar: "",
    rating: 5,
    quote:
      "Nexovate transformed our digital presence with a stunning website. Their team's expertise and dedication are second to none. The results speak for themselves - our user engagement has skyrocketed!",
  },
  {
    name: "Aynalem Tafese",
    title: "Manager at Ethiopian Defense Force Officers Club",
    avatar: "",
    rating: 5,
    quote:
      "Nexovate elevated our online visibility with expert SEO and transformed our social media presence into a true engagement engine. Their strategic approach and creative content made a measurable difference.",
  },
  {
    name: "Biruk Adane",
    title: "Marketing Director at Dani Juice Bar",
    avatar: "",
    rating: 5,
    quote:
      "The UI/UX design work from Nexovate is simply outstanding. They have a remarkable ability to blend aesthetics with functionality, creating an experience that our users love. Highly recommended for any design project.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Trusted by Innovators and Industry Leaders
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say about their experience working with us.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-lg border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Avatar className="h-12 w-12 mr-4">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-card-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
                <div className="flex items-center mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-card-foreground/90 italic border-l-4 border-primary pl-4">
                  {testimonial.quote}
                </blockquote>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;