
const games = [
  {
    name: "Brawl Stars",
    genre: "Экшен / Мобильная игра",
    description: "Собирай команду и побеждай на арене.",
    image: "https://images6.alphacoders.com/133/thumb-1920-1330723.png"
  },
  {
    name: "Free Fire",
    genre: "Королевская битва",
    description: "Сражайся, выживай и стань последним.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_-mvt5AdvtE_eitZHVtgqFHzBkIe2bUpWx4wK6UnFx_9PBMTuctYe8Zoy&s=10"
  },
  {
    name: "Valorant",
    genre: "Тактический шутер",
    description: "Покажи точность и командную стратегию.",
    image: "https://s3.eu-west-3.amazonaws.com/dexertoes-assets-production-7d0f29e6/uploads/2020/04/16172911/tier-list-agentes-valorant.jpg?w=620"
  },
  {
    name: "PUBG Mobile",
    genre: "Королевская битва",
    description: "Найди союзников и сражайся за победу.",
    image: "https://cdn.neowin.com/news/images/uploaded/2020/08/1598292310_pubgmoile.jpg"
  }
];

export const GamesSection = () => {
  return (
    <section id="games" className="container mx-auto px-6 py-20">

      <div className="mb-12">
        <p className="text-[#B6FF3B] font-bold tracking-widest text-sm">
          ВЫБЕРИ СВОЁ НАПРАВЛЕНИЕ
        </p>

        <h2 className="text-4xl md:text-5xl font-black mt-3">
          ПОПУЛЯРНЫЕ ИГРЫ<span className="text-[#B6FF3B]">.</span>
        </h2>

        <p className="text-gray-500 mt-3">
          Найди свою игру и стань частью сообщества.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {games.map((game, index) => (
          <div
            key={index}
            className="group bg-[#111519] rounded-2xl overflow-hidden border border-white/5 hover:border-[#B6FF3B] hover:-translate-y-2 transition duration-300"
          >
            <div className="h-52 overflow-hidden">
              <img
                src={game.image}
                alt={game.name}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            <div className="p-5">
              <p className="text-[#B6FF3B] text-xs font-bold">
                {game.genre}
              </p>

              <h3 className="text-xl font-bold mt-3">
                {game.name}
              </h3>

              <p className="text-gray-500 text-sm mt-3 leading-6">
                {game.description}
              </p>

              <a
                href="#community"
                className="inline-block text-[#B6FF3B] font-bold text-sm mt-6 hover:text-white transition"
              >
                Подробнее →
              </a>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
};
