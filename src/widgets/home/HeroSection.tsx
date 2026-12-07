export const HeroSection = () => {
  return (
    <section className="container mx-auto   px-4 sm:px-6 py-32 sm:py-36 lg:py-50">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="text-center lg:text-left">
          <p className="text-[#B6FF3B] font-bold tracking-[2px] sm:tracking-[3px] text-xs sm:text-sm mb-5 sm:mb-6">
            ДОБРО ПОЖАЛОВАТЬ В LEVELUP
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1]">
            ТВОЯ ИГРА.
            <span className="block text-[#B6FF3B]">ТВОИ ПРАВИЛА.</span>
          </h1>

          <p className="text-gray-400 mt-5 sm:mt-6 text-base sm:text-lg leading-7 sm:leading-8 max-w-lg mx-auto lg:mx-0">
            Находи команду, участвуй в турнирах, знакомься с игроками и
            доказывай, на что ты способен.
          </p>

          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4 mt-8 sm:mt-9">
            <a
              href="#games"
              className="bg-[#B6FF3B] text-black px-6 sm:px-8 py-4 rounded-xl font-bold text-sm sm:text-base text-center hover:bg-white transition duration-300"
            >
              ВЫБРАТЬ ИГРУ →
            </a>

            <a
              href="#community"
              className="border border-gray-700 px-6 sm:px-8 py-4 rounded-xl font-bold text-sm sm:text-base text-center hover:border-[#B6FF3B] transition duration-300"
            >
              НАШЕ СООБЩЕСТВО
            </a>
          </div>
        </div>

        <div className="relative w-full max-w-xl mx-auto lg:max-w-none">
          <div className="absolute inset-0 bg-[#B6FF3B] blur-[80px] sm:blur-[120px] opacity-10"></div>

          <img
            src="https://s3.eu-west-3.amazonaws.com/dexertoes-assets-production-7d0f29e6/uploads/2020/04/16172911/tier-list-agentes-valorant.jpg?w=620"
            alt="Valorant"
            className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[5/4] object-cover rounded-2xl sm:rounded-3xl border border-white/10"
          />

          <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 bg-black/80 backdrop-blur-md p-4 sm:p-5 rounded-xl">
            <p className="text-[#B6FF3B] text-xs sm:text-sm">
              LEVELUP COMMUNITY
            </p>

            <h3 className="text-base sm:text-xl font-bold mt-2">
              Время показать свой уровень!
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
};
