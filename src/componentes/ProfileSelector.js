// src/componentes/ProfileSelector.js
import React from 'react';

function ProfileSelector({ value = 'open', onChange }) {
  return (
    <div>
      <h2>Perfil de navegación</h2>

      <select
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        style={{ padding: '8px', borderRadius: 8 }}
      >
        <option value="open">Acceso libre</option>
        <option value="restricted">Solo bancos (EC)</option>
      </select>

      <p style={{ marginTop: 8, color: 'var(--muted)' }}>
        Selecciona el perfil que aplicará al QR generado.
      </p>
    </div>
  );
}

export default ProfileSelector;
