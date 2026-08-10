import axios from 'axios'
import React,{useEffect,useState} from 'react'
import { useParams } from 'react-router-dom'
import { NavLink} from 'react-router-dom'

const ViewSingle = () => {
  let [employee,setEmployee]=useState({
    id:"",
    ename:"",
    email:"",
    designation:"",
  });

  let {id}= useParams();
  console.log(id);

  useEffect(()=>{
    let getData=async()=>{
        let {data}=await axios.get(`http://localhost:4000/employees/${id}`);
        setEmployee(data);
    };
    getData();
  },[]);

  return(
    <center>
       <u>
        <h2>Employee Information</h2>
       </u>
       <h3>Emp Id:{employee.id}</h3>
       <h3>Emp Name:{employee.ename}</h3>
       <h3>Emp Email:{employee.email}</h3>
       <h3>Emp Designation:{employee.designation}</h3>
       <NavLink to="/viewall">
         <button>ViewAll</button>
       </NavLink>
    </center>
  );
 
}

export default ViewSingle;