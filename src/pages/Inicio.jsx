import React from 'react';
import './Page.css';

const Inicio = () => {
  return (
    <div className="page">
      <div className="page-container">
        <h1 className="page-title">Bienvenido a Mi Web</h1>
        <div className="hero-section">
          <h2>Tu destino digital</h2>
          <p className="hero-text">
            Somos una empresa dedicada a ofrecer soluciones digitales innovadoras 
            que transforman ideas en realidades tecnológicas exitosas.
          </p>
          <div className="features-grid">
            <div className="feature-card">
              <h3>🎯 Enfoque</h3>
              <p>Nos enfocamos en entender tus necesidades y crear soluciones personalizadas.</p>
            </div>
            <div className="feature-card">
              <h3>⚡ Rapidez</h3>
              <p>Desarrollamos proyectos eficientemente sin comprometer la calidad.</p>
            </div>
            <div className="feature-card">
              <h3>🔧 Soporte</h3>
              <p>Brindamos soporte continuo para asegurar el éxito de tu proyecto.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Inicio;
