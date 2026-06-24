import React, { useContext, useRef, useState } from "react";
import "./Navbar.css";
import logo from "../Assets/logo2.jpg";
import cart from "../Assets/cart2.png";
import { Link  } from "react-router-dom";
import { ShopContext } from "../../Context/ShopContext";
import nav_dropdown from '../Assets/drop_down.png'
const Navbar = () => {

  const [menu, setMenu] = useState("Shop")
  const {getTotalCartItem}=useContext(ShopContext)
const menuref = useRef()

const dropdown_toggle=(e)=>{
  menuref.current.classList.toggle('nav-menu-visible');
  e.target.classList.toggle('open');
}

  return (
    <div className="navbar">
      <div className="nav-logo">
        <img src={logo} alt="" />
        <p>T-SHIRTS STORE</p>
      </div>
      <img className="nav-dropdown" onClick={dropdown_toggle} src={nav_dropdown}/>
      <ul ref={menuref} className="nav-menu">
        <li onClick={()=>{setMenu("Shop")}}><Link style={{textDecoration:'none',color:'#626262'}} to='/'>Shop</Link> {menu==="Shop"?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("mens")}}><Link style={{textDecoration:'none',color:'#626262'}} to='/mens'>Mens</Link>{menu==="mens"?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("womens")}}><Link style={{textDecoration:'none',color:'#626262'}} to='/womens'>Womens</Link>{menu==="womens"?<hr/>:<></>}</li>
        {/* <li onClick={()=>{setMenu("kids")}}><Link style={{textDecoration:'none',color:'#626262'}} to='/kids'>Kids</Link>{menu==="kids"?<hr/>:<></>}</li> */}
      </ul>
      <div className="nav-login-cart">
        <Link to='/logIn'><button>login</button></Link>
        <Link to='/cart'><img src={cart} alt=""/></Link>
        <div className="nav-cart-count">{getTotalCartItem()}</div>
      </div>
    </div>
  );
};

export default Navbar;
