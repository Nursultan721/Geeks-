const features = [
  {
    number: "01",
    title: "Поиск команды",
    description: "Находи игроков со схожим уровнем и интересами.",
  },
  {
    number: "02",
    title: "Турниры",
    description: "Участвуй в соревнованиях и борись за лидерство.",
  },
  {
    number: "03",
    title: "Сообщество",
    description: "Общайся с другими игроками и заводи знакомства.",
  },
];

export const FeaturesSection = () => {
  return (
    <section className="container mx-auto px-6 py-20">
      <div className="mb-12">
        <p className="text-[#B6FF3B] font-bold tracking-widest text-sm">
          НАШИ ВОЗМОЖНОСТИ
        </p>

        <h2 className="text-4xl md:text-5xl font-black mt-3">
          БОЛЬШЕ, ЧЕМ ИГРА<span className="text-[#B6FF3B]">.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((item) => (
          <div
            key={item.number}
            className="bg-[#111519] border border-white/10 p-8 rounded-2xl hover:border-[#B6FF3B] transition"
          >
            <span className="text-[#B6FF3B] text-4xl font-black">
              {item.number}
            </span>

            <h3 className="text-2xl font-bold mt-8">{item.title}</h3>

            <p className="text-gray-500 mt-4 leading-7">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
