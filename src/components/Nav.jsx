import React from 'react'
import { Link } from 'react-router-dom'
const Nav = () => {
  return (
    <nav>
        <div id='left'>
          <img src='https://pentagonspace.in/_nuxt/PentagonLogo.CLFPXG1l.png' height={"90px"} width={"120px"}/>
        </div>
        <div id='right'>
            <Link style={{ textDecoration: 'none' }} to={"/"}><h2>Home</h2></Link>
            <Link style={{ textDecoration: 'none' }} to={"/addstudent"}><h2>Add</h2></Link>
            <Link style={{ textDecoration: 'none' }} to={"/viewstudent"}><h2>View</h2></Link>
        </div>
    </nav>
  )
}

export default Nav