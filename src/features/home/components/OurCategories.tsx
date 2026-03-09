import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getAllCategories } from '../../categories/server/categories.action';

export default async function OurCategories() {
  // Fetch data directly in the Server Component
  const response = await getAllCategories();
  const categories = response.data;



  return (
    <section className="container mx-auto py-10 px-4">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-2">
          <div className="w-1 h-6 bg-[#0aad0a] rounded-full"></div>
          <h2 className="text-2xl font-bold text-[#1f2937]">
            Shop By <span className="text-[#0aad0a]">Category</span>
          </h2>
        </div>
        <Link
          href="/categories"
          className="text-[#0aad0a] flex items-center gap-1 font-medium hover:underline"
        >
          View All Categories <span className="text-lg">→</span>
        </Link>
      </div>


      {/* Categories Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {response.data.map((category) => (
          <Link
            href={`/categories/${category._id}`}
            key={category._id}
            className="group cursor-pointer border border-gray-100 rounded-lg p-4 transition-all hover:shadow-md bg-white flex flex-col items-center text-center"
          >
            {/* Circular Image Container */}
            <div className="relative w-24 h-24 mb-4 overflow-hidden rounded-full bg-gray-50 flex items-center justify-center">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            {/* Category Name */}
            <h3 className="text-sm font-semibold text-gray-700 group-hover:text-[#0aad0a]">
              {category.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}