import React,{useState} from 'react'
import axios from 'axios'
import { Bounce, toast,ToastContainer } from 'react-toastify';
import { Zoom } from 'react-toastify';

const CreateEmp = () => {
  let [ename,setEname]=useState("");
  let [email,setEmail]=useState("");
  let [designation,setDesignation]=useState("");

  let handleSubmit=e=>{
    e.preventDefault();

    if (!ename.trim()){
      toast.warn('🦄 Please Enter Valid Name!', {
         position: "top-left",
         autoClose: 5000,
         hideProgressBar: false,
         closeOnClick: false,
         pauseOnHover: true,
         draggable: true,
         progress: undefined,
         theme: "dark",
         transition: Zoom,
         });
         console.log("Ename is empty");
         return;
    }
    
    if (!email.trim()){
      toast.warn('🦄 Please Enter Valid email!', {
         position: "top-left",
         autoClose: 5000,
         hideProgressBar: false,
         closeOnClick: false,
         pauseOnHover: true,
         draggable: true,
         progress: undefined,
         theme: "dark",
         transition: Zoom,
         });
        console.log("Email is empty");
        return;
    }

    if (!designation.trim()){
      toast.warn('🦄 Please Enter Valid designation!', {
         position: "top-left",
         autoClose: 5000,
         hideProgressBar: false,
         closeOnClick: false,
         pauseOnHover: true,
         draggable: true,
         progress: undefined,
         theme: "dark",
         transition: Zoom,
         });
         console.log("Designation is empty");
         return;
    }
    
    let newEmployee={ename,email,designation};
    console.log(newEmployee);

    axios.post("http://localhost:4000/employees",newEmployee);
    toast.success('🦄 New Employee Added successfully😎!', {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Zoom,
        });
  };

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

      <ToastContainer
       position="top-left"
       autoClose={5000}
       hideProgressBar={false}
       newestOnTop={false}
       closeOnClick={false}
       rtl={false}
       pauseOnFocusLoss
       draggable
       pauseOnHover
       theme="dark"
       transition={Zoom}
      />

       <h2>Register Employee</h2>
       <form onSubmit={handleSubmit}>
         Name:
         <input 
            type="text"
            value={ename}
            onChange={e=>setEname(e.target.value)}
            required
          /> <br /> <br />

         Email:
         <input 
            type="text"
            value={email}
            onChange={e=>setEmail(e.target.value)}
            required
          /> <br /> <br />

        Designation:
         <input 
            type="text"
            value={designation}
            onChange={e=>setDesignation(e.target.value)}
            required
          /> <br /> <br />

          <button>Register</button>
       </form>
  </>)
}

export default CreateEmp;