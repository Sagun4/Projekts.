import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowRight, SparkleIcon, RocketIcon, EyeIcon, TrendingUp, Users } from "lucide-react";

const Pbadge = () => {
  return (
    <Badge 
      variant="outline"
      className="mb-6 rounded-full px-4 py-2 font-medium border-primary/20 bg-primary/5 backdrop-blur-sm"
    >
      <span className="animate-pulse mr-2 text-primary">●</span>
      <span className="bg-linear-to-r from-primary to-purple-600 bg-clip-text text-transparent">
        Get connected and share your ideas
      </span>
    </Badge>
  );
};

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-background via-background to-muted/20 py-12 sm:py-16 md:py-20 lg:py-24">
      {/* Background decorative elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="wrapper">
        <div className="flex flex-col items-center text-center">
          <Pbadge />
          
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-linear-to-r from-foreground via-foreground to-foreground/60 bg-clip-text text-transparent mb-4 sm:mb-6 leading-tight px-4">
            Discover the Next Big Thing
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 sm:mb-10 max-w-2xl leading-relaxed px-4">
            A community-driven platform where innovators showcase their projects, 
            get feedback, and connect with like-minded creators worldwide.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-12 sm:mb-16 w-full px-4 sm:w-auto">
            <Button 
              asChild 
              size="lg" 
              className="text-sm sm:text-base px-6 sm:px-8 w-full sm:w-auto bg-linear-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
            >
              <Link href="/explore" className="gap-2">
                <SparkleIcon className="h-5 w-5" /> 
                Explore Products
              </Link>
            </Button>
            <Button 
              asChild 
              size="lg" 
              variant="outline" 
              className="text-sm sm:text-base px-6 sm:px-8 w-full sm:w-auto border-2 hover:bg-primary/5"
            >
              <Link href="/share" className="gap-2">
                Share Your Product
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
          
          {/* Enhanced Stats Section */}
          <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 w-full max-w-4xl px-4">
            <div className="group relative p-6 sm:p-8 bg-linear-to-br from-background to-muted/50 border border-border rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:border-primary/50 hover:-translate-y-1">
              <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <RocketIcon className="relative w-10 h-10 sm:w-12 sm:h-12 text-primary mb-3 sm:mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="relative text-3xl sm:text-4xl font-bold mb-2 bg-linear-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
                1,234+
              </h3>
              <p className="relative text-muted-foreground text-sm font-medium">Projects Shared</p>
            </div>
            
            <div className="group relative p-6 sm:p-8 bg-linear-to-br from-background to-muted/50 border border-border rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:border-primary/50 hover:-translate-y-1">
              <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <TrendingUp className="relative w-10 h-10 sm:w-12 sm:h-12 text-primary mb-3 sm:mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="relative text-3xl sm:text-4xl font-bold mb-2 bg-linear-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
                50K+
              </h3>
              <p className="relative text-muted-foreground text-sm font-medium">Monthly Views</p>
            </div>
            
            <div className="group relative p-6 sm:p-8 bg-linear-to-br from-background to-muted/50 border border-border rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:border-primary/50 hover:-translate-y-1">
              <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <Users className="relative w-10 h-10 sm:w-12 sm:h-12 text-primary mb-3 sm:mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="relative text-3xl sm:text-4xl font-bold mb-2 bg-linear-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
                800+
              </h3>
              <p className="relative text-muted-foreground text-sm font-medium">Active Creators</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
