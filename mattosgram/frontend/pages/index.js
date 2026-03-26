import { useEffect, useState } from "react";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/posts");

        if (!res.ok) throw new Error();

        const data = await res.json();
        setPosts(data);

      } catch {
        setError("Erro ao carregar feed");
      }
    }

    load();
  }, []);

  return (
    <div className="container">
      <div className="navbar">MattosGram</div>

      {error && <p style={{color:"red"}}>{error}</p>}

      {posts.map(post => (
        <div className="post" key={post.id}>
          <div className="post-header">@{post.username}</div>

          <img src={post.image_url} className="post-img"/>

          <div className="post-actions">❤️ 💬 ➤</div>

          <div className="post-caption">{post.caption}</div>
        </div>
      ))}
    </div>
  );
}
