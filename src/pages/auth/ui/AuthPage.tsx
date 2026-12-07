
import art from './Art.svg';
import eye from './visibility_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg';
import { useState, type FormEvent } from 'react';

type AuthErrors = {
  email?: string;
  password?: string;
};

export default function AuthPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<AuthErrors>({});

  const validate = () => {
    const newError: AuthErrors = {};

    if (!email.trim()) {
      newError.email = 'Введите email';
    } else if (!email.includes('@') || !email.includes('.')) {
      newError.email = 'Некорректный email';
    }

    if (!password) {
      newError.password = 'Введите пароль';
    } else if (password.length < 8) {
      newError.password = 'Пароль должен содержать минимум 8 символов';
    }

    setError(newError);
    return Object.keys(newError).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    console.log({ email, password });
  };

  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-2 mt-[100px]">

     
      <div className="flex justify-center items-center px-4 py-10 sm:px-8 lg:px-10 xl:px-16">

        <div className="w-full max-w-[400px]">

          <h1 className="text-3xl sm:text-4xl font-bold my-5">
            Welcome Back 👋
          </h1>

          <p className="text-[#313957] text-base sm:text-lg lg:text-xl my-5 leading-relaxed">
            Today is a new day. It's your day. You shape it. Sign in to start
            managing your projects.
          </p>

          <form onSubmit={handleSubmit} noValidate>

  
            <label className="flex flex-col text-sm sm:text-base">
              Email

              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                autoComplete="email"
                className="w-full h-12 rounded-xl border-2 border-[#D4D7E3] bg-[#F7FBFF] px-4 my-2 outline-none focus:border-blue-500 transition"
                placeholder="Example@email.com"
              />

              {error.email && (
                <p className="text-red-500 text-sm">
                  {error.email}
                </p>
              )}
            </label>


            <div className="relative mt-3">

              <label className="flex flex-col text-sm sm:text-base">
                Password

                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  className="w-full h-12 rounded-xl border-2 border-[#D4D7E3] bg-[#F7FBFF] px-4 pr-12 my-2 outline-none focus:border-blue-500 transition"
                  placeholder="At least 8 characters"
                />
              </label>

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
                className="absolute right-4 top-[41px] lg:top-[45px]"
              >
                <img
                  src={eye}
                  alt=""
                  className="w-6 h-6"
                />
              </button>

              {error.password && (
                <p className="text-red-500 text-sm">
                  {error.password}
                </p>
              )}
            </div>

         
            <div className="flex flex-wrap justify-between items-center gap-3 my-7 text-sm sm:text-base">

              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" />
                Remember me
              </label>

              <a href="#" className="text-[#1E4AE9] hover:underline">
                Forgot Password?
              </a>

            </div>

          
            <button
              type="submit"
              className="w-full h-[52px] bg-[#162D3A] rounded-xl text-white hover:bg-[#243f50] transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
              Sign in
            </button>

          </form>
        </div>
      </div>

      <div className="hidden lg:flex justify-center items-center p-6 xl:p-10">
        <img
          src={art}
          alt="Иллюстрация страницы авторизации"
          className="w-full max-w-[650px] max-h-[85vh] object-contain"
        />
      </div>

    </main>
  );
}
