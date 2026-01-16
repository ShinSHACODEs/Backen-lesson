// import React, { use, useEffect, useState } from 'react';
// import axios from 'axios';

// export const App = () => {
//   const [data, setData] = useState([]);
//   useEffect(() => {
//     //code

//     getData();


//   },[]);

//   const getData = async () => {
//     const url = "http://localhost:5000/api/product";
//     const resp = await axios.get(url);
//     console.log(resp.data)
//     setData(resp.data);
//   };
//   return (
//     <div>
//       App
//       {data.map((item, index) => (
//         <div key={index}>
//           <p>=========</p>
//           <p>ID: {item.id}</p>
//           <p>Title: {item.title}</p>
//           <p>Price: {item.price}</p>
//           <p>Status: {item.status}</p>
//         </div>
//       ))}
//     </div>
//   );
// };
// export default App;


import Todo from './components/Todo'

const App = () => {
  return (
    <div>
        <Todo />
    </div>
  )
}

export default App