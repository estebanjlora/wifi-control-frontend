
// src/pages/Home.js
import React, { useState } from 'react';
import { login } from '../services/api'; // Implementaremos este método en el siguiente paso.
import '../styles/Home.css'; // Crearemos este CSS en un paso posterior (estilos separados).

function Home({ onAuthenticated }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    setError('');
    setSubmitting(true);
    try {
      // Llamada al backend (se implementará en services/api.js)
      // Debe devolver, por ejemplo, { success: true, token, user }
      const result = await login({ username, password });

      if (result?.success) {
        // Avisamos al contenedor que ya está autenticado
        onAuthenticated?.(result);
      } else {
        setError(result?.message || 'Credenciales inválidas.');
      }
    } catch (err) {
      setError('No se pudo iniciar sesión. Inténtalo nuevamente.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="home">
      <div className="home__card">
        <h1 className="home__title">Acceso administrador</h1>
        <p className="home__subtitle">
          Inicia sesión para administrar perfiles y configuraciones.
        </p>

        <form className="home__form" onSubmit={handleSubmit}>
          <div className="home__field">
            <label className="home__label" htmlFor="username">Usuario o correo</label>
            <input
              id="username"
              className="home__input"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="home__field">
            <label className="home__label" htmlFor="password">Contraseña</label>
            <input
              id="password"
              className="home__input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          {error ? <div className="home__error">{error}</div> : null}

          <button className="home__submit" type="submit" disabled={submitting}>
            {submitting ? 'Ingresando…' : 'Ingresar'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Home;