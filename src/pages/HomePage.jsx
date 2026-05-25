import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ArticleList from "../components/ArticleList";
import Pagination from "../components/Pagination";

export default function HomePage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [page, setPage] = useState(1);

  const [articlesCount, setArticlesCount] =
    useState(0);

  const limit = 5;

  useEffect(() => {
    async function fetchArticles() {
      try {
        setLoading(true);

        const offset = (page - 1) * limit;

        const response = await fetch(
          `https://realworld.habsida.net/api/articles?limit=${limit}&offset=${offset}`
        );

        const data = await response.json();

        setArticles(data.articles);

        setArticlesCount(
          data.articlesCount
        );
      } catch (error) {
        setError(
          "Failed to load articles"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchArticles();
  }, [page]);

  const totalPages = Math.ceil(
    articlesCount / limit
  );

  return (
    <>
      <Navbar />

      <Hero />

      <main className="main-container">
        <div className="content-layout">
          <div className="main-content">
            <div className="tags-section">
              <h3>Popular tags</h3>

              <div className="tags-list">
                <span className="tag">
                  react
                </span>

                <span className="tag">
                  javascript
                </span>

                <span className="tag">
                  webdev
                </span>
              </div>
            </div>

            {loading && <h2>Loading...</h2>}

            {error && <h2>{error}</h2>}

            {!loading && !error && (
              <>
                <ArticleList
                  articles={articles}
                />

                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  onPageChange={setPage}
                />
              </>
            )}
          </div>
        </div>
      </main>
    </>
  );
}