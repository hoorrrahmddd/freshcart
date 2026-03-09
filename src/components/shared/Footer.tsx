import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faTwitter, faInstagram, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import Link from 'next/link';
import freshcartlogo from "../../assets/images/freshcart-logo.svg";

export default function Footer() {
  return (
    <footer className="bg-white py-12 border-t border-gray-200">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 text-center sm:text-left">
          {/* Main Section */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-6">
            <Link href="/" className="inline-block">
              <img src={freshcartlogo.src} alt="FreshCart Logo" className="h-10 w-auto mx-auto sm:mx-0" />
            </Link>
            <p className="text-gray-600 leading-relaxed">
              FreshCart is a versatile e-commerce platform offering a wide range of products, from clothing to electronics. It provides a user-friendly experience for seamless shopping across diverse categories.
            </p>
            <ul className="flex justify-center sm:justify-start space-x-4">
              <li>
                <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-gray-600 hover:bg-primary-600 hover:text-white transition-all duration-300 shadow-sm border border-gray-200">
                  <FontAwesomeIcon icon={faFacebookF} />
                </a>
              </li>
              <li>
                <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-gray-600 hover:bg-primary-600 hover:text-white transition-all duration-300 shadow-sm border border-gray-200">
                  <FontAwesomeIcon icon={faTwitter} />
                </a>
              </li>
              <li>
                <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-gray-600 hover:bg-primary-600 hover:text-white transition-all duration-300 shadow-sm border border-gray-200">
                  <FontAwesomeIcon icon={faInstagram} />
                </a>
              </li>
              <li>
                <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-gray-600 hover:bg-primary-600 hover:text-white transition-all duration-300 shadow-sm border border-gray-200">
                  <FontAwesomeIcon icon={faLinkedinIn} />
                </a>
              </li>
            </ul>
          </div>

          {/* Categories Section */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-6">Categories</h2>
            <ul className="space-y-3">
              <li>
                <Link href="/men" className="text-gray-600 hover:text-primary-600 transition-colors duration-200">Men's Fashion</Link>
              </li>
              <li>
                <Link href="/women" className="text-gray-600 hover:text-primary-600 transition-colors duration-200">Women's Fashion</Link>
              </li>
              <li>
                <Link href="/baby" className="text-gray-600 hover:text-primary-600 transition-colors duration-200">Baby & Toys</Link>
              </li>
              <li>
                <Link href="/beauty" className="text-gray-600 hover:text-primary-600 transition-colors duration-200">Beauty & Health</Link>
              </li>
              <li>
                <Link href="/electronics" className="text-gray-600 hover:text-primary-600 transition-colors duration-200">Electronics</Link>
              </li>
            </ul>
          </div>

          {/* Quick Links Section */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-6">Quick Links</h2>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-gray-600 hover:text-primary-600 transition-colors duration-200">About Us</Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-primary-600 transition-colors duration-200">Contact Us</Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-gray-600 hover:text-primary-600 transition-colors duration-200">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-600 hover:text-primary-600 transition-colors duration-200">Terms of Service</Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="text-gray-600 hover:text-primary-600 transition-colors duration-200">Shipping Policy</Link>
              </li>
            </ul>
          </div>

          {/* Customer Service Section */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-6">Customer Service</h2>
            <ul className="space-y-3">
              <li>
                <Link href="/account" className="text-gray-600 hover:text-primary-600 transition-colors duration-200">My Account</Link>
              </li>
              <li>
                <Link href="/orders" className="text-gray-600 hover:text-primary-600 transition-colors duration-200">My Orders</Link>
              </li>
              <li>
                <Link href="/wishlist" className="text-gray-600 hover:text-primary-600 transition-colors duration-200">Wishlist</Link>
              </li>
              <li>
                <Link href="/returns" className="text-gray-600 hover:text-primary-600 transition-colors duration-200">Returns & Refunds</Link>
              </li>
              <li>
                <Link href="/help-center" className="text-gray-600 hover:text-primary-600 transition-colors duration-200">Help Center</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} FreshCart. All rights reserved. Designed with  for FreshCart customers.
          </p>
        </div>
      </div>
    </footer>
  );
}
