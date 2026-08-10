import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { Bounce,ToastContainer, toast } from 'react-toastify';
import { NavLink } from 'react-router-dom';

const UpdataEmp = () => {
    let [ename,setEname]=useState("");
    let [email,setEmail]=useState("");
    let [designation,setDesignation]=useState("");
    
    let{id}=useParams();

    let navigate= useNavigate()

    useEffect(()=>{
        let getData=async ()=>{
            let{data}=await axios.get("http://localhost:4000/employees/"+id);
            console.log(data);

            setEname(data.ename);
            setEmail(data.email);
            setDesignation(data.designation)
        };
        getData();
    },[]);

    let handleSubmit=e=>{
        e.preventDefault();
        console.log("form submitted");
        
        axios.put("http://localhost:4000/employees/"+id,{
            ename,
            email,
            designation,
        });

        toast.success('Updated Successfuly!', {
         position: "top-center",
         autoClose: 5000,
         hideProgressBar: false,
         closeOnClick: false,
         pauseOnHover: true,
         draggable: true,
         progress: undefined,
         theme: "light",
         transition: Bounce,
        });
        
        setTimeout(()=>{
           navigate("/viewall");
        },5000)
    }
  return (<>
    <ToastContainer
      position="top-center"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
      transition={Bounce}
    />

    <h2>Update Emp</h2>

    <form onSubmit={handleSubmit}>
        Name:
         <input
           type='text'
           value={ename}
           onChange={e =>setEname(e.target.value)}
         /> <br /> <br />

        Email:
         <input
           type='text'
           value={email}
           onChange={e =>setEmail(e.target.value)}
         /> <br /> <br />

        Designation:
         <input
           type='text'
           value={designation}
           onChange={e =>setDesignation(e.target.value)}
         />

         <br /> <br />

         <button>Update</button>
         <NavLink to="/viewall">
             <button>ViewAll</button>
         </NavLink>
    </form>
  </>)
}

export default UpdataEmp;