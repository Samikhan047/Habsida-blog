import { useState } from "react";
import { Link } from "react-router-dom";

export default function ArticleCard({
  article,
}) {
  const token =
    localStorage.getItem("token");

  const [liked, setLiked] =
    useState(
      article.favorited || false
    );

  const [likesCount, setLikesCount] =
    useState(
      article.favoritesCount || 0
    );

  const handleLike =
    async () => {
      if (!token) {
        alert(
          "Please login first"
        );
        return;
      }

      try {
        const response = await fetch(
          `https://realworld.habsida.net/api/articles/${article.slug}/favorite`,
          {
            method: liked
              ? "DELETE"
              : "POST",

            headers: {
              Authorization: `Token ${token}`,
            },
          }
        );

        const data =
          await response.json();

        setLiked(
          data.article.favorited
        );

        setLikesCount(
          data.article
            .favoritesCount
        );
      } catch (error) {
        console.log(error);
      }
    };

  return (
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

        <button
          className={`like-btn ${
            liked
              ? "liked"
              : ""
          }`}
          onClick={handleLike}
        >
          <span className="heart">
            ♥
          </span>

          <span className="like-count">
            {likesCount}
          </span>
        </button>
      </div>

      <Link
        to={`/articles/${article.slug}`}
      >
        <h2 className="article-title">
          {article.title}
        </h2>
      </Link>

      <p className="article-excerpt">
        {article.description}
      </p>

      <div className="article-footer">
        <div className="article-tags">
          {article.tagList.map(
            (tag, index) => (
              <span
                key={index}
                className="tag small"
              >
                {tag}
              </span>
            )
          )}
        </div>
      </div>
    </article>
  );
}