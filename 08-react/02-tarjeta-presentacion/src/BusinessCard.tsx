import React from 'react';
import './BusinessCard.css';

interface BusinessCardProps {
  firstName: string;
  lastName: string;
  profession: string;
  imageUrl: string;
  email: string;
  website: string;
}

export const BusinessCard: React.FC<BusinessCardProps> = ({
  firstName,
  lastName,
  profession,
  imageUrl,
  email,
  website,
}) => {
  return (
    <div className="business-card">
      <div className="card-header">
        <div className="avatar-wrapper">
          <img src={imageUrl} alt={`${firstName} ${lastName}`} className="avatar" />
        </div>
      </div>
      <div className="card-body">
        <h2 className="name">{firstName} <span className="last-name">{lastName}</span></h2>
        <p className="profession">{profession}</p>
        
        <div className="contact-info">
          <a href={`mailto:${email}`} className="contact-link">
            <span className="icon">✉️</span> {email}
          </a>
          <a href={website} target="_blank" rel="noopener noreferrer" className="contact-link">
            <span className="icon">🌐</span> {website.replace('https://', '')}
          </a>
        </div>
      </div>
    </div>
  );
};
