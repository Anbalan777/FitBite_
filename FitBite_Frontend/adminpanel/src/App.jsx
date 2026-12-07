import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Sidebar from './components/Sidebar/Sidebar'
import AddFood from './pages/AddFood/AddFood'
import ListFood from './pages/ListFood/ListFood'
import Orders from './pages/Orders/Orders'
import Menubar from './components/Menubar/Menubar'
import {ToastContainer} from 'react-toastify'


const App = () => {
    const [sidebarOpen, setSidebarOpen] = React.useState(false);
    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    }
  return (
   <div          className={`d-flex ${sidebarOpen ? 'sb-sidenav-toggled' : ''}`} id="wrapper"data-bs-theme="dark">
    
              
               <Sidebar  setSidebarOpen={setSidebarOpen}/>  
            <div id="page-content-wrapper">
               <Menubar toggleSidebar={toggleSidebar} />
                  <ToastContainer theme="dark" />
           
                  
              
                <div className="container-fluid">
                   <Routes>

                    <Route path="/addfood" element={<AddFood />} />
                    
                    <Route path="/listfood" element={<ListFood />} />
                    <Route path="/orders" element={<Orders />} />
                    <Route path="/" element={<ListFood />} />
                   </Routes>
                </div>
            </div>
        </div>
  )
}

export default App
