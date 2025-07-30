import React from 'react';
import Navbar from './Components/Navbar/Navbar';
import Home from './Components/Home/Home';
import About from './Components/About/About';
import Publication from './Components/Publications/Publications';
import ImportantDates from './Components/ImpDates/ImpDates';
import Footer from './Components/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Home />
      <About />
      <Publication />
      <ImportantDates />
      <Footer />
    </div>
  );
}

export default App;