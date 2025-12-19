import React from 'react';
import './SummaryCards.css';

const SummaryCards = ({ stats }) => {
  const cards = [
    {
      title: 'Total Complaints',
      value: stats.total || 0,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
        </svg>
      ),
      color: 'primary'
    },
    {
      title: 'Pending',
      value: stats.pending || 0,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z" />
        </svg>
      ),
      color: 'pending'
    },
    {
      title: 'In Progress',
      value: stats.inProgress || 0,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12,4V2A10,10 0 0,0 2,12H4A8,8 0 0,1 12,4Z" />
        </svg>
      ),
      color: 'progress'
    },
    {
      title: 'Resolved',
      value: stats.resolved || 0,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M11,16.5L18,9.5L16.59,8.09L11,13.67L7.91,10.59L6.5,12L11,16.5Z" />
        </svg>
      ),
      color: 'resolved'
    },
    {
      title: 'Closed',
      value: stats.closed || 0,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" />
        </svg>
      ),
      color: 'closed'
    }
  ];

  return (
    <div className="summary-cards">
      {cards.map((card, index) => (
        <div key={index} className={`summary-card card-${card.color}`}>
          <div className="card-icon">
            {card.icon}
          </div>
          <div className="card-content">
            <div className="card-value">{card.value}</div>
            <div className="card-title">{card.title}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;