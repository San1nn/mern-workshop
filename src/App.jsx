import React, { useState, useEffect } from "react";
import "./App.css";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Navbar from "./components/Navbar";
import { Routes ,Route} from "react-router-dom";
import GetTable from "./components/GetTable";
import StateChange from "./components/StateChange";
import Counter from "./components/Counter";
import Three from "./components/Three";
import Product from "./components/Product";

function App() {
 // const [count, setCount] = useState(() => 

  return (
    <>
  <Navbar/>
  <Routes>
    <Route path='/login' element={<Login/>}/>
    <Route path='/' element={<Signup/>}/>
    <Route path="/table" element={<GetTable/>}/> 
    <Route path="/State" element={<StateChange/>}/>
    <Route path="/count" element={<Counter/>}/>  
    <Route path="/three" element={<Three/>}/>
    <Route path="/product" element={<Product/>}/> 
   </Routes>
   
   </>
  )
}

export default App;