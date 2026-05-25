import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
  Link,
} from "react-router-dom";

import ReactMarkdown from "react-markdown";

import Navbar from "../components/Navbar";
import DeleteModal from "../components/DeleteModal";

export default function SingleArticlePage() {
  const { slug } = useParams();

  const navigate = useNavigate();

  const [article, setArticle] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [showModal, setShowModal] =
    useState(false);

  const token =
    localStorage.getItem("token");

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  useEffect(() => {
    async function fetchArticle() {
      try {
        const response = await fetch(
          `https://realworld.habsida.net/api/articles/${slug}`
        );

        const data =
          await response.json();

        setArticle(data.article);
      } catch (error) {
        setError(
          "Failed to load article"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchArticle();
  }, [slug]);

  const deleteArticle =
    async () => {
      try {
        const response =
          await fetch(
            `https://realworld.habsida.net/api/articles/${slug}`,
            {
              method: "DELETE",

              headers: {
                Authorization: `Token ${token}`,
              },
            }
          );

        if (!response.ok) {
          alert(
            "Delete failed"
          );
          return;
        }

        navigate("/");
      } catch (error) {
        console.log(error);
      }
    };

  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (error) {
    return <h1>{error}</h1>;
  }

  const isOwner =
    user?.username ===
    article.author.username;

  return (
    <>
      <Navbar />

      <main className="main-container">
        <article className="article-card">
          <div className="article-header">
            <div className="author-info">
              <img
                src="https://via.placeholder.com/32"
                alt="avatar"
                className="avatar"
              />

              <div className="author-meta">
                <span className="author-name">
                  {
                    article.author
                      .username
                  }
                </span>

                <span className="article-date">
                  {new Date(
                    article.createdAt
                  ).toDateString()}
                </span>
              </div>
            </div>

            {isOwner && (
              <div className="article-actions">
                <Link
                  to={`/articles/${slug}/edit`}
                >
                  <button className="edit-btn">
                    Edit
                  </button>
                </Link>

                <button
                  className="delete-btn"
                  onClick={() =>
                    setShowModal(
                      true
                    )
                  }
                >
                  Delete
                </button>
              </div>
            )}
          </div>

          <h1 className="article-title">
            {article.title}
          </h1>

          <p className="article-excerpt">
            {article.description}
          </p>

          <ReactMarkdown>
            {article.body}
          </ReactMarkdown>
        </article>

        {showModal && (
          <DeleteModal
            onConfirm={
              deleteArticle
            }
            onCancel={() =>
              setShowModal(
                false
              )
            }
          />
        )}
      </main>
    </>
  );
}