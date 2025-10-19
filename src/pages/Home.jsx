import { useState, useEffect } from "react";
import axios from "axios";
import NewsCard from "../components/NewsCard";
import Loader from "../components/Loader";

const API_KEY = "271efe7cb2fd49f598bf4570037c7803";

const Home = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(
          `https://newsapi.org/v2/top-headlines?country=us&apiKey=${API_KEY}
`
        );
        console.log(response.data);
        setArticles(response.data.articles);
      } catch (error) {
        console.error("Error fetching news:", error);
        setError("Failed to load news. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center mb-8">Top Headlines</h1>

        {/* Error Message */}
        {error && (
          <div className="text-red-400 text-center text-lg mb-6">
            {error}
          </div>
        )}

        {/* Loading State or Content */}
        {loading ? (
          <Loader />
        ) : (
          <div>
            {articles.length === 0 ? (
              <p className="text-center text-gray-400 text-lg">
                No news available
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article) => (
                  <NewsCard key={article.url || article.title} article={article} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
