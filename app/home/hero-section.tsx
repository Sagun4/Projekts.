import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Cards from "./featured";
import { ArrowRight, Car, Icon, SparkleIcon, FolderOpen, Users, UserCheck, RocketIcon, EyeIcon } from "lucide-react";

const Pbadge =()=>{
  return <Badge variant={"outline"}
  className=" mb-4 rounded-full px-3 py-1 font-medium"
   >
    <span className="animate-pulse col-auto">•</span>
    Get connected and share your ideas</Badge>

}
export default function Home() {
  return (
    <section className="relative overflow-hidden bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
    <div className="wrapper">
        <div className="flex flex-col items-center text-center">
        <Pbadge />
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">Welcome to the Home Page</h1>
      <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl">It is a platform where you can showcase your projects and ideas.</p>
      <div className="flex gap-4 flex-wrap justify-center">
      <Button asChild size="lg" variant={"outline"} className="text-base px-8"><Link href="/explore"> <SparkleIcon /> Explore Projekt</Link></Button>
      <Button asChild size="lg" variant={"default"} className="text-base px-8"><Link href="/share">Share Projekt<ArrowRight/></Link></Button>
      </div>
      
      {/* Stats Section */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl">
        <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm">
          <RocketIcon className="w-12 h-12 text-gray-600 mb-3" />
          <h3 className="text-4xl font-bold text-gray-900 mb-2">1,234+</h3>
          <p className="text-gray-600 text-sm font-medium">Projects Shared</p>
        </div>
        <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm">
          <EyeIcon className="w-12 h-12 text-gray-600 mb-3" />
          <h3 className="text-4xl font-bold text-gray-900 mb-2">50K+</h3>
          <p className="text-gray-600 text-sm font-medium">Monthly Visitors</p>
        </div>
        <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm">
          <UserCheck className="w-12 h-12 text-gray-600 mb-3" />
          <h3 className="text-4xl font-bold text-gray-900 mb-2">800+</h3>
          <p className="text-gray-600 text-sm font-medium">Active Creators</p>
        </div>
      </div>
    </div>
    </div>
    <Cards />
    </section>
    
   
  );
}
