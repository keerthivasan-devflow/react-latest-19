import { useQuery, keepPreviousData } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";

const fetchTechnologies = (pageNumber) => {
  return axios.get(`http://localhost:8083/technologies?_limit=5&_page=${pageNumber}`);
};

const ReactPagination = () => {
  const [page, setPage] = useState(1);

  let { data: technologies } = useQuery({
    queryKey: ["technologies", page],
    queryFn: () => fetchTechnologies(page),
    placeholderData: keepPreviousData, // To avoid flickering
  });

  console.log(technologies);

  return (
    <div>
      <h1>React Pagination Practice Component</h1>

      {technologies.data.map((technology) => (
        <>
          <h1>
            {technology.id} - {technology.name}
          </h1>
          <p>{technology.description}</p>
        </>
      ))}

      <button onClick={() => setPage(page - 1)} disabled={page === 1}>
        prev
      </button>
      {Array.from({ length: 7 }, (_, i) => i + 1).map((pageNumber) => (
        <button onClick={()=>setPage(pageNumber)}>{pageNumber}</button>
      ))}
      <button onClick={() => setPage(page + 1)} disabled={page === 7}>
        next
      </button>
    </div>
  );
};

export default ReactPagination;
