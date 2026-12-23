import React from 'react';
import styles from './Card.module.css';

export default function Card({
  children,
  className = '',
  radius = 'lg',
  variant = 'default',
  onClick,
  ...props
}) {
  const cardClasses = [
    styles.card,
    styles[`radius-${radius}`],
    styles[variant],
    onClick ? styles.clickable : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={cardClasses} onClick={onClick} {...props}>
      {children}
    </div>
  );
}
