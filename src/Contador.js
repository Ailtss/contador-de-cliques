import React, { useState } from 'react';
import './Contador.css';

const Contador = () => {
  const [count, setCount] = useState(0);

  const incrementarContador = () => {
    setCount(count + 1);
  };

  return (
    <div className="contador-container">
      <h1 className="contador-titulo">
        Contador: <span className="contador-valor">{count}</span>
      </h1>
      <button className="contador-botao" onClick={incrementarContador}>
        Clique aqui
      </button>
    </div>
  );
};

export default Contador;