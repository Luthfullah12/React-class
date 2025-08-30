import { useState } from "react"

export const Hook1 = () =>{
    const[count,setCount] = useState(0)
    return(
        <>
        <p>The count value is {count}</p>
        <button type="button" onClick={()=>setCount(count+1)}>click me!</button>

        </>
    )
}