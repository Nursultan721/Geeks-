
import ts from "../assets/ts.png";
import html from "../assets/html.png";
import css from "../assets/css.png";
import tailwind from "../assets/tailwind.png";
import next from "../assets/next.png";
import react from "../assets/react.png";
import photo from "../assets/profle-photo.jpeg";
import instagram from "../assets/instagram.png";
import telegram from "../assets/telegram.png";
import linkedin from "../assets/linkedin.png";
import github from "../assets/github.png";

export default function DeveloperCard() {
  const profile = {
    name: "Нурсултан Авазалиев",
    direction: "Frontend Developer",
    about: "Фронтенд разработчик и участник Geeks Вызова",
    photo: photo,

    technologies: [
      { id: 1, name: "TypeScript", img: ts },
      { id: 2, name: "React", img: react },
      { id: 3, name: "Tailwind CSS", img: tailwind },
      { id: 4, name: "HTML", img: html },
      { id: 5, name: "CSS", img: css },
      { id: 6, name: "Next.js", img: next },
    ],

    social: [
      { id: 1, name: "GitHub", img: github, link: "" },
      { id: 2, name: "LinkedIn", img: linkedin, link: "" },
      { id: 3, name: "Telegram", img: telegram, link: "" },
      { id: 4, name: "Instagram", img: instagram, link: "" },
    ],
  };

  return (
    <main className="min-h-screen my-[100px] flex items-center justify-center p-3 sm:p-6 lg:p-10">

      <div className="w-full max-w-5xl rounded-2xl border border-blue-500/50 bg-[#101827] p-4 sm:p-6 md:p-8 shadow-xl">


        <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] lg:grid-cols-[280px_1fr] gap-6 md:gap-8">

      
          <div className="w-full flex justify-center sm:block">
            <img
              src={profile.photo}
              alt={`Фото ${profile.name}`}
              className="w-full max-w-[280px] h-[260px] sm:h-[260px] lg:h-[330px] object-cover rounded-xl border-2 border-blue-500"
            />
          </div>


          <div className="min-w-0 flex flex-col">

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white break-words">
              {profile.name}
            </h1>

            <p className="text-blue-400 text-base sm:text-lg mt-2">
              {profile.direction}
            </p>

  
            <h3 className="text-white font-semibold mt-6 mb-4">
              Мои технологии
            </h3>

            <div className="flex flex-wrap gap-2 sm:gap-3">
              {profile.technologies.map((tech) => (
                <div
                  key={tech.id}
                  className="flex items-center gap-2 bg-[#1d293b] rounded-lg px-3 py-2 hover:bg-blue-900 transition duration-300 hover:-translate-y-1 cursor-default"
                >
                  <img
                    src={tech.img}
                    alt=""
                    className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
                  />
                  <span className="text-white text-xs sm:text-sm whitespace-nowrap">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>

    
            <h3 className="text-white font-semibold mt-6 mb-3">
              Обо мне
            </h3>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              {profile.about}
            </p>

          </div>
        </div>

   
        <div className="border-t border-gray-700 mt-7 pt-5">

          <h3 className="text-white font-semibold mb-4">
            Социальные сети
          </h3>

          <div className="flex flex-wrap gap-3">
            {profile.social.map((item) => (
              <a
                key={item.id}
                href={item.link || undefined}
                aria-label={item.name}
                title={item.name}
                className="bg-[#1d293b] p-3 rounded-lg transition duration-300 hover:bg-amber-50 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400 focus-visible:outline-offset-4"
              >
                <img
                  src={item.img}
                  alt=""
                  className="w-6 rounded-full h-6 sm:w-7 sm:h-7 object-contain"
                />
              </a>
            ))}
          </div>

        </div>
      </div>
    </main>
  );
}
