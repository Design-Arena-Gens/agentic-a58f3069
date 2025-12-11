'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [babyAction, setBabyAction] = useState('lookingUp');
  const [catAction, setCatAction] = useState('lookingDown');
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate floating particles
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
    }));
    setParticles(newParticles);

    // Animation cycle
    const interval = setInterval(() => {
      const actions = ['lookingUp', 'lookingDown', 'surprised'];
      setBabyAction(actions[Math.floor(Math.random() * actions.length)]);
      setCatAction(actions[Math.floor(Math.random() * actions.length)]);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getBabyFace = () => {
    switch (babyAction) {
      case 'lookingUp':
        return { eyes: '• •', eyeY: -5, mouth: 'o', rotation: -10 };
      case 'lookingDown':
        return { eyes: '• •', eyeY: 5, mouth: '_', rotation: 10 };
      case 'surprised':
        return { eyes: '○ ○', eyeY: 0, mouth: 'O', rotation: 0 };
      default:
        return { eyes: '• •', eyeY: 0, mouth: 'o', rotation: 0 };
    }
  };

  const getCatFace = () => {
    switch (catAction) {
      case 'lookingUp':
        return { eyes: '◡ ◡', eyeY: -8, mouth: 'w', rotation: -8 };
      case 'lookingDown':
        return { eyes: '◡ ◡', eyeY: 8, mouth: '~', rotation: 8 };
      case 'surprised':
        return { eyes: '◉ ◉', eyeY: 0, mouth: 'W', rotation: 0 };
      default:
        return { eyes: '◡ ◡', eyeY: 0, mouth: 'w', rotation: 0 };
    }
  };

  const babyFace = getBabyFace();
  const catFace = getCatFace();

  return (
    <div style={styles.container}>
      {/* Background stars/particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            ...styles.particle,
            left: `${p.x}%`,
            top: `${p.y}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}

      {/* Tech panels */}
      <div style={{ ...styles.techPanel, top: '10%', left: '5%' }}>
        <div style={styles.screenLine} />
        <div style={{ ...styles.screenLine, animationDelay: '0.5s' }} />
        <div style={{ ...styles.screenLine, animationDelay: '1s' }} />
      </div>
      <div style={{ ...styles.techPanel, top: '10%', right: '5%' }}>
        <div style={styles.screenLine} />
        <div style={{ ...styles.screenLine, animationDelay: '0.3s' }} />
        <div style={{ ...styles.screenLine, animationDelay: '0.8s' }} />
      </div>
      <div style={{ ...styles.techPanel, bottom: '10%', left: '15%' }}>
        <div style={styles.screenLine} />
        <div style={{ ...styles.screenLine, animationDelay: '0.7s' }} />
      </div>

      {/* Metallic structures */}
      <div style={{ ...styles.metallicBar, top: '0', left: '20%' }} />
      <div style={{ ...styles.metallicBar, top: '0', right: '20%' }} />
      <div style={{ ...styles.metallicBar, bottom: '0', left: '40%', height: '30%' }} />

      {/* Giant Grey Cat */}
      <div style={{ ...styles.cat, transform: `rotate(${catFace.rotation}deg)` }}>
        {/* Cat ears */}
        <div style={{ ...styles.ear, left: '15%' }} />
        <div style={{ ...styles.ear, right: '15%' }} />

        {/* Cat head */}
        <div style={styles.catHead}>
          {/* Eyes */}
          <div style={{ ...styles.catEyes, transform: `translateY(${catFace.eyeY}px)` }}>
            <span style={styles.catEye}>{catFace.eyes.split(' ')[0]}</span>
            <span style={styles.catEye}>{catFace.eyes.split(' ')[1]}</span>
          </div>
          {/* Nose */}
          <div style={styles.catNose}>▼</div>
          {/* Mouth */}
          <div style={styles.catMouth}>{catFace.mouth}</div>
        </div>

        {/* Cat body */}
        <div style={styles.catBody}>
          <div style={styles.catStripe} />
          <div style={{ ...styles.catStripe, top: '35%' }} />
          <div style={{ ...styles.catStripe, top: '60%' }} />
        </div>

        {/* Cat tail */}
        <div style={styles.catTail} />
      </div>

      {/* Baby Man */}
      <div style={{ ...styles.baby, transform: `rotate(${babyFace.rotation}deg)` }}>
        {/* Head */}
        <div style={styles.babyHead}>
          {/* Hair */}
          <div style={styles.babyHair}>
            <span>❤</span><span>❤</span><span>❤</span>
          </div>
          {/* Eyes */}
          <div style={{ ...styles.babyEyes, transform: `translateY(${babyFace.eyeY}px)` }}>
            <span style={styles.babyEye}>{babyFace.eyes.split(' ')[0]}</span>
            <span style={styles.babyEye}>{babyFace.eyes.split(' ')[1]}</span>
          </div>
          {/* Nose */}
          <div style={styles.babyNose}>·</div>
          {/* Mouth */}
          <div style={styles.babyMouth}>{babyFace.mouth}</div>
        </div>

        {/* Body */}
        <div style={styles.babyBody}>
          <div style={styles.babyShirt}>👶</div>
        </div>

        {/* Arms */}
        <div style={styles.babyArm} />
        <div style={{ ...styles.babyArm, right: '-15px', left: 'auto' }} />
      </div>

      {/* Action labels */}
      <div style={styles.label}>
        Baby Man: <strong>{babyAction}</strong>
      </div>
      <div style={{ ...styles.label, bottom: '20px' }}>
        Giant Cat: <strong>{catAction}</strong>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }

        @keyframes glow {
          0%, 100% { box-shadow: 0 0 5px #00f3ff, 0 0 10px #00f3ff; }
          50% { box-shadow: 0 0 20px #00f3ff, 0 0 30px #00f3ff, 0 0 40px #00f3ff; }
        }

        @keyframes swing {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(15deg); }
          75% { transform: rotate(-15deg); }
        }

        @keyframes scan {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}

const styles = {
  container: {
    width: '100vw',
    height: '100vh',
    background: 'linear-gradient(180deg, #0a0e27 0%, #1a1f3a 50%, #0f1428 100%)',
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'monospace',
  },
  particle: {
    position: 'absolute',
    width: '3px',
    height: '3px',
    background: '#00f3ff',
    borderRadius: '50%',
    animation: 'pulse 2s infinite',
    boxShadow: '0 0 10px #00f3ff',
  },
  techPanel: {
    position: 'absolute',
    width: '150px',
    height: '100px',
    background: 'rgba(0, 243, 255, 0.1)',
    border: '2px solid #00f3ff',
    borderRadius: '8px',
    padding: '10px',
    animation: 'glow 2s infinite',
    backdropFilter: 'blur(5px)',
  },
  screenLine: {
    height: '8px',
    background: 'linear-gradient(90deg, transparent, #00f3ff, transparent)',
    marginBottom: '8px',
    borderRadius: '2px',
    animation: 'scan 2s infinite',
  },
  metallicBar: {
    position: 'absolute',
    width: '8px',
    height: '50%',
    background: 'linear-gradient(180deg, #4a5568, #718096, #4a5568)',
    boxShadow: '0 0 20px rgba(0, 243, 255, 0.3), inset 0 0 10px rgba(255, 255, 255, 0.1)',
  },
  cat: {
    position: 'absolute',
    right: '15%',
    top: '50%',
    transform: 'translateY(-50%)',
    transition: 'transform 0.5s ease-in-out',
    animation: 'float 4s ease-in-out infinite',
  },
  ear: {
    position: 'absolute',
    top: '-40px',
    width: '0',
    height: '0',
    borderLeft: '35px solid transparent',
    borderRight: '35px solid transparent',
    borderBottom: '60px solid #6b7280',
  },
  catHead: {
    width: '180px',
    height: '160px',
    background: 'linear-gradient(135deg, #9ca3af 0%, #6b7280 50%, #4b5563 100%)',
    borderRadius: '50% 50% 45% 45%',
    position: 'relative',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)',
    border: '3px solid #4b5563',
  },
  catEyes: {
    position: 'absolute',
    top: '50px',
    width: '100%',
    display: 'flex',
    justifyContent: 'space-around',
    padding: '0 30px',
    transition: 'transform 0.5s ease-in-out',
  },
  catEye: {
    fontSize: '32px',
    color: '#fbbf24',
    textShadow: '0 0 10px #fbbf24',
  },
  catNose: {
    position: 'absolute',
    top: '95px',
    left: '50%',
    transform: 'translateX(-50%)',
    fontSize: '16px',
    color: '#ec4899',
  },
  catMouth: {
    position: 'absolute',
    top: '110px',
    left: '50%',
    transform: 'translateX(-50%)',
    fontSize: '28px',
    color: '#1f2937',
    fontWeight: 'bold',
  },
  catBody: {
    width: '160px',
    height: '200px',
    background: 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)',
    borderRadius: '50% 50% 40% 40%',
    marginTop: '-20px',
    marginLeft: '10px',
    position: 'relative',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
  },
  catStripe: {
    position: 'absolute',
    width: '80%',
    height: '12px',
    background: '#4b5563',
    left: '10%',
    top: '20%',
    borderRadius: '6px',
  },
  catTail: {
    position: 'absolute',
    width: '140px',
    height: '30px',
    background: 'linear-gradient(90deg, #6b7280, #4b5563)',
    borderRadius: '50%',
    bottom: '80px',
    right: '-120px',
    transform: 'rotate(45deg)',
    animation: 'swing 2s ease-in-out infinite',
  },
  baby: {
    position: 'absolute',
    left: '20%',
    top: '60%',
    transform: 'translateY(-50%)',
    transition: 'transform 0.5s ease-in-out',
    animation: 'float 3s ease-in-out infinite',
    animationDelay: '0.5s',
  },
  babyHead: {
    width: '100px',
    height: '100px',
    background: 'linear-gradient(135deg, #fcd34d 0%, #fbbf24 50%, #f59e0b 100%)',
    borderRadius: '50%',
    position: 'relative',
    boxShadow: '0 5px 20px rgba(0, 0, 0, 0.3)',
    border: '2px solid #f59e0b',
  },
  babyHair: {
    position: 'absolute',
    top: '-5px',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    gap: '5px',
    fontSize: '14px',
    color: '#7c3aed',
  },
  babyEyes: {
    position: 'absolute',
    top: '30px',
    width: '100%',
    display: 'flex',
    justifyContent: 'space-around',
    padding: '0 20px',
    transition: 'transform 0.5s ease-in-out',
  },
  babyEye: {
    fontSize: '20px',
    color: '#1f2937',
  },
  babyNose: {
    position: 'absolute',
    top: '58px',
    left: '50%',
    transform: 'translateX(-50%)',
    fontSize: '12px',
    color: '#f97316',
  },
  babyMouth: {
    position: 'absolute',
    top: '68px',
    left: '50%',
    transform: 'translateX(-50%)',
    fontSize: '20px',
    color: '#1f2937',
    fontWeight: 'bold',
  },
  babyBody: {
    width: '80px',
    height: '100px',
    background: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)',
    borderRadius: '40% 40% 30% 30%',
    marginTop: '-10px',
    marginLeft: '10px',
    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  babyShirt: {
    fontSize: '28px',
  },
  babyArm: {
    position: 'absolute',
    width: '20px',
    height: '60px',
    background: 'linear-gradient(180deg, #fcd34d, #fbbf24)',
    borderRadius: '10px',
    top: '105px',
    left: '-15px',
    boxShadow: '0 3px 10px rgba(0, 0, 0, 0.2)',
  },
  label: {
    position: 'absolute',
    top: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    color: '#00f3ff',
    fontSize: '18px',
    background: 'rgba(0, 0, 0, 0.6)',
    padding: '10px 20px',
    borderRadius: '8px',
    border: '1px solid #00f3ff',
    textShadow: '0 0 10px #00f3ff',
    backdropFilter: 'blur(5px)',
    zIndex: 1000,
  },
};
