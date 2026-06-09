import { useEffect, useState } from "react";

function useBikes() {
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=10")
      .then((response) => response.json())
      .then((data) => {
        setBikes(data);
        setLoading(false);
      });
  }, []);

  return { bikes, loading };
}

export default useBikes;