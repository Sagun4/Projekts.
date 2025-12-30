import HeroSection from "../components/home/hero-section";
import Featured from "../components/home/featured";
import RecentlyAdded from "../components/home/recently-added";
export default function Page() {
  return (
    <div>
      <HeroSection />
      <Featured/>
      <RecentlyAdded />
    </div>
  );
}