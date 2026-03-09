import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTruck, faLock, faHeadset } from '@fortawesome/free-solid-svg-icons';
import freshCart from "../../../../assets/images/Screenshot 2026-02-27 211237.png";

export default function LoginHero() {
  return (
    <section className="py-20">
      <div className="container mx-auto ">
        {/* Image at the top */}
        <div className="mb-8">
          <img
            src={freshCart.src}
            alt="Fresh vegetables"
            className="rounded-lg shadow-xl w-full h-auto object-cover"
          />
        </div>

        {/* Text content below image */}
        <div className="text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight">
            FreshCart – Your One-Stop Shop for Fresh Products
          </h1>
          <p className="text-lg text-gray-600 mt-4">
            Join thousands of happy customers who trust FreshCart for their daily grocery needs
          </p>

          {/* Feature icons with gap-4 between items */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <FontAwesomeIcon icon={faTruck} />
              </div>
              <span className="text-gray-700">Free Delivery</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <FontAwesomeIcon icon={faLock} />
              </div>
              <span className="text-gray-700">Secure Payment</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <FontAwesomeIcon icon={faHeadset} />
              </div>
              <span className="text-gray-700">24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}