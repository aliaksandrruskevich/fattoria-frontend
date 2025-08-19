import React from 'react';

const Header = () => {
  return (
    <header style={{ backgroundColor: '#282c34', padding: '20px', color: 'white' }}>
      <h1>Fattoria</h1>
      <nav>
        <a href="/" style={{ color: 'white', margin: '0 10px' }}>Главная</a>
        <a href="/catalog" style={{ color: 'white', margin: '0 10px' }}>Каталог</a>
        <a href="/about" style={{ color: 'white', margin: '0 10px' }}>О нас</a>
        <a href="/contacts" style={{ color: 'white', margin: '0 10px' }}>Контакты</a>
      </nav>
    </header>
  );
};

export default Header;
