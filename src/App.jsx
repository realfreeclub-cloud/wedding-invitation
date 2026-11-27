import React, { useEffect, useState } from 'react';
import './App.css';
import Hero from './components/Hero';
import Welcome from './components/Welcome';
import Timeline from './components/Timeline';
import Venue from './components/Venue';
import DressCode from './components/DressCode';
import RSVP from './components/RSVP';
import Envelope from './components/Envelope';
import Countdown from './components/Countdown';
import ImageSlider from './components/ImageSlider';
import InvitationDetail from './components/InvitationDetail';
import PreetiBhoj from './components/PreetiBhoj';
import BalManuhar from './components/BalManuhar';
import FamilySection from './components/FamilySection';
import LanguageSwitcher from './components/LanguageSwitcher';
import floral from './assets/floral.png';
import paperTexture from './assets/paper-texture.png';
import weddingLogo from './assets/wedding_logo.png';
import weddingMusic from './assets/wedding-music.mp3';
import { useLanguage } from './hooks/useLanguage';

// Generated once at module level — no impure calls during render
const PETALS = [...Array(15)].map((_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: `${Math.random() * 10}s`,
  scale: 0.5 + Math.random()
}));

// Create audio instance once at module level
const weddingAudio = new Audio(weddingMusic);
weddingAudio.loop = true;

function App() {
  const { language } = useLanguage();
  const [showInvitation, setShowInvitation] = useState(() => {
    return localStorage.getItem('invitation_opened') === 'true';
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const audio = weddingAudio;
  const petals = PETALS;

  useEffect(() => {
    if (showInvitation) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      }, { threshold: 0.1 });

      document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

      return () => observer.disconnect();
    }
  }, [showInvitation]);

  useEffect(() => {
    return () => {
      audio.pause();
    };
  }, [audio]);

  const toggleMusic = () => {
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(e => console.log("Audio play failed:", e));
    }
    setIsPlaying(!isPlaying);
  };

  const handleOpenInvitation = () => {
    localStorage.setItem('invitation_opened', 'true');
    setShowInvitation(true);
    audio.play().catch(e => console.log("Auto-play blocked:", e));
    setIsPlaying(true);
    window.scrollTo(0, 0);
  };

  return (
    <div className="app">
      {!showInvitation && <Envelope onOpen={handleOpenInvitation} />}

      {/* Floating Language Switcher at Top Right */}
      <LanguageSwitcher show={showInvitation} />

      <div className="background-overlay">
        <div className="watercolor-spot spot1"></div>
        <div className="watercolor-spot spot2"></div>
      </div>

      <div className="petals-container" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 10 }}>
        {petals.map((petal) => (
          <div
            key={petal.id}
            className="floating-petal"
            style={{
              left: petal.left,
              animationDelay: petal.delay,
              transform: `scale(${petal.scale})`
            }}
          />
        ))}
      </div>

      {/* Floating Music Toggle Button */}
      <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 300, visibility: showInvitation ? 'visible' : 'hidden' }}>
        <button 
          onClick={toggleMusic}
          aria-label="Toggle Music"
          style={{
            width: '52px',
            height: '52px',
            borderRadius: '50%',
            background: 'white',
            border: '2px solid rgba(197, 164, 109, 0.4)',
            boxShadow: '0 6px 20px rgba(0,0,0,0.12)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            cursor: 'pointer',
            color: 'var(--primary)',
            transition: 'all 0.3s ease'
          }}
        >
          <span style={{ fontSize: '1.3rem' }}>{isPlaying ? '🔊' : '🔇'}</span>
        </button>
      </div>

      <div style={{ visibility: showInvitation ? 'visible' : 'hidden', opacity: showInvitation ? 1 : 0, transition: 'opacity 1s ease-in' }}>
        <Hero />
        <Countdown />
        <Welcome />
        <ImageSlider />
        <InvitationDetail />
        <PreetiBhoj />
        <Timeline />
        <BalManuhar />
        <Venue />
        <FamilySection />
        <DressCode />
        <RSVP />

        {/* Grand Royal Footer */}
        <footer className="footer-section" style={{ 
          backgroundImage: `url(${paperTexture})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundColor: '#FDFBF7',
          padding: '100px 0 60px 0',
          position: 'relative',
          overflow: 'hidden',
          borderTop: '2px solid rgba(197, 164, 109, 0.25)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center'
        }}>
          <img src={floral} alt="" style={{ 
            position: 'absolute', 
            top: '-20px', 
            left: '-20px', 
            width: '220px', 
            opacity: 0.05, 
            transform: 'rotate(-15deg)',
            pointerEvents: 'none'
          }} />
          <img src={floral} alt="" style={{ 
            position: 'absolute', 
            top: '-20px', 
            right: '-20px', 
            width: '220px', 
            opacity: 0.05, 
            transform: 'rotate(15deg) scaleX(-1)',
            pointerEvents: 'none'
          }} />

          <div className="container" style={{ position: 'relative', zIndex: 2, maxWidth: '900px' }}>
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center',
              gap: '15px' 
            }}>
              {/* Wedding Emblem Logo */}
              <div style={{ marginBottom: '10px' }}>
                <img 
                  src={weddingLogo} 
                  alt="Kushagra & Mahima Wedding Logo" 
                  style={{ 
                    width: '280px', 
                    maxWidth: '80%', 
                    opacity: 0.95,
                    mixBlendMode: 'multiply'
                  }} 
                />
              </div>

              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
                color: 'var(--primary)',
                margin: '5px 0'
              }}>
                {language === 'hi' ? 'कुशाग्र संग महिमा' : 'Kushagra & Mahima'}
              </h3>

              {/* Shloka */}
              <p style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.1rem',
                color: 'var(--primary)',
                fontWeight: 'bold',
                fontStyle: 'italic',
                maxWidth: '650px',
                margin: '0 auto'
              }}>
                ॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥
              </p>

              {/* Personal Invitation Request in footer */}
              <div style={{
                background: 'rgba(197, 164, 109, 0.12)',
                border: '1px solid rgba(197, 164, 109, 0.3)',
                borderRadius: '50px',
                padding: '12px 30px',
                marginTop: '15px'
              }}>
                <p style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1rem',
                  color: 'var(--primary)',
                  fontWeight: '600',
                  margin: 0,
                  fontStyle: 'italic'
                }}>
                  💌 {language === 'hi'
                    ? 'कृपया इस निमंत्रण पत्र को परिवार का व्यक्तिगत निमंत्रण स्वीकार करें।'
                    : 'Kindly consider this invitation card as a personal invitation from our family.'}
                </p>
              </div>

              {/* Date & Locations */}
              <p style={{ 
                fontFamily: 'var(--font-sans)', 
                fontWeight: '700', 
                fontSize: '1.25rem', 
                color: '#C5A46D', 
                marginTop: '20px',
                letterSpacing: '3px'
              }}>
                7 - 9 DECEMBER 2026
              </p>
              <p style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.05rem',
                color: 'var(--secondary)',
                margin: 0
              }}>
                Kudri, Garautha, Jhansi • Dibiyapur, Auraiya, Uttar Pradesh
              </p>

              {/* Credit */}
              <p style={{ 
                fontFamily: 'var(--font-serif)', 
                fontSize: '0.95rem', 
                color: '#9E896A', 
                marginTop: '45px',
                opacity: 0.85
              }}>
                Made with love by <a href="#" style={{ color: '#9E896A', textDecoration: 'underline', fontWeight: 'bold' }}>Lotus Loop Media Solutions</a>
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
