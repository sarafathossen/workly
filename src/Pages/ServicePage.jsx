import React, { useEffect, useState } from 'react';
import { Link, useLoaderData } from 'react-router';

import ServiceData from '../Component/ServiceData';
import Header from '../Component/Header';
import Footer from '../Component/Footer ';

const ServicePage = () => {
  const appsData = useLoaderData() || [];

  const [sortedData, setSortedData] = useState([]);
  const [priceSort, setPriceSort] = useState("");
  const [ratingSort, setRatingSort] = useState("");

  useEffect(() => {
    let sorted = [...appsData];

    // Price Sorting
    if (priceSort === "low-to-high") {
      sorted.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (priceSort === "high-to-low") {
      sorted.sort((a, b) => (b.price || 0) - (a.price || 0));
    }

    // Rating Sorting
    if (ratingSort === "low-to-high") {
      sorted.sort((a, b) => (a.service_rating.rating || 0) - (b.service_rating.rating || 0));
    } else if (ratingSort === "high-to-low") {
      sorted.sort((a, b) => (b.service_rating.rating || 0) - (a.service_rating.rating || 0));
    }

    setSortedData(sorted);
  }, [appsData, priceSort, ratingSort]);

  return (
    <div>
      <Header />

      <main>
        {/* Sort Controls */}
        <div className="w-11/12 mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center mt-4 gap-4">
          <h2 className="text-2xl font-bold">Our Popular Service</h2>

          <div className="flex flex-col sm:flex-row gap-4">
            {/* Price Sort */}
            <div>
              <label className="mr-2 font-semibold">Sort by Price:</label>
              <select
                value={priceSort}
                onChange={(e) => setPriceSort(e.target.value)}
                className="p-2 border rounded"
              >
                <option value="">Choose</option>
                <option value="low-to-high">Low → High</option>
                <option value="high-to-low">High → Low</option>
              </select>
            </div>

            {/* Rating Sort */}
            <div>
              <label className="mr-2 font-semibold">Sort by Rating:</label>
              <select
                value={ratingSort}
                onChange={(e) => setRatingSort(e.target.value)}
                className="p-2 border rounded"
              >
                <option value="">Choose</option>
                <option value="low-to-high">Low → High</option>
                <option value="high-to-low">High → Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-11/12 mx-auto gap-6 my-10">
          {sortedData.length > 0 ? (
            sortedData.map((data) => (
              <ServiceData key={data.id} data={data} />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              No services found
            </p>
          )}
        </div>

        {/* Back Button */}
        <div className="flex justify-center my-5">
          <Link
            to="/"
            className="px-6 mt-4 py-3 border border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition duration-300"
          >
            Back Home
          </Link>
        </div>
      </main>

      <Footer/>
    </div>
  );
};

export default ServicePage;
