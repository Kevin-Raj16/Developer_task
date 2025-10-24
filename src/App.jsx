import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './Components/Header/Header.jsx';
import CardSection from './Components/Cards/Cards.jsx';


const App = () => {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<CardSection />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;
