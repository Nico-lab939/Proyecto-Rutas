import React from 'react';
import './Page.css';

const Servicios = () => {
  const servicios = [
    {
      id: 1,
      titulo: "Desarrollo Web",
      descripcion: "Creamos sitios web modernos y responsivos utilizando las últimas tecnologías.",
      caracteristicas: ["React", "Vue.js", "HTML5", "CSS3", "JavaScript"],
      precio: "Desde $500"
    },
    {
      id: 2,
      titulo: "Desarrollo Móvil",
      descripcion: "Aplicaciones móviles nativas e híbridas para iOS y Android.",
      caracteristicas: ["React Native", "Flutter", "Swift", "Kotlin"],
      precio: "Desde $800"
    },
    {
      id: 3,
      titulo: "E-commerce",
      descripcion: "Tiendas online completas con sistemas de pago integrados.",
      caracteristicas: ["Shopify", "WooCommerce", "Magento", "Stripe"],
      precio: "Desde $1200"
    },
    {
      id: 4,
      titulo: "Consultoría IT",
      descripcion: "Asesoramiento técnico para optimizar tu infraestructura digital.",
      caracteristicas: ["Cloud Computing", "DevOps", "Seguridad", "Escalabilidad"],
      precio: "Desde $200/hora"
    },
    {
      id: 5,
      titulo: "Diseño UX/UI",
      descripcion: "Diseño centrado en el usuario para mejorar la experiencia digital.",
      caracteristicas: ["Figma", "Adobe XD", "Prototipado", "User Research"],
      precio: "Desde $300"
    },
    {
      id: 6,
      titulo: "SEO & Marketing",
      descripcion: "Optimización para motores de búsqueda y estrategias de marketing digital.",
      caracteristicas: ["SEO", "SEM", "Analytics", "Redes Sociales"],
      precio: "Desde $400/mes"
    }
  ];

  return (
    <div className="page">
      <div className="page-container">
        <h1 className="page-title">Nuestros Servicios</h1>
        
        <div className="services-intro">
          <h2>Soluciones Digitales Completas</h2>
          <p>
            Ofrecemos una amplia gama de servicios tecnológicos para llevar tu negocio 
            al siguiente nivel. Desde desarrollo web hasta marketing digital, tenemos 
            la experiencia y las herramientas necesarias para tu éxito.
          </p>
        </div>

        <div className="services-grid">
          {servicios.map((servicio) => (
            <div key={servicio.id} className="service-card">
              <div className="service-header">
                <h3 className="service-title">{servicio.titulo}</h3>
                <span className="service-price">{servicio.precio}</span>
              </div>
              
              <p className="service-description">{servicio.descripcion}</p>
              
              <div className="service-features">
                <h4>Tecnologías:</h4>
                <ul>
                  {servicio.caracteristicas.map((caracteristica, index) => (
                    <li key={index}>{caracteristica}</li>
                  ))}
                </ul>
              </div>
              
              <button className="service-btn">
                Solicitar Información
              </button>
            </div>
          ))}
        </div>

        <div className="cta-section">
          <h2>¿Listo para comenzar tu proyecto?</h2>
          <p>Contacta con nosotros para una consulta gratuita y descubre cómo podemos ayudarte.</p>
          <button className="cta-btn">Contactar Ahora</button>
        </div>
      </div>
    </div>
  );
};

export default Servicios;
