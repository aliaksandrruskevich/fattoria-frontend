import React from 'react';
import './StaticPages.css';

const Partners = () => {
  const partners = [
    {
      name: 'Беларусбанк',
      description: 'Официальный банковский партнер для ипотечного кредитования',
      logo: '🏦'
    },
    {
      name: 'Белгосстрах',
      description: 'Партнер по страхованию недвижимости и жизни',
      logo: '🛡️'
    },
    {
      name: 'Минская городская администрация',
      description: 'Официальный партнер по вопросам недвижимости',
      logo: '🏛️'
    },
    {
      name: 'Белорусская гильдия риэлторов',
      description: 'Членство в профессиональной организации',
      logo: '🏠'
    }
  ];

  return (
    <div className="static-page">
      <div className="container">
        <h1>Наши партнеры</h1>
        <div className="content">
          <p>Мы сотрудничаем с ведущими организациями в сфере недвижимости и финансов.</p>
          
          <div className="partners-grid">
            {partners.map((partner, index) => (
              <div key={index} className="partner-card">
                <div className="partner-logo">{partner.logo}</div>
                <h3>{partner.name}</h3>
                <p>{partner.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Partners;
