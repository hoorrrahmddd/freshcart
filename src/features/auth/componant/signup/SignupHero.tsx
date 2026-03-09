import React from 'react';
import review from '../../../../assets/images/review-author.png';
export default function SignupHero() {
  const features = [
    {
      title: 'Premium Quality',
      desc: 'Premium quality products sourced from trusted suppliers.',
    },
    {
      title: 'Fast Delivery',
      desc: 'Same-day delivery available in most areas',
    },
    {
      title: 'Secure Shopping',
      desc: 'Your data and payments are completely secure',
    },
  ];

  return (
    <div className="flex flex-col justify-center gap-10 h-full">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Welcome to <span className="text-primary-800">FreshCart</span>
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Join thousands of happy customers who enjoy fresh groceries delivered
          right to their doorstep.
        </p>

        {/* قائمة المميزات مع إيموجي الصح ✅ */}
        <div className="space-y-5 mb-10">
          {features.map((feature, idx) => (
            <div key={idx} className="flex gap-3">
              <div className="flex-shrink-0 text-primary-800 text-xl">✅</div>
              <div>
                <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* التقييم (Testimonial) مع صورة */}
      <div className="mt-6">
        <hr className="border-gray-200 mb-6" />
        <div className="flex items-start gap-4">
          {/* صورة المراجعة (اسم الملف: review) */}
          <img
            src={review.src}
            alt="Sarah Johnson"
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <span className="font-bold text-gray-900 text-lg">Sarah Johnson</span>
            <div className="flex text-yellow-400 text-lg mb-1">⭐⭐⭐⭐⭐</div>
            <p className="text-gray-600 italic leading-relaxed">
              “FreshCart has transformed my shopping experience. The quality of
              the products is outstanding, and the delivery is always on time.
              Highly recommend!”
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}