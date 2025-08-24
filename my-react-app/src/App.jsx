
import React from 'react';
import './assets/css/styles/tour_detail.min.ec7d16f33b.css';
import './assets/css/styles/tour.min.93afbe8755.css';

import { Routes, Route } from "react-router-dom";
import MetaTags from './components/metatag/MetaTags';
import Header from './components/header.jsx';
import Footer from './components/footer.jsx';
import Detail from './components/detail.jsx';
import BodyMain from './components/bodymain.jsx';
import Whatsapp from './components/whatsapp.jsx';

function App() {
  return (
    <div className="app">
      <MetaTags />
      <Header />
      <Routes>
        <Route path="/" element={<BodyMain />} />
        <Route path="/detail" element={<Detail />} />
      </Routes>
      <Footer />
      <Whatsapp />
    </div>
  );
}

export default App;
