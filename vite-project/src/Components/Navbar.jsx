//  import { FaHome } from "react-icons/fa";
// import { FcAbout } from "react-icons/fc";
// import { SiMicrodotblog } from "react-icons/si";
// import { IoIosContact } from "react-icons/io";
import './Navbar.css'; 
import { Link } from "react-router-dom";

const Navbar = () => {
	function handleClick() {
		alert("button clicked");
	console.log("button clicked");

	}
	return (
		// <div className="nav">
		// 	 <search  ></search>
		// 	<div className="nav-links">
		// 		<ul>
					
		// 			<li>
		// 				<a href=""><FcAbout /></a>
		// 			</li>
		// 			<li>
		// 				<a href=""><IoIosContact />Contact</a>
		// 			</li>
		// 			<li>
		// 				<a href=""><SiMicrodotblog />Blog</a>
		// 			</li>
		// 			<li>
		// 				<button onDoubleClick={handleClick} > click here</button>
		// 			</li>
		// 		</ul>
				
				
		// 	</div>
		// </div>
		
    
	 <header className="navbar">
      <div className="navbar-left">
        <img
          src="public/3b870cb043c7f8a9741cbf66329e294e.png"
          alt="Daraz Logo"
          className="logo"
        />
      </div>

      <div className="navbar-center">
        <input type="text" placeholder="Search in Daraz" className="search-input" />
        <button className="search-btn">🔍</button>
      </div>

      <div className="navbar-right">
        <Link to="/">Home</ Link>
        <Link to="/About">About</ Link>
        <Link to="/Blog">Blog</Link>
        <Link to="/Contact">Contact</ Link>
        <Link to="/Moviesss">Moviesss</Link>
        
        <span className="cart-icon">🛒</span>
      </div>
    </header>

    
	
  );
};
export default Navbar;

	