import { useEffect, useState } from "react";

const fetchPosts = async (setPosts) => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const result = await response.json();
  setPosts(result);
};

const Accordion = () => {
  const [posts, setPosts] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);

  const ClickHandler = (index) => {
    if (openIndex === index) setOpenIndex(null);
    else setOpenIndex(index);
  };

  useEffect(() => {
    fetchPosts(setPosts);
  }, []);

  console.log(posts);

  return (
    <div className="m-4">
      {posts.map((post, index) => (
        <div className="m-4 flex flex-col border border-gray-500 w-1/2">
          <h1
            className="first-letter:uppercase font-semibold text-2xl"
            onClick={() => ClickHandler(index)}
          >
            {post.title}
          </h1>
          {openIndex === index && <p>{post.body}</p>}
        </div>
      ))}
    </div>
  );
};

export default Accordion;
