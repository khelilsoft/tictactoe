import React from 'react';

type Props = {
  value: 'X' | 'O' | null;
  onClick: () => void;
};

const Square: React.FC<Props> = ({ value, onClick }) => {
  return (
    <button onClick={onClick} aria-label="square" style={styles}>
      {value}
    </button>
  );
};

const styles: React.CSSProperties = {
  width: 72,
  height: 72,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 32,
  background: '#990909ff',
  border: '1px solid #010713ff',
  borderRadius: 6,
  cursor: 'pointer',
};

export default Square;