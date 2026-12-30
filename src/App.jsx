
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

const App = () => {

  const [userData, setData] = useState([]);
  const [num, setNum] = useState(1);

  const leftShift = () => {
    if (num > 1) {
      setNum(num - 1);
    }
  };

  const rightShift = () => {
    setNum(num + 1);
  };

  const getData = async () => {
    
      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${num}&limit=6`
      );

      setData(response.data);
   
    }
  

  useEffect(() => {
    getData();
  }, [num]);

  return (
    <div className="container">

      <h1 className="heading">Random Image Generator</h1>

      <h3>Page Number: {num}</h3>

      <div className="user">

        {     
        
        userData.length > 0 ? (
          userData.map((ele) => (
            <div className="card" key={ele.id}>

              <a href={ele.url} target="_blank" rel="noreferrer">
                <img src={ele.download_url} alt={ele.author} />
              </a>

              <h3>{ele.author}</h3>
              <p>Image ID: {ele.id}</p>

            </div>
          ))
        ) : (
          <h2>Data is Not Available</h2>
        )
                               }

      </div>

      <div className="left-right">

        <button onClick={leftShift} disabled={num === 1}>
          Left
        </button>

        <button onClick={rightShift}>
          Right
        </button>

      </div>

    </div>
  );
};

export default App;
