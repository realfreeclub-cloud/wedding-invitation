import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import weddingLogo from '../assets/wedding_logo.png';
import floral from '../assets/floral.png';

const Welcome = () => {
    const { t } = useLanguage();
    
    return (
        <section className="section" style={{ 
            backgroundColor: '#fff', 
            padding: '100px 0 80px 0', 
            overflow: 'hidden',
            position: 'relative'
        }}>
            <div className="container" style={{ maxWidth: '1100px' }}>
                <div className="reveal" style={{ 
                    textAlign: 'center', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center' 
                }}>
                    
                    {/* Wedding Crest Logo */}
                    <img 
                        src={weddingLogo} 
                        alt="Kushagra & Mahima Wedding Logo" 
                        style={{ 
                            width: '260px', 
                            maxWidth: '75%', 
                            display: 'block',
                            margin: '0 auto 10px auto',
                            mixBlendMode: 'multiply'
                        }} 
                    />

                    {/* Opening Religious Invocation Card */}
                    <div style={{
                        background: 'linear-gradient(135deg, #FFFDF8 0%, #F9F5EB 100%)',
                        border: '1px solid rgba(197, 164, 109, 0.35)',
                        borderRadius: '30px',
                        padding: '45px 30px',
                        boxShadow: '0 20px 60px rgba(131, 93, 47, 0.06)',
                        maxWidth: '900px',
                        width: '100%',
                        marginBottom: '40px',
                        position: 'relative'
                    }}>
                        <p style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.6rem',
                            fontWeight: 'bold',
                            color: 'var(--primary)',
                            marginBottom: '15px',
                            letterSpacing: '2px'
                        }}>
                            {t('welcome_title')}
                        </p>

                        {/* Sanskrit Shloka */}
                        <div style={{
                            fontSize: '1.25rem',
                            fontFamily: 'var(--font-serif)',
                            fontWeight: '600',
                            color: 'var(--primary)',
                            lineHeight: '1.8',
                            marginBottom: '20px',
                            whiteSpace: 'pre-line'
                        }}>
                            {t('ganesh_shloka')}
                        </div>

                        <div style={{
                            width: '80px',
                            height: '2px',
                            background: 'var(--accent)',
                            margin: '15px auto',
                            opacity: 0.5
                        }}></div>

                        {/* Divine Invocation Description */}
                        <p style={{
                            fontSize: '1.05rem',
                            color: 'var(--secondary)',
                            lineHeight: '1.8',
                            fontFamily: 'var(--font-serif)',
                            fontStyle: 'italic',
                            maxWidth: '780px',
                            margin: '0 auto 20px auto'
                        }}>
                            "{t('divine_blessing')}"
                        </p>

                        {/* Cordial Invitation Intro */}
                        <p style={{
                            fontSize: '1.15rem',
                            color: 'var(--primary)',
                            lineHeight: '1.8',
                            fontFamily: 'var(--font-serif)',
                            fontWeight: '500',
                            maxWidth: '820px',
                            margin: '0 auto'
                        }}>
                            {t('welcome_desc')}
                        </p>
                    </div>

                    {/* Personal Invitation Request Highlight Card */}
                    <div style={{
                        background: 'rgba(197, 164, 109, 0.1)',
                        borderLeft: '4px solid var(--accent)',
                        borderRadius: '0 20px 20px 0',
                        padding: '20px 30px',
                        maxWidth: '760px',
                        width: '100%',
                        textAlign: 'left',
                        marginBottom: '30px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '20px'
                    }}>
                        <span style={{ fontSize: '2rem' }}>💌</span>
                        <div>
                            <h4 style={{ 
                                fontFamily: 'var(--font-sans)', 
                                fontSize: '0.8rem', 
                                textTransform: 'uppercase', 
                                letterSpacing: '2px', 
                                color: 'var(--primary)', 
                                fontWeight: 'bold',
                                margin: '0 0 5px 0'
                            }}>
                                {t('personal_request_title')}
                            </h4>
                            <p style={{ 
                                fontFamily: 'var(--font-serif)', 
                                fontSize: '1.15rem', 
                                color: 'var(--secondary)', 
                                margin: 0,
                                fontStyle: 'italic',
                                fontWeight: '600'
                            }}>
                                "{t('personal_request_text')}"
                            </p>
                        </div>
                    </div>

                    <img 
                        src={floral} 
                        alt="" 
                        className="floating" 
                        style={{ width: '80px', marginTop: '10px', opacity: 0.7 }} 
                    />
                </div>
            </div>
        </section>
    );
};

export default Welcome;
