import { About, Ticker } from "@/components/home/about";
import { Collections } from "@/components/home/collections";
import { Drop } from "@/components/home/drop";
import { Culture, Journal, Testimonials } from "@/components/home/editorial";
import { Featured } from "@/components/home/featured";
import { Hero } from "@/components/home/hero";
import { Newsletter } from "@/components/home/newsletter";
import { RecentlyViewed } from "@/components/product/recently-viewed";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <About />
      <Collections />
      <Drop />
      <Featured />
      <Culture />
      <Testimonials />
      <Journal />
      <RecentlyViewed className="pb-24" />
      <Newsletter />
    </>
  );
}
