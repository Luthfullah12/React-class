import { useEffect, useState } from "react"

export const Hook2 = () =>{
  const [count, setCount] = useState(0);

//   useEffect(() => {
//     setTimeout(() => {
//       setCount((count) => count + 1);
//     }, 1000);
//   }, [count]); // <- add empty brackets here

  return <><h1>I've rendered {count} times!</h1>;
  
  {/* <button type="button" onClick={()=>{setTimeout(() => setCount(()=>count + 0),1000)}}>click ME</button> */}
  </>


}