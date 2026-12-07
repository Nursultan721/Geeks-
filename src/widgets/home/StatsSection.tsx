
const stats = [
  { value: "12K+", title: "Игроков" },
  { value: "350+", title: "Команд" },
  { value: "80+", title: "Турниров" },
  { value: "4", title: "Популярные игры" }
];

export const StatsSection = () => {
  return (
    <section className="border-y border-white/10 bg-[#0D1114] py-16">
      <div className="container mx-auto px-6">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">

          {stats.map((item, index) => (
            <div key={index} className="text-center">
              <h3 className="text-4xl md:text-5xl font-black text-[#B6FF3B]">
                {item.value}
              </h3>

              <p className="text-gray-500 mt-3">
                {item.title}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};
