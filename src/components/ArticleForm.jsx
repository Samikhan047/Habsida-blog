import { useState } from "react";

function ArticleForm({ initialData, onSubmit, buttonText }) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(
    initialData?.description || ""
  );
  const [body, setBody] = useState(initialData?.body || "");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !description || !body) {
      setError("All fields are required");
      return;
    }

    onSubmit({
      title,
      description,
      body,
      tagList: [],
    });
  };

  return (
    <main className="form-page">
      <div className="form-container wide">
        <form className="form" onSubmit={handleSubmit}>
          {error && <p>{error}</p>}

          <div className="form-group">
            <input
              type="text"
              className="form-input"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <input
              type="text"
              className="form-input"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-group">
            <textarea
              rows="8"
              className="form-input textarea"
              placeholder="Article body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            {buttonText}
          </button>
        </form>
      </div>
    </main>
  );
}

export default ArticleForm;
