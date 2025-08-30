export const UserCard = (props) => {
    console.log(props,"sjsk");
    
    const {data} = props
    console.log(data,"data");
    

     if (!data) {
    return <p>No data received!</p>;
  }
    
    return (
        <>
        


            {/* card design */}
            { data?.map((item,index)=>(
                 <div style={{ width:"200px", border:"1px solid red"}} key={index}>
                <p>Name:{item.Name} </p>
                <p>Email: {item.email}</p>
                <p>Mobile: </p>
                <p>Age: </p>

            </div>

            ))}
           

        </>
    )
}


// const userDetails = data.data
    // console.log(userDetails,"data");
    

    // const userData = {
    //     name: "aaaa",
    //     email: "aaa@gmail.com",
    //     mobile: 934734988,
    //     age: 34
    // }
    // var heading = "Display the user details";
    // var isLogin = false


        {/* <p>{heading}</p>
            <div>
                <p>Name: {userData.name}</p>
                <p>Email:{userData.email}</p>
            </div>

            {/* conditional rendering */}

            {/* {!isLogin && (
                <button type="button">Login</button>
            )}


            {isLogin && (
                <button type="button">Register</button>

            )}  */}