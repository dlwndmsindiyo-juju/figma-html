import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SectionHeader } from './components/SectionHeader';
import { ServiceCard } from './components/ServiceCard';
import { PortfolioCard } from './components/PortfolioCard';

import imgFrame3 from "figma:asset/2dfdc334e8f0d0a134e728929d916d1fbbe4e30f.png";
import imgFrame4 from "figma:asset/75c55ed8dc310e8963a6df7b5808a5259f102974.png";
import imgFrame5 from "figma:asset/8a0a751113664ecf7649c34396633b12138b19ae.png";
import imgFrame6 from "figma:asset/1acd369168139770fde805ad189b7487805c7aab.png";
import imgFrame7 from "figma:asset/83b30c5d2c4026dcb9dec290b0ec0ed7d24854c2.png";
import imgFrame8 from "figma:asset/4132c003955a9d12f4859c4b9a96c1d2e2e73ae3.png";

export default function App() {
  return (
    <div className="bg-white flex flex-col items-center relative min-h-screen w-full">
      <Header />
      <Hero />
      
      {/* SERVICE Section */}
      <section className="w-full flex flex-col items-center px-6 py-[100px]">
        <div className="max-w-[1300px] w-full flex flex-col gap-[70px]">
          <SectionHeader title="SERVICE" />
          <div className="flex flex-wrap justify-center gap-[98px] md:gap-[60px] lg:gap-[98px]">
            <ServiceCard icon="cart" />
            <ServiceCard icon="note" />
            <ServiceCard icon="settings" />
          </div>
        </div>
      </section>

      {/* ABOUT Section */}
      <section id="about" className="w-full flex flex-col items-center px-6 py-[100px] bg-white">
        <div className="max-w-[1300px] w-full flex flex-col gap-[70px]">
          <SectionHeader title="ABOUT" />
          <div className="flex flex-wrap justify-center gap-[98px] md:gap-[60px] lg:gap-[98px]">
            <ServiceCard icon="cart" />
            <ServiceCard icon="note" />
            <ServiceCard icon="settings" />
          </div>
        </div>
      </section>

      {/* PORTFOLIO Section */}
      <section id="portfolio" className="w-full bg-[#d9d9d9]">
        <div className="flex flex-row items-center justify-center w-full">
          <div className="flex items-center justify-center p-6 md:p-[100px] w-full">
            <div className="max-w-[1300px] w-full flex flex-col gap-[70px] py-[100px]">
              <SectionHeader title="PORTFOLIO" />
              <div className="flex flex-col gap-[70px]">
                <div className="flex flex-wrap justify-center gap-[98px] md:gap-[60px] lg:gap-[98px]">
                  <PortfolioCard image={imgFrame3} />
                  <PortfolioCard image={imgFrame4} />
                  <PortfolioCard image={imgFrame5} />
                </div>
                <div className="flex flex-wrap justify-center gap-[98px] md:gap-[60px] lg:gap-[98px]">
                  <PortfolioCard image={imgFrame6} />
                  <PortfolioCard image={imgFrame7} />
                  <PortfolioCard image={imgFrame8} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT US Section */}
      <section id="contact" className="w-full bg-[#808080] flex flex-col items-center px-6 py-[100px] h-[1156px]">
        <SectionHeader title="CONTACT US" light={true} />
      </section>
    </div>
  );
}