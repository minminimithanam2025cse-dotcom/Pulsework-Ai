import React from 'react'
import { Link } from "react-router-dom";
 import PillNav from './PillNav';


function Header() {
  return (
    <>
    <div className='header'>

<PillNav
  
  items={[
    { label: 'Home', href: '/home' },
    { label: 'Recipes', href: '/recipes' },
    { label: 'Products', href: '/products' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Photos', href: '/photos' },
    { label: 'Profiles', href: '/profiles' },
    { label: 'Logout', href: '/' }
  ]}
  activeHref="/"
  itemStyle="pill"
  hoverEffect="fill"
  indicator="dot"
  layout="split"
  surface="glass"
  size="md"
  bounce={0.3}
  stretch={0.5}
  collapse="auto"
  intro
/>
    {/* <header>

        <ul>

        <li>
            <Link to="/home">Home</Link>
        </li> 

        <li>
            <Link to="/recipes">Recipes</Link>
        </li>

        <li>
            <Link to="/products">Products</Link>
        </li>

        <li>
            <Link to="/register">Register</Link>
        </li> 
         <li>
            <Link to="/gallery">Gallery</Link>
        </li>
        <li>
            <Link to="/photos">Photos</Link>
        </li>
        <li>
            <Link to="/profiles">Profiles</Link>
        </li>
        <li>
            <Link to="/">Logout</Link>
        </li> 

        <li>
            <Link to="/">Login</Link>
        </li>


        </ul>

    </header> */}

</div>
    </>
  )
}

export default Header