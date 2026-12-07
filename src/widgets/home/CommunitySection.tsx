export const CommunitySection = () => {
  return (
    <section
      id="community"
      className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-24"
    >
      <div className="relative overflow-hidden bg-[#B6FF3B] rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-16 text-black">
        <div className="absolute w-40 h-40 sm:w-60 sm:h-60 md:w-72 md:h-72 bg-white/30 rounded-full blur-3xl -right-10 sm:-right-20 -top-10 sm:-top-20"></div>

        <div className="relative z-10 max-w-2xl">
          <p className="font-bold tracking-widest text-xs sm:text-sm">
            LEVELUP COMMUNITY
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mt-4 sm:mt-5 leading-tight">
            ТВОЯ КОМАНДА УЖЕ ЖДЁТ ТЕБЯ.
          </h2>

          <p className="mt-4 sm:mt-5 text-black/70 text-base sm:text-lg max-w-xl">
            Найди единомышленников, собери свою команду и стань частью игрового
            сообщества.
          </p>

          <button className="mt-6 sm:mt-8 w-full sm:w-auto bg-black text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base hover:bg-gray-800 transition">
            ПРИСОЕДИНИТЬСЯ →
          </button>
        </div>
      </div>
    </section>
  );
};
