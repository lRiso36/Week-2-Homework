import { useState, useEffect } from "react";

/*
Requirements:
- Fetch data from an API
- Add:
  - loading state
  - error state
- Show:
  - "Loading..." while fetching
  - Error message if request fails
  - Data when successful
*/

export default function FetchWithStates() {
  const [data, setData] = useState<any[]>([]);
  const [start, setStart] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  //fetch data, clear error beginning then catch with set error
  //set loading true as it load, then have last step be making it false

  async function fetchData() {
    setError("");
    setLoading(true);
    try {
    const response = await fetch("https://randomuser.me/api/?results=10");
    const theData = await response.json();
    setData(theData.results);
  } catch (err) {
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  }

  //if start stops it form going on mount
  useEffect(() => {
    if(start) {
      fetchData();
    }
  }, [start])


  return (
  <div>
    <button onClick={() => setStart(prev => !prev)}>Fetch</button>
    
    {loading && <p>Loading...</p>}
    {error && <p>{error}</p>}
    
    {data.map((user) => (
      <div>
        <p>{user.name.first}</p>
       </div> 
    ))}
    </div>
    )
}
