import { useState } from "react";
import { Link } from "react-router-dom";

export default function ArticleCard({
  article,
}) {
  const [liked, setLiked] =
    useState(false);

  const [likesCount, setLikesCount] =
    useState(
      article.favoritesCount || 0
    );

  const handleLike = () => {
    if (liked) {
      setLikesCount(
        likesCount - 1
      );
    } else {
      setLikesCount(
        likesCount + 1
      );
    }

    setLiked(!liked);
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
            &#9829;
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