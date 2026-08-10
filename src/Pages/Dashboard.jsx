import React from 'react'
import { NavLink,Outlet } from 'react-router-dom'

const Dashboard = () => {
  return (<>
     <nav
       style={{
        display:"flex",
        justifyContent:"space-between",
        alignItems:"center",
        backgroundColor:"#224ED5",
        color:"white",
       }}
     >
        <h2><i class="fa-solid fa-users"></i> Dashboard</h2>
        <div style={{ display:"flex",gap:"100px"}}>
            <NavLink to="viewall" style={{color:"white",textDecorationLine:"none"}}><i class="fa-regular fa-eye"></i> View All Employees</NavLink>
            <NavLink to="create-emp" style={{color:"white",textDecorationLine:"none"}}><i class="fa-solid fa-user-plus"></i> Create Employee</NavLink>
        </div>
     </nav> 

     <hr />
     <Outlet/>
  </>)
}

export default Dashboard