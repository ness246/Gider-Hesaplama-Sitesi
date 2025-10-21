import React from 'react';

// Basit CSS 3D Dekorasyonlar Bileşeni
export default function ThreeDDecorations() {
  return (
    <div className="three-d-decorations">
      {/* CSS ile 3D Dekoratif Elementler */}
      <div className="decorative-elements">
        <div className="decorative-cube cube-1"></div>
        <div className="decorative-cube cube-2"></div>
        <div className="decorative-cube cube-3"></div>
        
        <div className="floating-icon icon-1">💎</div>
        <div className="floating-icon icon-2">📊</div>
        <div className="floating-icon icon-3">💰</div>
        <div className="floating-icon icon-4">📈</div>
        <div className="floating-icon icon-5">🏦</div>
        <div className="floating-icon icon-6">💵</div>
      </div>
      
      {/* Ek 3D Şekiller */}
      <div className="extra-shapes">
        <div className="shape-3d shape-pyramid"></div>
        <div className="shape-3d shape-cylinder"></div>
        <div className="shape-3d shape-cone"></div>
        <div className="shape-3d shape-diamond"></div>
      </div>
    </div>
  );
}
