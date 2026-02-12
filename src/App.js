import React from "react";
import './App.css';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero'
import Service from './components/Services/Service';
function App() {
  
  return (
    <div className="App">
      <Navbar/>
      <Hero/>
      <Service/>
    </div>
  );
}

export default App;
