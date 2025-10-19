import React from "react";

const NewsCard =  React.memo(({ article }) => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-md overflow-hidden transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {/* Image */}
      <img
        src={article.urlToImage || "https://images.pexels.com/photos/1183434/pexels-photo-1183434.jpeg"}
        alt={article.title}
        className="w-full h-48 object-cover"
        loading="lazy"
      />

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="text-lg font-semibold text-white line-clamp-2 mb-2">
          {article.title}
        </h3>

        {/* Description */}
        <p className="text-gray-300 text-sm line-clamp-3 mb-4">
          {article.description || "No description available."}
        </p>

        {/* Read More Link */}
        <a
          href={article.url}
          target="_blank"
          rel="noreferrer"
          className="inline-block text-indigo-400 font-medium text-sm hover:text-indigo-300 transition-colors duration-200"
        >
          Read More
        </a>
      </div>
    </div>
  );
});

export default NewsCard;
