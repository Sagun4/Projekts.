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
    <section className="relative overflow-hidden bg-linear-to-b from-background via-background to-muted/20 py-24 px-4 sm:px-6 lg:px-8">
      {/* Background decorative elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="wrapper">
        <div className="flex flex-col items-center text-center">
          <Pbadge />
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold bg-linear-to-r from-foreground via-foreground to-foreground/60 bg-clip-text text-transparent mb-6 leading-tight">
            Discover the Next Big Thing
          </h1>
          
          <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
            A community-driven platform where innovators showcase their projects, 
            get feedback, and connect with like-minded creators worldwide.
          </p>
          
          <div className="flex gap-4 flex-wrap justify-center mb-16">
            <Button 
              asChild 
              size="lg" 
              className="text-base px-8 bg-linear-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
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
              className="text-base px-8 border-2 hover:bg-primary/5"
            >
              <Link href="/share" className="gap-2">
                Share Your Product
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
          
          {/* Enhanced Stats Section */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
            <div className="group relative p-8 bg-linear-to-br from-background to-muted/50 border border-border rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:border-primary/50 hover:-translate-y-1">
              <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <RocketIcon className="relative w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="relative text-4xl font-bold mb-2 bg-linear-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
                1,234+
              </h3>
              <p className="relative text-muted-foreground text-sm font-medium">Projects Shared</p>
            </div>
            
            <div className="group relative p-8 bg-linear-to-br from-background to-muted/50 border border-border rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:border-primary/50 hover:-translate-y-1">
              <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <TrendingUp className="relative w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="relative text-4xl font-bold mb-2 bg-linear-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
                50K+
              </h3>
              <p className="relative text-muted-foreground text-sm font-medium">Monthly Votes</p>
            </div>
            
            <div className="group relative p-8 bg-linear-to-br from-background to-muted/50 border border-border rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:border-primary/50 hover:-translate-y-1">
              <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <Users className="relative w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="relative text-4xl font-bold mb-2 bg-linear-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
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
