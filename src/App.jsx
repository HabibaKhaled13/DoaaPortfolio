import './App.css'
import 'flowbite';
import Layout from "./Components/Layout/Layout"
import Home from "./Components/Home/Home"
import {  createHashRouter, RouterProvider } from 'react-router-dom'
import PortfolioContextProvider from '../Context/PortfolioContext';
import AllProjects from './Components/AllProjects/AllProjects';


function App() {

let router = createHashRouter ([{
  path: "", element: <Layout/> , children:[{
  index: true , element: <Home/>},{
path:"allprojects",element:<AllProjects/>}]}])
  return (
    <>
<PortfolioContextProvider>
<RouterProvider router={router} ></RouterProvider>
</PortfolioContextProvider>


    </>
  )
}

export default App
