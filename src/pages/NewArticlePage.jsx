import { useNavigate } from "react-router-dom";
import ArticleForm from "../components/ArticleForm";

function NewArticlePage() {
  const navigate = useNavigate();

  const handleSubmit = async (articleData) => {
    try {
      const response = await fetch(
        "https://realworld.habsida.net/api/articles",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            article: articleData,
          }),
        }
      );

      const data = await response.json();

      navigate(`/articles/${data.article.slug}`);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ArticleForm
      buttonText="Publish Article"
      onSubmit={handleSubmit}
    />
  );
}

export default NewArticlePage;
