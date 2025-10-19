import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import NewsCard from "../components/NewsCard";
import Loader from "../components/Loader";

const API_KEY = "271efe7cb2fd49f598bf4570037c7803";

const Category = () => {
  const { categoryName } = useParams(); // from route e.g. /category/technology
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategoryNews = async () => {
      try {
        const response = await axios.get(
          `https://newsapi.org/v2/top-headlines?country=us&category=${categoryName}&apiKey=${API_KEY}`
        );
        console.log(response.data);
        setArticles(response.data.articles || []);
      } catch (error) {
        console.error("Error fetching category news:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryNews();
  }, [categoryName]);

  if (loading) return <Loader />;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        {categoryName.toUpperCase()} News
      </h1>
      {articles.length === 0 ? (
        <p className="text-center text-gray-500">No news available</p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {articles.map((a, i) => (
            <NewsCard key={i} article={a} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Category;
