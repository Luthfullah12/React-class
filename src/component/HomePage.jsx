import { Link } from "react-router-dom"
import "../component/homePageStyle.css"
import { Navbar } from "./Navbar"
export const Homepage = () => {
    return (
        <>

<Navbar />
<p style={{color:"red",fontSize:"20px"}}>skjhfsjfhjs</p>

                <div className="container">
                    <label for="uname"><b>Username</b></label>
                    <input type="text" placeholder="Enter Username" name="uname" required />

                    <label for="psw"><b>Password</b></label>
                    <input type="password" placeholder="Enter Password" name="psw" required />

                    <button type="submit">Login</button>
                    <label>
                        <input type="checkbox" checked="checked" name="remember" /> Remember me
                    </label>
                </div>

                <div className="container" >
                    <button type="button" className="cancelbtn">Cancel</button>
                    <span className="psw">Forgot <a href="#">password?</a></span>
                </div>
                 <div className="container" >
                    <Link to="/register">New user?</Link>

                    {/* <span className="psw"> <a href="/register">New user?</a></span> */}
                </div>

        </>
    )
}