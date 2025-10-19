import { useState, useEffect } from "react";
import axios from "axios";
import NewsCard from "../components/NewsCard";
import Loader from "../components/Loader";
import { useParams } from "react-router-dom";

const API_KEY = "271efe7cb2fd49f598bf4570037c7803";

const Search = () => {
  const { query } = useParams();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSearch = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(
          `https://newsapi.org/v2/everything?q=${query}&apiKey=${API_KEY}`
        );
        console.log(response.data);
        setArticles(response.data.articles);
      } catch (err) {
        console.error("Error fetching search results:", err);
        setError("Failed to load search results. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchSearch();
  }, [query]);

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Query Title */}
        <h1 className="text-3xl font-bold text-center mb-8 capitalize">
          Search Results for: &quot;{query}&quot;
        </h1>

        {/* Error Message */}
        {error && (
          <div className="text-red-400 text-center text-lg mb-6" aria-live="polite">
            {error}
          </div>
        )}

        {/* Loading State or Content */}
        {loading ? (
          <Loader />
        ) : (
          <div>
            {articles.length === 0 ? (
              <p className="text-center text-gray-400 text-lg" aria-live="polite">
                No results found for &quot;{query}&quot;.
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

export default Search;
