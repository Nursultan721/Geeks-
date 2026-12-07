import { useState } from "react";

const plans = [
  {
    name: "Basic plan",
    price: 10,
    yearly: 8,
    description: "Basic features for up to 10 users.",
    features: [
      "Access to all basic features",
      "Basic reporting and analytics",
      "Up to 10 individual users",
      "20GB individual data each user",
    ],
  },
  {
    name: "Business plan",
    price: 30,
    yearly: 24,
    description: "Growing teams up to 30 users.",
    popular: true,
    features: [
      "200+ integrations",
      "Advanced reporting and analytics",
      "Up to 20 individual users",
      "40GB individual data each user",
    ],
  },
  {
    name: "Enterprise plan",
    price: 50,
    yearly: 40,
    description: "Advanced features + unlimited users.",
    features: [
      "Advanced custom fields",
      "Unlimited individual users",
      "Unlimited individual data",
      "Personalized + priority service",
    ],
  },
];

function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <div className="font-[Inter]  px-5  text-[#171717]">
      <div className="mx-auto mb-14 max-w-3xl text-center">
        

        <div className="mt-7 inline-flex rounded-full bg-gray-100 p-1">
          <button
            onClick={() => setYearly(false)}
            className={`rounded-full px-5 py-3 text-sm transition ${
              !yearly
                ? "bg-blue-100 font-semibold text-blue-600"
                : "text-gray-500"
            }`}
          >
            Monthly billing
          </button>

          <button
            onClick={() => setYearly(true)}
            className={`rounded-full px-5 py-3 text-sm transition ${
              yearly
                ? "bg-blue-100 font-semibold text-blue-600"
                : "text-gray-500"
            }`}
          >
            Annual billing
          </button>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-[28px] border p-2 transition duration-300 hover:-translate-y-2 hover:shadow-xl ${
              plan.popular
                ? "border-blue-300 bg-blue-50"
                : "border-gray-200 bg-white"
            }`}
          >
            <div className="rounded-[22px] border border-gray-100 bg-white p-6">
              <div className="flex items-center justify-between">
                <h3 className={`font-semibold ${
                  plan.popular
                  ? "text-blue-600"
                  : "text-black"
                  }`}>{plan.name}</h3>

                {plan.popular && (
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-600">
                    POPULAR
                  </span>
                )}
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <h2 className="text-5xl font-bold">
                  ${yearly ? plan.yearly : plan.price}
                </h2>

                <span className="text-sm text-gray-500">per month</span>
              </div>

              <p className="mt-4 text-sm text-gray-500">{plan.description}</p>

              <button className="mt-7 w-full rounded-full bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700">
                Get started now
              </button>

              <button className="mt-3 w-full rounded-full border border-gray-200 py-3 font-semibold transition hover:bg-gray-50">
                Contact sales
              </button>
            </div>

            <div className="p-4">
              <h4 className="text-sm font-bold">FEATURES</h4>

              <p className="mt-3 text-sm text-gray-500">
                Everything you need to grow your business.
              </p>

              <div className="mt-6 space-y-5">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 text-sm"
                  >
                    <span
                      className={`flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full font-bold ${
                        plan.popular
                          ? "bg-blue-100 text-blue-600"
                          : "bg-gray-200 text-gray-500"
                      }`}
                    >
                      ✓
                    </span>

                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Pricing;
