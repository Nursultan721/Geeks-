
type ProductCardProps = {
  title: string;
  description: string;
  img: string;
  price: number;
};

export const ProductCard = ({ title, description, img, price }: ProductCardProps) => {
  return (
    <div className="group flex flex-col w-full min-w-0 p-4 sm:p-5 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-xl hover:shadow-blue-100 hover:border-blue-300 transition-all duration-300 md:w-[48%] lg:w-[32%] hover:-translate-y-2">

      <div className="w-full h-[200px] sm:h-[230px] overflow-hidden rounded-xl bg-gray-100">
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="flex flex-col flex-1 mt-4">

        <h2 className="text-lg sm:text-xl font-bold text-gray-900 line-clamp-1">
          {title}
        </h2>

        <p className="text-sm text-gray-500 mt-2 line-clamp-2">
          {description}
        </p>

        <div className="flex justify-between items-center gap-3 mt-auto pt-5">

          <p className="text-xl font-bold text-blue-600 whitespace-nowrap">
            {price}$
          </p>

          <button className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-sm font-semibold rounded-xl transition-all duration-300 cursor-pointer">
            В корзину
          </button>

        </div>
      </div>
    </div>
  );
};
