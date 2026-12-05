import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div>
      <nav>
        <Link to='/' >State</Link>
        <Link to='/Props'>Props </Link>
        <Link to='/Footer'>Footer</Link>
      </nav>

    </div>
  )
}


export default Navbar
