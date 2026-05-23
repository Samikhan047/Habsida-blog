import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ArticleForm from "../components/ArticleForm";

function EditArticlePage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null);

  useEffect(() => {
    async function fetchArticle() {
      const response = await fetch(
        `https://realworld.habsida.net/api/articles/${slug}`
      );

      const data = await response.json();

      setArticle(data.article);
    }

    fetchArticle();
  }, [slug]);

  const handleSubmit = async (articleData) => {
    try {
      await fetch(
        `https://realworld.habsida.net/api/articles/${slug}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            article: articleData,
          }),
        }
      );

      navigate(`/articles/${slug}`);
    } catch (error) {
      console.log(error);
    }
  };

  if (!article) {
    return <h1>Loading...</h1>;
  }

  return (
    <ArticleForm
      initialData={article}
      buttonText="Update Article"
      onSubmit={handleSubmit}
    />
  );
}

export default EditArticlePage;
