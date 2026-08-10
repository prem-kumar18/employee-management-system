import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom';

const ViewAll = () => {
  let [employees,setEmployees]=useState([]);
  console.log(employees);

  useEffect(()=>{
    let getData= async()=>{
        let {data}=await axios.get("http://localhost:4000/employees");
        setEmployees(data);
    };
    getData();
  },[]);

  return(<center>
    <h2 style={{color:"#002069"}}>Employees List</h2>

    <table border={"1px"} style={{height:"50%",width:"50%"}}>
       <thead>
          <tr style={{backgroundColor:"#1147B7",color:"white"}}>
            <th>Id</th>
            <th>Ename</th>
            <th>Email</th>
            <th>Designation</th>
            <th colSpan={3}>Options</th>
         </tr>
       </thead>
        
        <tbody >
          {employees.map((val,ind)=>{
          return(
          <tr key={ind}>
             <td>{val.id}</td>
             <td>{val.ename}</td>
             <td>{val.email}</td>
             <td>{val.designation}</td>
             <td>
              <NavLink to={"/view-single-emp/"+val.id}>
                <button style={{background:"#2672F9",color:"white"}}><i class="fa-regular fa-eye"></i> View</button>
              </NavLink>
             </td>
             <td>
              <NavLink to={"/update-emp/"+ val.id}>
                <button style={{backgroundColor:"#FDC10B"}}><i class="fa-solid fa-pencil"></i> Update</button>
              </NavLink>
             </td>
             <td>
              <button style={{backgroundColor:"#D8353A",color:"white"}} onClick={()=>{
                axios.delete("http://localhost:4000/employees/"+val.id);
                window.alert("Employee Details Deleted Succesfully!!!");
                location.assign("http://localhost:5173/viewall")
              }}><i class="fa-solid fa-trash"></i> Delete</button>
             </td>
          </tr>
          );      
        })}
        </tbody>
    </table>    
  </center>);
};


export default ViewAll