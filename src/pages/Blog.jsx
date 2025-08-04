import { useEffect, useState } from "react";
import CardNews from "../components/CardNews";
import AnimationWrapper from "../components/AnimationWrapper";

const Blog = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      setError(null);

      const apiKey = import.meta.env.VITE_NEWS_API_KEY;
      const apiUrl = `https://newsapi.org/v2/everything?q=technology&apiKey=${apiKey}`;

      try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || "Gagal mengambil data berita.");
        }
        setArticles(data.articles);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching news:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  return (
    <AnimationWrapper>
      <div className="container mx-auto py-16 px-4 mt-10">
        <h1 className="text-4xl font-bold text-sky-600 text-center mb-12">
          Latest News
        </h1>
        {loading && (
          <p className="text-center text-gray-500">Loading news...</p>
        )}
        {error && <p className="text-center text-red-500">Error: {error}</p>}
        {!loading && !error && articles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* 2. Gunakan .slice() untuk menampilkan sebagian artikel */}
            {articles.slice(0, visibleCount).map((article) => (
              <CardNews
                key={article.url}
                image={
                  article.urlToImage || "https://via.placeholder.com/600x400"
                }
                title={article.title}
                description={article.description || "No description available."}
                url={article.url}
              />
            ))}
          </div>
        )}
        {!loading && !error && articles.length === 0 && (
          <p className="text-center text-gray-500">No articles found.</p>
        )}
        {!loading && !error && (
          <div className="text-center mt-12">
            {visibleCount < articles.length && (
              <button
                onClick={() => setVisibleCount((prevCount) => prevCount + 6)}
                className="bg-sky-600 text-white px-6 py-3 rounded-full hover:bg-sky-700 transition duration-300 font-semibold"
              >
                Load More
              </button>
            )}
          </div>
        )}
      </div>
    </AnimationWrapper>
  );
};

export default Blog;
