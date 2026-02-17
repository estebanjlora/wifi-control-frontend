
// src/componentes/QRCodeGenerator.js
import React from 'react';
import { QRCodeCanvas } from 'qrcode.react';

function QRCodeGenerator({ value = 'https://ejemplo.com' }) {
  return (
    <>
      <h2>Generar QR</h2>
      <QRCodeCanvas value={value} size={200} />
      <p style={{ marginTop: 8 }}>Este QR apunta a: {value}</p>
    </>
  );
}

export default QRCodeGenerator;
