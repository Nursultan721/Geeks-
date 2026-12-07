import {
  HeroSection,
  CommunitySection,
  StatsSection,
  FeaturesSection,
  GamesSection,
} from "../../widgets";

export const HomePage = () => {
  return (
    <main className="bg-[#080A0C] text-white min-h-screen">
      <HeroSection />

      <GamesSection />

      <FeaturesSection />

      <StatsSection />

      <CommunitySection />

      <footer className="border-t border-white/10 py-8">
        <div className="container mx-auto px-6 flex flex-wrap justify-between gap-4">
          <h3 className="text-xl font-black">
            LEVEL<span className="text-[#B6FF3B]">UP.</span>
          </h3>

          <p className="text-gray-500 text-sm">
            © 2026 LEVELUP. Все права защищены.
          </p>
        </div>
      </footer>
    </main>
  );
};
