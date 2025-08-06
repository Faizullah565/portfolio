import React from 'react';
import '../styles/Hobbies.css';

const hobbies = [
  { icon: '📚', title: 'Reading' },
  { icon: '🎨', title: 'Drawing' },
  { icon: '🎮', title: 'Gaming' },
  { icon: '🚴‍♂️', title: 'Cycling' },
  { icon: '🌍', title: 'Traveling' },
];

const Hobbies = () => {
  return (
    <div className="hobbies-section">
      <h2>My Hobbies</h2>
      <div className="hobbies-list">
        {hobbies.map((hobby, index) => (
          <div className="hobby-item" key={index}>
            <span className="hobby-icon">{hobby.icon}</span>
            <span className="hobby-title">{hobby.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hobbies;
