import { useState } from "react"
import { Navbar } from "./Navbar"

// export const Register = () =>{
//     const [name,setName] = useState("")

//     console.log(name,"name");
    
//     const handleChange = (event) =>{
//         setName(event.target.value)
export const Register =() =>{
    const[selectedOption, setselectedOption] = useState("option1")
    const handleDropdownchange = (event) =>{
         console.log(event,"name");
        setselectedOption(event.target.value)
        
    }

    
    return(
        <>
        {/* <Navbar/>
        <p>Welcome to register component</p> */}
        {/* <form>
            <label>Name:</label>
            <input type="text" value={name} onChange={handleChange}></input>
            <p>{name}</p>
            <input type="text" value={}
        </form> */}
        
        <form>
            <label>
                select  an option 
                <select value={selectedOption} onChange={handleDropdownchange}>
                <option value="option1">option1</option>
                <option  value="option2">option2</option>
                <option  value="option3">option3</option>
                </select>

                <p>{selectedOption}</p>
            </label>


        </form>
        </>
    )
}
