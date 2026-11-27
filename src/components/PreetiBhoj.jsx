import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import paperTexture from '../assets/paper-texture.png';

const PreetiBhoj = () => {
    const { t, language } = useLanguage();

    const kudriMapUrl = "https://maps.google.com/?q=Kudri+Garautha+Jhansi+Uttar+Pradesh";

    return (
        <section className="section reveal" style={{ 
            backgroundColor: '#F9F7F2',
            padding: '100px 0',
            position: 'relative'
        }}>
            <div className="container" style={{ maxWidth: '1050px' }}>
                <div style={{
                    backgroundImage: `url(${paperTexture})`,
                    backgroundSize: 'cover',
                    backgroundColor: '#FFFDF9',
                    border: '2px solid rgba(197, 164, 109, 0.45)',
                    borderRadius: '40px',
                    padding: '60px 40px',
                    boxShadow: '0 30px 80px rgba(131, 93, 47, 0.1)',
                    textAlign: 'center',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    {/* Top Decorative Banner */}
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '12px',
                        background: 'rgba(197, 164, 109, 0.15)',
                        border: '1px solid rgba(197, 164, 109, 0.4)',
                        padding: '8px 25px',
                        borderRadius: '50px',
                        marginBottom: '30px'
                    }}>
                        <span style={{ color: 'var(--primary)', fontSize: '1.2rem' }}>✦</span>
                        <span style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.8rem',
                            fontWeight: 'bold',
                            letterSpacing: '3px',
                            textTransform: 'uppercase',
                            color: 'var(--primary)'
                        }}>
                            {language === 'hi' ? 'विशेष पावन निमंत्रण' : 'SPECIAL CEREMONIAL INVITATION'}
                        </span>
                        <span style={{ color: 'var(--primary)', fontSize: '1.2rem' }}>✦</span>
                    </div>

                    <h2 style={{
                        fontSize: 'clamp(2.8rem, 6vw, 4.8rem)',
                        color: 'var(--primary)',
                        fontFamily: 'var(--font-display)',
                        marginBottom: '15px'
                    }}>
                        {t('preetibhoj_title')}
                    </h2>

                    <p style={{
                        fontSize: '1.25rem',
                        fontFamily: 'var(--font-serif)',
                        color: 'var(--secondary)',
                        maxWidth: '750px',
                        margin: '0 auto 40px auto',
                        lineHeight: 1.8
                    }}>
                        {t('preetibhoj_desc')}
                    </p>

                    {/* Preeti Bhoj Highlights Grid */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                        gap: '25px',
                        maxWidth: '900px',
                        margin: '0 auto 40px auto',
                        textAlign: 'center'
                    }}>
                        {/* Date & Day */}
                        <div style={{
                            background: '#FFFFFF',
                            padding: '30px 20px',
                            borderRadius: '25px',
                            border: '1px solid rgba(197, 164, 109, 0.25)',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
                        }}>
                            <span style={{ fontSize: '2rem' }}>📅</span>
                            <h4 style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.75rem',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                color: 'var(--accent)',
                                fontWeight: 'bold',
                                margin: '15px 0 8px 0'
                            }}>
                                {language === 'hi' ? 'तिथि एवं दिन' : 'DATE & DAY'}
                            </h4>
                            <p style={{
                                fontFamily: 'var(--font-serif)',
                                fontSize: '1.3rem',
                                color: 'var(--primary)',
                                fontWeight: 'bold',
                                margin: 0
                            }}>
                                {t('preetibhoj_date')}
                            </p>
                        </div>

                        {/* Timing */}
                        <div style={{
                            background: '#FFFFFF',
                            padding: '30px 20px',
                            borderRadius: '25px',
                            border: '1px solid rgba(197, 164, 109, 0.25)',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
                        }}>
                            <span style={{ fontSize: '2rem' }}>⏰</span>
                            <h4 style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.75rem',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                color: 'var(--accent)',
                                fontWeight: 'bold',
                                margin: '15px 0 8px 0'
                            }}>
                                {language === 'hi' ? 'शुभ समय' : 'TIME'}
                            </h4>
                            <p style={{
                                fontFamily: 'var(--font-serif)',
                                fontSize: '1.25rem',
                                color: 'var(--primary)',
                                fontWeight: 'bold',
                                margin: 0
                            }}>
                                {t('preetibhoj_time')}
                            </p>
                        </div>

                        {/* Venue */}
                        <div style={{
                            background: '#FFFFFF',
                            padding: '30px 20px',
                            borderRadius: '25px',
                            border: '1px solid rgba(197, 164, 109, 0.25)',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
                        }}>
                            <span style={{ fontSize: '2rem' }}>📍</span>
                            <h4 style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.75rem',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                color: 'var(--accent)',
                                fontWeight: 'bold',
                                margin: '15px 0 8px 0'
                            }}>
                                {language === 'hi' ? 'भोज स्थल' : 'VENUE'}
                            </h4>
                            <p style={{
                                fontFamily: 'var(--font-serif)',
                                fontSize: '1.05rem',
                                color: 'var(--primary)',
                                fontWeight: '600',
                                margin: 0,
                                lineHeight: 1.5
                            }}>
                                {t('preetibhoj_venue')}
                            </p>
                        </div>
                    </div>

                    {/* Special Request Box */}
                    <div style={{
                        background: 'rgba(131, 93, 47, 0.06)',
                        border: '1px dashed var(--accent)',
                        borderRadius: '20px',
                        padding: '20px 30px',
                        maxWidth: '800px',
                        margin: '0 auto 35px auto'
                    }}>
                        <p style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.15rem',
                            color: 'var(--primary)',
                            margin: 0,
                            fontStyle: 'italic',
                            fontWeight: '600'
                        }}>
                            " {t('personal_request_text')} "
                        </p>
                    </div>

                    {/* Navigation Button */}
                    <a
                        href={kudriMapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '16px 36px',
                            background: 'var(--primary)',
                            color: '#FFFFFF',
                            borderRadius: '50px',
                            textDecoration: 'none',
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.8rem',
                            fontWeight: 'bold',
                            letterSpacing: '2px',
                            textTransform: 'uppercase',
                            boxShadow: '0 12px 30px rgba(131, 93, 47, 0.25)',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        <span>📍</span> {language === 'hi' ? 'कुदरी का मार्ग देखें (Google Maps)' : 'GET DIRECTIONS TO KUDRI'}
                    </a>
                </div>
            </div>
        </section>
    );
};

export default PreetiBhoj;
