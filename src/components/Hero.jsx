import React from 'react';
import heroVideo from '../assets/hero-video-ref.mp4';
import { motion as Motion } from 'motion/react';
import { useLanguage } from '../hooks/useLanguage';

const Hero = () => {
    const { t, language } = useLanguage();

    return (
        <section className="section" style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            padding: 0
        }}>
            <div className="hero-video-container">
                <video
                    className="hero-video"
                    autoPlay
                    loop
                    muted
                    playsInline
                >
                    <source src={heroVideo} type="video/mp4" />
                </video>
            </div>

            <Motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                style={{ zIndex: 2, textAlign: 'center', color: '#fff', padding: '0 20px' }}
            >
                <div style={{
                    display: 'inline-block',
                    padding: '8px 24px',
                    borderRadius: '50px',
                    background: 'rgba(0, 0, 0, 0.35)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(197, 164, 109, 0.4)',
                    marginBottom: '25px'
                }}>
                    <p style={{
                        fontSize: '0.95rem',
                        letterSpacing: '4px',
                        color: '#FFE2A8',
                        fontFamily: 'var(--font-serif)',
                        fontWeight: '600',
                        margin: 0
                    }}>
                        ॥ श्री गणेशाय नमः ॥
                    </p>
                </div>

                <p style={{
                    fontSize: '1rem',
                    letterSpacing: '8px',
                    textTransform: 'uppercase',
                    marginBottom: '25px',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: '700',
                    color: '#FFFFFF',
                    textShadow: '0 2px 10px rgba(0,0,0,0.5)'
                }}>
                    {t('hero_wedding')}
                </p>

                <h1 style={{
                    fontSize: 'clamp(3.8rem, 11vw, 7.5rem)',
                    color: '#fff',
                    textShadow: '0 10px 40px rgba(0,0,0,0.4)',
                    lineHeight: '0.95',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '5px',
                    fontWeight: '300'
                }}>
                    <span>{language === 'hi' ? 'कुशाग्र' : 'Kushagra'}</span>
                    <span style={{ 
                        fontSize: '0.35em', 
                        opacity: 0.9, 
                        fontFamily: 'var(--font-serif)', 
                        fontStyle: 'italic', 
                        margin: '10px 0',
                        color: '#FFE2A8' 
                    }}>
                        {language === 'hi' ? 'संग' : '&'}
                    </span>
                    <span>{language === 'hi' ? 'महिमा' : 'Mahima'}</span>
                </h1>

                <p style={{
                    fontSize: '1rem',
                    letterSpacing: '4px',
                    fontFamily: 'var(--font-sans)',
                    color: '#F4ECE1',
                    marginTop: '20px',
                    textTransform: 'uppercase'
                }}>
                    {language === 'hi' ? 'तोमर एवं गौर परिवार' : 'Tomar & Gaur Family'}
                </p>

                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '25px',
                    marginTop: '25px'
                }}>
                    <div style={{ height: '1px', background: 'rgba(255,255,255,0.4)', width: '60px' }}></div>
                    <div style={{ fontSize: '0.9rem', color: '#FFE2A8' }}>✦</div>
                    <div style={{ height: '1px', background: 'rgba(255,255,255,0.4)', width: '60px' }}></div>
                </div>

                <p style={{
                    fontSize: '1.6rem',
                    fontFamily: 'var(--font-serif)',
                    marginTop: '20px',
                    color: '#FFFFFF',
                    letterSpacing: '4px',
                    fontWeight: '700',
                    textShadow: '0 2px 10px rgba(0,0,0,0.5)'
                }}>
                    {t('hero_date')}
                </p>
                <p style={{
                    fontSize: '1rem',
                    fontFamily: 'var(--font-serif)',
                    color: '#FFE2A8',
                    letterSpacing: '2px',
                    fontStyle: 'italic'
                }}>
                    Jhansi • Auraiya, Uttar Pradesh
                </p>
            </Motion.div>

            <Motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8, duration: 1 }}
                style={{
                    position: 'absolute',
                    bottom: '25px',
                    color: '#fff',
                    zIndex: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '2px',
                    pointerEvents: 'none',
                    userSelect: 'none'
                }}
            >
                <p style={{
                    fontSize: '0.65rem',
                    letterSpacing: '5px',
                    textTransform: 'uppercase',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 'bold',
                    opacity: 0.95
                }}>
                    SCROLL DOWN
                </p>
                <div style={{
                    fontSize: '1.2rem',
                    animation: 'bounce 2s infinite',
                    color: '#FFE2A8'
                }}>
                    ⌄
                </div>
            </Motion.div>

            <style>
                {`
          @keyframes bounce {
            0%, 20%, 50%, 80%, 100% {transform: translateY(0);}
            40% {transform: translateY(-8px);}
            60% {transform: translateY(-4px);}
          }
        `}
            </style>
        </section>
    );
};

export default Hero;
