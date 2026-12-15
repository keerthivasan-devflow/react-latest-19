import { useEffect, useState } from "react";

const TestComponent = () => {
  const [posts, setPosts] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);

  const fetchPosts = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await res.json();
    setPosts(data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const showContent = (postId) => {
    if (openIndex === postId) setOpenIndex(null);
    else setOpenIndex(postId);
  };

  return (
    <div>
      <h1>Test component</h1>
      {posts.length > 0 ? (
        <ul>
          {posts.map((post) => (
            <li key={post.id} className="accordion-lists">
              <b>
                <span onClick={() => showContent(post.id)}>{post.title}</span>
              </b>
              {openIndex === post.id && <span>{post.body}</span>}
            </li>
          ))}
        </ul>
      ) : (
        <p>No items fetched yet</p>
      )}
    </div>
  );
};

export default TestComponent;
