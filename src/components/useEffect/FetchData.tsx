import { useState, useEffect } from "react";

/*
Requirements:
- Fetch data from: https://randomuser.me/api/?results=10
- Run fetch when component mounts
- Display:
  - Name
  - Email
  - Profile picture
- Add a "Refresh User" button (optional)
*/

export default function RandomUser() {
  const [data, setData] = useState<any[]>([]);


  async function fetchData() {
    try{
      const response = await fetch("https://randomuser.me/api/?results=10");
      const theData = await response.json();
      setData(theData.results);
      console.log(theData.results);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(()=> {
    fetchData();
  }, []);


  return (
    <div>
      {data.map((user) => {
        return(
          <div>
            <p>{`${user.name.first}`}</p>
            <p>{`${user.email}`}</p>
            <img src={user.picture.medium} alt="profilePicture"/>
          </div>
        )
      })}
    </div>
    )
}
