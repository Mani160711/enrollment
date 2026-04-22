import React, { use, useState } from 'react'
import Nav from '../components/Nav'
const AddStudent = () => {
    const [name,setName]=useState("")
    const [email,setEmail]=useState("")
    const [department,setDepartment]=useState("")
    const [course,setCourse]=useState("")
    console.log(name)
    console.log(email)
    console.log(department)
    console.log(course)
  return (
    <>
    <Nav  />
    <div id='formparent'>
    <center>
        
        <form action="">
            <h2>Student Registration</h2>
            <input type='text' placeholder='Enter name' required value={name} onChange={(e)=>{setName(e.target.value)}} /><br />
            <input type='text' placeholder='Enter Email' required value={email} onChange={(e)=>{setEmail(e.target.value)}} /><br />
            <input type='text' placeholder='Enter Department' required value={department} onChange={(e)=>{setDepartment(e.target.value)}} /><br/>
            <select name='course' value={course} required onChange={(e)=>{setCourse(e.target.value)}}>
                <option value={"JFS"}>JFS</option>
                
                <option value={"PFS"}>PFS</option>
                
                <option value={"MERN Stack"}>MERN Stack</option>
            </select>

        </form>
    </center>
    </div>
    </>
  )
}

export default AddStudent