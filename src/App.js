import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  // Slider de anúncios
  const anuncios = [
    'Anuncie sua marca aqui!',
    'Patrocine o ACHEI e ganhe visibilidade!',
    'Seu anúncio pode estar aqui!'
  ];
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setSlide((prev) => (prev + 1) % anuncios.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  const [email, setEmail] = useState('');
  const [numero, setNumero] = useState('');
  const [localizacao, setLocalizacao] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErro('');
    setLocalizacao(null);
    // Tenta obter localização real do navegador
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const latitude = position.coords.latitude;
          const longitude = position.coords.longitude;
          const timestamp = new Date(position.timestamp).toLocaleString('pt-BR');
          setLocalizacao({ latitude, longitude, timestamp });
          setLoading(false);
        },
        (error) => {
          setErro('Permissão de localização negada ou erro ao obter localização.');
          setLoading(false);
        }
      );
    } else {
      setErro('Geolocalização não suportada pelo navegador.');
      setLoading(false);
    }
  };

  return (
    <>
      <div className="anuncio-slider">
        <span>{anuncios[slide]}</span>
      </div>
      <div className="container">
        <h1>ACHEI - Localizador de Celular</h1>
      <form onSubmit={handleSubmit} className="rastreamento-form">
        <input
          type="email"
          placeholder="E-mail do aparelho"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="tel"
          placeholder="Número do celular"
          value={numero}
          onChange={e => setNumero(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Localizando...' : 'Rastrear'}
        </button>
      </form>
      {erro && <div className="erro">{erro}</div>}
      {localizacao && (
        <div className="resultado">
          <h2>Localização encontrada:</h2>
          <p><b>Latitude:</b> {localizacao.latitude}</p>
          <p><b>Longitude:</b> {localizacao.longitude}</p>
          <p><b>Última atualização:</b> {localizacao.timestamp}</p>
          <div style={{ height: '300px', width: '100%', marginTop: 16 }}>
            <iframe
              title="Mapa"
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0, borderRadius: 8 }}
              src={`https://www.google.com/maps?q=${localizacao.latitude},${localizacao.longitude}&z=16&output=embed`}
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
      </div>
    </>
  );
}

export default App;
