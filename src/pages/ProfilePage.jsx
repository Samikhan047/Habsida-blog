import Navbar from "../components/Navbar";

export default function ProfilePage() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
      <Navbar />

      <div className="main-container">
        <div className="article-card">
          <h1>{user?.username}</h1>

          <p>{user?.email}</p>

          <p>This is profile page.</p>
        </div>
      </div>
    </>
  );
}