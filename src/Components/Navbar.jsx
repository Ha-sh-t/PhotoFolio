import logo from "../assets/gallery.png"
import { Link } from "react-router-dom";
function Navbar(){

    return (
        <div className="navbar">
            <Link to="/" className="nav-link" >
                <img src={logo} alt="album-icon"></img>
                <h2>PhotoFolio</h2>
            </Link>
           
        </div>
    )

}
export default Navbar;