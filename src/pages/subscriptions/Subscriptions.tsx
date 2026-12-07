import Pricing from '../../widgets/subscriptions/Pricing'

function Subscriptions() {

  return (
    <div className="mt-[50px] font-[Inter]  px-5 py-16 text-[#171717] ">
      <div className='text-center'>
        <span className="text-sm font-bold text-blue-600">PRICING</span>

        <h1 className="mt-4 text-3xl font-bold md:text-4xl">
          Choose the plan that's right for you
        </h1>

        <p className="mt-4 text-gray-500">
          No hidden fees, cancel anytime. Try any plan free for 15 days.
        </p>
      </div>
        <Pricing/>
    </div>
  );
}

export default Subscriptions;
