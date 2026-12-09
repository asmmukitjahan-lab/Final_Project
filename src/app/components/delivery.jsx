import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });

const iconProps = {
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "h-8 w-8",
};

const DeliveryIcon = () => (
  <img src="/images/icon-delivery.png" alt="deliveryicon" />
);

const SupportIcon = () => (
  <img src="/images/Icon-Customer service.png" alt="customer"/>
);

const ShieldIcon = () => (
  <img src="/images/icon-secure.png" alt="secure" />
);

const defaultItems = [
  {
    id: 1,
    Icon: DeliveryIcon,
    title: "FREE AND FAST DELIVERY",
    description: "Free delivery for all orders over $140",
  },
  {
    id: 2,
    Icon: SupportIcon,
    title: "24/7 CUSTOMER SERVICE",
    description: "Friendly 24/7 customer support",
  },
  {
    id: 3,
    Icon: ShieldIcon,
    title: "MONEY BACK GUARANTEE",
    description: "We reurn money within 30 days",
  },
];

/**
 * <Delivery items={[{ id, Icon, title, description }]} />
 * Icon is a React component (any 32px white icon).
 */
export default function Delivery({ items = defaultItems }) {
  return (
    <section
      className={`${poppins.className} mt-[140px] mb-[140px] bg-white text-black `}
    >
      <div className="container">
      <div className="mx-auto flex w-full max-w-[945px] flex-col items-center gap-12 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        {items.map(({ id, Icon, title, description }) => (
        <div key={id} className="flex flex-col items-center text-center">
          {/* Icon: grey ring + black circle */}
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#C1C1C1]">
            <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-black text-[#FAFAFA]">
              <Icon />
            </div>
          </div>

          <h3 className="mt-6 text-xl font-semibold uppercase leading-7">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-[21px]">{description}</p>
        </div>
      ))}
      </div>
      </div>
    </section>
  );
}
