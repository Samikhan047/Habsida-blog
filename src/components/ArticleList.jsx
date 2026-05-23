import ArticleCard from "./ArticleCard";

export default function ArticleList({
  articles,
}) {
  return (
    <>
      {articles.map((article) => (
        <ArticleCard
          key={article.slug}
          article={article}
        />
      ))}
    </>
  );
}