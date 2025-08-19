import React from 'react';
import './StaticPages.css';

const Employees = () => {
  const employees = [
    {
      name: 'Иванов Иван Иванович',
      position: 'Генеральный директор',
      experience: '15 лет в недвижимости',
      phone: '+375 (29) 123-45-67',
      email: 'ivanov@fattoria.by'
    },
    {
      name: 'Петрова Мария Сергеевна',
      position: 'Главный риэлтор',
      experience: '12 лет в недвижимости',
      phone: '+375 (29) 234-56-78',
      email: 'petrova@fattoria.by'
    },
    {
      name: 'Сидоров Алексей Петрович',
      position: 'Старший риэлтор',
      experience: '10 лет в недвижимости',
      phone: '+375 (29) 345-67-89',
      email: 'sidorov@fattoria.by'
    },
    {
      name: 'Козлова Анна Владимировна',
      position: 'Юрист',
      experience: '8 лет в недвижимости',
      phone: '+375 (29) 456-78-90',
      email: 'kozlova@fattoria.by'
    }
  ];

  return (
    <div className="static-page">
      <div className="container">
        <h1>Наши сотрудники</h1>
        <div className="content">
          <p>Наша команда состоит из высококвалифицированных специалистов с многолетним опытом работы в сфере недвижимости.</p>
          
          <div className="employees-grid">
            {employees.map((employee, index) => (
              <div key={index} className="employee-card">
                <h3>{employee.name}</h3>
                <p><strong>Должность:</strong> {employee.position}</p>
                <p><strong>Опыт:</strong> {employee.experience}</p>
                <p><strong>Телефон:</strong> <a href={`tel:${employee.phone}`}>{employee.phone}</a></p>
                <p><strong>Email:</strong> <a href={`mailto:${employee.email}`}>{employee.email}</a></p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Employees;
