// src/pages/Dashboard.js
import React, { useState, useEffect } from 'react';
import '../styles/Dashboard.css';
import ProfileSelector from '../componentes/ProfileSelector';
import { createAccess, getQr, getAccesses, getLogs } from '../services/api';

function Dashboard() {
  const [profile, setProfile] = useState('restricted');
  const [duration, setDuration] = useState(10);

  const [qrImage, setQrImage] = useState('');
  const [error, setError] = useState('');

  const [accesses, setAccesses] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loadingLogs, setLoadingLogs] = useState(true);

  const loadAccesses = async () => {
    const result = await getAccesses();
    if (!result.success) {
      setError(result.message);
      return;
    }
    setAccesses(result.accesses);
  };

  const loadLogs = async () => {
    setLoadingLogs(true);

    const result = await getLogs();
    if (!result.success) {
      setError(result.message);
      setLoadingLogs(false);
      return;
    }

    setLogs(result.logs);
    setLoadingLogs(false);
  };

  useEffect(() => {
  loadAccesses();
  loadLogs();

  const interval = setInterval(() => {
    loadLogs();
    loadAccesses();
  }, 5000);

  return () => clearInterval(interval);
}, []);

  const handleGenerateQR = async () => {
    setError('');
    setQrImage('');

    const result = await createAccess({
      profile,
      duration_minutes: duration,
    });

    if (!result.success) {
      setError(result.message);
      return;
    }

    const qrResult = await getQr(result.id);

    if (!qrResult.success) {
      setError(qrResult.message);
      return;
    }

    setQrImage(qrResult.qr);

    loadAccesses();
    loadLogs();
  };

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p>Genera códigos QR y visualiza accesos y logs.</p>

      <div className="dashboard__grid">
        <section className="card">
          <h2>Generar QR</h2>

          <ProfileSelector
            value={profile}
            onChange={(next) => setProfile(next)}
          />

          <div className="dashboard__field">
            <label htmlFor="duration">Tiempo de navegación (minutos)</label>
            <select
              id="duration"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={15}>15</option>
              <option value={20}>20</option>
              <option value={30}>30</option>
            </select>
          </div>

          <div className="dashboard__actions">
            <button onClick={handleGenerateQR}>Generar QR</button>
          </div>

          {error ? <p style={{ color: 'red' }}>{error}</p> : null}

          {qrImage ? (
            <div className="dashboard__qr">
              <img src={qrImage} alt="QR Code" style={{ width: '250px' }} />
            </div>
          ) : null}
        </section>

        <section className="card">
          <h2>Accesos creados</h2>

          {accesses.length === 0 ? (
            <p>No hay accesos aún.</p>
          ) : (
            <ul>
              {accesses.map((a) => (
                <li key={a.id}>
                  <b>ID:</b> {a.id} | <b>Perfil:</b> {a.profile} |{' '}
                  <b>Expira:</b> {a.expires_at} | <b>Usado:</b>{' '}
                  {a.used ? 'Sí' : 'No'}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card">
          <h2>Logs de acceso</h2>

          {loadingLogs ? (
            <p>Cargando logs...</p>
          ) : logs.length === 0 ? (
            <p>No hay logs aún.</p>
          ) : (
            <ul>
              {logs.map((l) => (
                <li key={l.id}>
                  <b>Access ID:</b> {l.wifi_access_id} | <b>Fecha:</b>{' '}
                  {l.accessed_at}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

export default Dashboard;