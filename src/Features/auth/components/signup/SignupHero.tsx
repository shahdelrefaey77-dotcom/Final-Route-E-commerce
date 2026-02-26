import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStar,
  faTruckFast,
  faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import logo from "@/assets/review-author.png";

export default function AuthLeftSection() {
  return (
    <div className="max-w-xl">

      {/* Title */}
      <h1 className="text-4xl font-bold text-gray-800 leading-tight mb-6">
        Welcome to <span className="text-green-600">FreshCart</span>
      </h1>

      <p className="text-gray-500 text-lg mb-14">
        Join thousands of happy customers who enjoy fresh groceries delivered
        right to their doorstep.
      </p>

      {/* Features */}
      <div className="space-y-8 mb-16">

        {/* Feature */}
        <Feature
          icon={faStar}
          title="Premium Quality"
          desc="Premium quality products sourced from trusted suppliers."
        />

        <Feature
          icon={faTruckFast}
          title="Fast Delivery"
          desc="Same-day delivery available in most areas."
        />

        <Feature
          icon={faShieldHalved}
          title="Secure Shopping"
          desc="Your data and payments are completely secure."
        />

      </div>

      {/* Review Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-4 mb-3">
          <Image
            src={logo}
            alt="Sarah Johnson"
            width={48}
            height={48}
            className="rounded-full"
          />

          <div>
            <h4 className="font-semibold text-gray-800">
              Sarah Johnson
            </h4>
            <div className="text-yellow-400 text-sm">
              ★★★★★
            </div>
          </div>
        </div>

        <p className="text-gray-600 text-sm italic leading-relaxed">
          “FreshCart has transformed my shopping experience. The quality of the
          products is outstanding, and the delivery is always on time. Highly
          recommend!”
        </p>
      </div>

    </div>
  );
}

function Feature({
  icon,
  title,
  desc,
}: {
  icon: any;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-green-100 shrink-0">
        <FontAwesomeIcon
          icon={icon}
          className="w-5 h-5 text-green-600"
        />
      </div>

      <div>
        <h3 className="font-semibold text-gray-800">
          {title}
        </h3>
        <p className="text-gray-500 text-sm">
          {desc}
        </p>
      </div>
    </div>
  );
}
