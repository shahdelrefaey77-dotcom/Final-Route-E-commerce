import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTruck,
  faRotateLeft,
  faShieldHalved,
  faHeadset,
  faPhone,
  faEnvelope,
  faLocationDot,
  faUser,
  faUserPlus,
  faCreditCard,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faTwitter,
  faInstagram,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import logo from "@/assets/freshcart-logo.svg";

export default function InfoBarAndFooter() {
  return (
    <>
      {/* ===== INFO BAR ===== */}
      <div className="w-full bg-green-50 py-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-6">
          {[
            { icon: faTruck, title: "Free Shipping", desc: "On orders over 500 EGP" },
            { icon: faRotateLeft, title: "Easy Returns", desc: "14-day return policy" },
            { icon: faShieldHalved, title: "Secure Payment", desc: "100% secure checkout" },
            { icon: faHeadset, title: "24/7 Support", desc: "Contact us anytime" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-green-100 text-green-600">
                <FontAwesomeIcon icon={item.icon} className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{item.title}</h4>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-gray-300 pt-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2 ">
            <div className="bg-white w-fit p-2 rounded-lg shadow-md mb-6">
  <Link href="/" className="flex items-center gap-2">
    <img src={logo.src} alt="FreshCart Logo" className="h-8 w-auto" />
  </Link>
</div>


            <p className="text-sm text-gray-400 leading-6 mb-6 ">
              FreshCart is your one-stop destination for quality products.
              From fashion to electronics, we bring you the best brands
              at competitive prices with a seamless shopping experience.
            </p>

            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-gray-400 hover:text-green-500 transition">
                <FontAwesomeIcon icon={faPhone} className="w-4 h-4 text-green-500" />
                <a href="tel:+18001234567">+1 (800) 123-4567</a>
              </li>

              <li className="flex items-center gap-2 text-gray-400 hover:text-green-500 transition">
                <FontAwesomeIcon icon={faEnvelope} className="w-4 h-4 text-green-500" />
                <a href="mailto:support@freshcart.com">
                  support@freshcart.com
                </a>
              </li>

              <li className="flex items-center gap-2  text-gray-400 ">
                <FontAwesomeIcon icon={faLocationDot} className="w-4 h-4 text-green-500" />
                <span>123 Commerce Street, New York, NY 10001</span>
              </li>
            </ul>

            {/* Social */}
            <div className="flex gap-3 mt-6">
              {[faFacebookF, faTwitter, faInstagram, faYoutube].map((icon, i) => (
                <div
                  key={i}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 hover:bg-green-600 transition"
                >
                  <FontAwesomeIcon icon={icon} className="w-4 h-4 text-gray-300 hover:text-white transition" />
                </div>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className=" font-semibold mb-4 text-gray-400 ">Shop</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {[
                ["All Products", "/products"],
                ["Categories", "/categories"],
                ["Brands", "/brands"],
                ["Electronics", "/electronics"],
                ["Men's Fashion", "/men"],
                ["Women's Fashion", "/women"],
              ].map(([name, href], i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 hover:text-green-500 transition"
                >
                  <Link href={href}>{name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className=" font-semibold  text-gray-400 mb-4">Account</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2  text-gray-400 hover:text-green-500 transition">
                <Link href="/login">Signin</Link>
              </li>

              <li className="flex items-center gap-2  text-gray-400 hover:text-green-500 transition">
                <Link href="/signup">Signup</Link>
              </li>

              <li className="flex items-center gap-2  text-gray-400 hover:text-green-500 transition">
                <Link href="/orders">Order History</Link>
              </li>

              <li className="flex items-center gap-2  text-gray-400 hover:text-green-500 transition">
                <Link href="/wishlist">Wishlist</Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-gray-400 font-semibold mb-4">Support</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {[
                ["Contact Us", "/contact"],
                ["Help Center", "/help"],
                ["Shipping Info", "/shipping"],
                ["Returns & Refunds", "/returns"],
                ["Track Order", "/track-order"],
              ].map(([name, href], i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 hover:text-green-500 transition"
                >
                  <Link href={href}>{name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-gray-400 font-semibold mb-4">Legal</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {[
                ["Privacy Policy", "/privacy-policy"],
                ["Terms of Service", "/terms"],
                ["Cookie Policy", "/cookies"],
              ].map(([name, href], i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 hover:text-green-500 transition"
                >
                  <Link href={href}>{name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 mt-14 py-6">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400 gap-4">
            <span>© 2026 FreshCart. All rights reserved.</span>
            <div className="flex gap-6">
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <FontAwesomeIcon icon={faCreditCard}  />
               <span>Visa</span></div>

                <div className="flex items-center gap-2 text-gray-500 text-sm">
                <FontAwesomeIcon icon={faCreditCard}  />
               <span>Mastercard</span></div>

                <div className="flex items-center gap-2 text-gray-500 text-sm">
                <FontAwesomeIcon icon={faCreditCard}  />
               <span>PayPal</span></div>
             
             
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
