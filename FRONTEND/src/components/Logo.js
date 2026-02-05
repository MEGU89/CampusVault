import React from 'react';

const Logo = ({ size = '80px', withText = false }) => {
  // Animation styles
  const animationStyles = `
    @keyframes float {
      0%, 100% {
        transform: translateY(0px);
      }
      50% {
        transform: translateY(-8px);
      }
    }
    
    @keyframes pulse-glow {
      0%, 100% {
        filter: drop-shadow(0 0 8px rgba(0, 172, 193, 0.4));
      }
      50% {
        filter: drop-shadow(0 0 16px rgba(0, 172, 193, 0.8));
      }
    }
    
    .logo-container {
      display: flex;
      align-items: center;
      gap: 12px;
      font-weight: bold;
    }

    .logo-circle-badge {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: 180px;
      height: 180px;
      border-radius: 50%;
      background: linear-gradient(135deg, rgba(0, 172, 193, 0.15) 0%, rgba(13, 71, 161, 0.15) 100%);
      border: 3px solid rgba(0, 172, 193, 0.3);
      box-shadow: 0 8px 32px rgba(0, 172, 193, 0.2);
      backdrop-filter: blur(10px);
      animation: float 3s ease-in-out infinite;
      gap: 8px;
    }
    
    .logo-image {
      animation: pulse-glow 2s ease-in-out infinite;
    }
    
    .logo-text {
      line-height: 1.1;
      animation: float 3s ease-in-out infinite;
    }

    .logo-badge-text {
      font-size: 12px;
      font-weight: 900;
      text-align: center;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      background: linear-gradient(135deg, #00ACC1, #00838F);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
  `;

  if (withText) {
    return (
      <>
        <style>{animationStyles}</style>
        <div className="logo-circle-badge">
          <img 
            src="/campusvault-logo.svg" 
            alt="Campus Vault" 
            className="logo-image"
            style={{
              height: '60px',
              width: '60px',
              filter: 'drop-shadow(0 0 8px rgba(0, 172, 193, 0.5))'
            }}
          />
          <div className="logo-badge-text">Campus Vault</div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{animationStyles}</style>
      <div className="logo-container" style={{ fontSize: size }}>
        <img 
          src="/campusvault-logo.svg" 
          alt="Campus Vault" 
          className="logo-image"
          style={{
            height: '2.5em',
            width: '2.5em',
            objectFit: 'contain',
            flexShrink: 0
          }}
        />
        <div className="logo-text" style={{ 
          display: 'flex', 
          flexDirection: 'column',
          color: '#ffffff',
          textShadow: '0 0 20px rgba(0, 172, 193, 0.6), 0 0 40px rgba(13, 71, 161, 0.4)'
        }}>
          <div style={{ 
            letterSpacing: '1.5px',
            fontSize: '1em',
            fontWeight: '800',
            lineHeight: '0.95'
          }}>
            Campus
          </div>
          <div style={{ 
            letterSpacing: '1.5px',
            fontSize: '1em',
            fontWeight: '800',
            lineHeight: '0.95'
          }}>
            Vault
          </div>
        </div>
      </div>
    </>
  );
};

export default Logo;
