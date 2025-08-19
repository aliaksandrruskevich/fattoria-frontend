import React, { useState, useEffect } from 'react';

const Catalog = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Имитация данных для демонстрации
    const mockProperties = [
      {
        id: 1,
        title: "Прекрасная вилла в Тоскане",
        price: 850000,
        location: "Тоскана, Италия",
        image: "https://via.placeholder.com/300x200?text=Villa+1",
        bedrooms: 4,
        bathrooms: 3,
        area: 280
      },
      {
        id: 2,
        title: "Современный особняк",
        price: 1200000,
        location: "Флоренция, Италия",
        image: "https://via.placeholder.com/300x200?text=Villa+2",
        bedrooms: 5,
        bathrooms: 4,
        area: 350
      },
      {
        id: 3,
        title: "Историческая усадьба",
        price: 2100000,
        location: "Сиена, Италия",
        image: "https://via.placeholder.com/300x200?text=Villa+3",
        bedrooms: 6,
        bathrooms: 5,
        area: 450
      }
    ];

    setTimeout(() => {
      setProperties(mockProperties);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return <div>Загрузка...</div>;
  }

  return (
    <div>
      <h1>Каталог недвижимости</h1>
      <div className="catalog-grid">
        {properties.map(property => (
          <div key={property.id} className="property-card">
            <img src={property.image} alt={property.title} />
            <h3>{property.title}</h3>
            <p>Цена: €{property.price.toLocaleString()}</p>
            <p>Расположение: {property.location}</p>
            <p>{property.bedrooms} спален, {property.bathrooms} ванных, {property.area} м²</p>
            <a href={`/property/${property.id}`} className="btn">Подробнее</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Catalog;
