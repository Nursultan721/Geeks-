import { ProductCard } from "../../shared/ui/ProductCard"

export default function ProductCatalog() {
    const products = [
  {
    id: 1,
    title: 'iPhone 15',
    price: 700,
    image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?w=500',
    description: 'Смартфон Apple'
  },
  {
    id: 2,
    title: 'MacBook Air',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
    description: 'Ноутбук Apple'
  },
  {
    id: 3,
    title: 'AirPods Pro',
    price: 250,
    image: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=500',
    description: 'Беспроводные наушники'
  },
  {
    id: 4,
    title: 'Apple Watch',
    price: 350,
 image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500',
    description: 'Умные часы Apple'
  },
  {
    id: 5,
    title: 'Sony Headphones',
    price: 300,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    description: 'Беспроводные наушники Sony'
  },
  {
    id: 6,
    title: 'Canon Camera',
    price: 900,
   image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
    description: 'Цифровая камера Canon'
  }
]

  return (
    <div className="container my-[100px]">
        <h1 className="text-center text-[36px] my-[25px] ">Каталог товаров</h1>
        <div className="flex w-full flex-wrap justify-between gap-[20px]">

        {
            products.map((data) => (
                    <ProductCard 
                    key={data.id}
                    title = {data.title}
                    description={data.description}
                    img={data.image}
                    price={data.price}
                    />
            ))
        }
        </div>
    </div>
  )
}
