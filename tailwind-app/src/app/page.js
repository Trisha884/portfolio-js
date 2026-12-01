// import Image from "next/image";


// export default function Home(){
//   return(
//     <>
//     { /*<><h1 className="font-mono text-4xl text-blue-400 h-40 w-1/2 text-center bg-red-800">Welcome to Home page</h1>
//     <p>this is my page</p>
//     <div className=" w-full h-80 bg-black ">
//         <p className="font-sans text-md text-white w-1/2 h-60 text-center">
//           Lorem Ipsum is simply dummy text of the printing and typesetting industry.
//           Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets.
//           It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged.
//           It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.

//         </p>
//       </div>
//       <button className="h=100 w-40 bg-blue-400 mt-4 ml-40 rounded-md">SIGN UP</button></>*/ }

//     <div className="border-4 rounded-xl border-black-800 h-80 w-1/2 mt-10 ml-50 bg-red-200 shadow-xl shadow-red-400">
//       <h1 className="text-center pt-4 font-sans text-4xl font-red-600 h-20 w-full" >🎉BIRTHDAY PARTY🎂</h1>
//       <p className="ml-4  text-center font-mono text-red-800 ">
//              With lots of love and happiness,you are invited to celebrate my birthday!

//                 <p>📅 Date: [08.10.2026]</p>
//                 <p>⏰ Time: [6pm]</p>
//                 <p>📍 Venue: [Adyar garden]</p>

//              Your presence will make my day extra special. 💖

//           <p className="ml-4 text-center font-mono text-red-800 mt-4">Hope to see you there! 🥳</p>
//       </p>
//     </div>

//     </>
//   )
// }




// "use client";
// import{ useState, useEffect } from "react";
// export default function Home(){
//   const[count,setCount]=useState(0);
//   const[count1,setCount1]=useState(0);
//    const [users, setUsers] = useState([]);
//   useEffect(()=>{
//     console.log("effect 1 ",count)
//   },[]);
//   useEffect(()=>{
//     console.log("effect 2 ",count)
//   });
//   useEffect(()=>{
//     console.log("Effect 3 ",count)
//   },[count]);
//    useEffect(()=>{
//     console.log("Effect 4 ",count)
//   },[count1]);
//    useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((response) => response.json())
//       .then((data) => setUsers(data))
//       .catch((error) => console.log(error));
//   }, []);
//   useEffect(()=>{
//     async function fetchUsers(){
//       try{
//         const response= await fetch("https://jsonplaceholder.typicode.com/users");
//         const data = await response.json()
//         console.log(data);
//         console.log(response);
//         setUsers(data);
//       }
//       catch(error){
//         console.log(error);
//       }
//     }
//     fetchUsers();
  
//   },[]);
//    console.log(users);
//   return(
//     <div>
//       <h1>Count : {count}</h1>
//       <button onClick={()=> setCount(count+1)}>Increment</button>
//       <h1>Count1 : {count1}</h1>
//       <button onClick={()=> setCount1(count1-1)}>Decrement</button>
//       <h2>Users</h2>
//       {users.map((user) => (
//         <div key={user.id}>
//           <h3>{user.name}</h3>
//           <p>{user.email}</p>
//         </div>
//       ))}
//     </div>
//   );
// }
// "use client";
// import {createContext,useState} from "react";
// import Navbar from "";
// import UserDetails from "@/components/UserDetails";
// export default function Home(){
//   const[name,setName]=useState("Trisha");
//   return(
//     <UserContext.Provider value=({name,setName})>{children}
//     </UserContext.Provider>
//     <div>
//       <h1>WELCOME TO HOME PAGE</h1>
//       <p>It contains details of home page</p>
//       <Navbar name={name}/>
//     </div>
//   )
// }




"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data.products);
      });
  }, []);
 console.log(products)
  return (
   
<div className="min-h-screen bg-blue-950 p-6">

  <h1 className="text-4xl font-bold mb-8 text-center font-serif text-green-200">
    PRODUCTS LIST
  </h1>

  <div className="grid grid-cols-3  gap-6">

    {products.map((product) => (
      <div className="bg-black border-4 border-white rounded-xl p-3 shadow-lg " key={product.id}>
          <h2 className="text-center bg-yellow-200 text-blue-950 text-lg font-bold p-2 rounded-lg mb-3">{product.title}</h2>
          <img src={product.thumbnail} className="w-full h-48 object-contain bg-white rounded-lg mb-3"/>
          <p className="text-center text-white text-sm mb-1">{product.description}</p>
          <p className="text-center  text-yellow-300 font-bold text-lg"> Price: ${product.price}</p>
          <button
          className="w-full bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold p-2 mt-2 rounded-xl border-2 border-white"
          onClick={() => addToCart(product)}
         >Add To Cart</button>
      </div>
    ))}
  </div>
</div>  
  );
}
