import React from 'react'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Dashboard from './Pages/Dashboard';
import ViewAll from './Pages/ViewAll';
import CreateEmp from './Pages/CreateEmp';
import ViewSingle from './Pages/ViewSingle';
import UpdataEmp from './Pages/UpdataEmp';

const App = () => {
  let routes=createBrowserRouter([
     {
       path:"/",
       element:<Dashboard/>,
       children:[
        {path:"viewall",element:<ViewAll/>},
        {path:"create-emp",element:<CreateEmp/>},
        {path:"view-single-emp/:id",element:<ViewSingle/>},
        {path:"update-emp/:id",element:<UpdataEmp/>}
       ],
     },
  ],{
      basename: "/employee-management-system",
    });

  return <RouterProvider router={routes}/>
}

export default App