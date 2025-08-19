import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main style={{ minHeight: 'calc(100vh - 120px)', padding: '20px' }}>
        <Home />
      </main>
      <Footer />
    </div>
  );
}

export default App;
