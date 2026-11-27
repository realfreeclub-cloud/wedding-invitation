import React from 'react';
import { useLanguage } from '../hooks/useLanguage';

const Venue = () => {
    const { t, language } = useLanguage();

    const dibiyapurMapUrl = "https://maps.google.com/?q=Royal+Garden+Indra+Nagar+Dibiyapur+Auraiya+Uttar+Pradesh";
    const kudriMapUrl = "https://maps.google.com/?q=Kudri+Garautha+Jhansi+Uttar+Pradesh";

    return (
        <section className="section" style={{
            backgroundColor: '#C5A46D',
            padding: '110px 0',
            color: '#fff'
        }}>
            <div className="container" style={{ maxWidth: '1050px' }}>
                <div className="reveal" style={{ marginBottom: '50px', textAlign: 'center' }}>
                    <h2 style={{
                        fontSize: 'clamp(3rem, 7vw, 5.5rem)',
                        marginBottom: '10px',
                        color: '#fff',
                        fontFamily: 'var(--font-display)'
                    }}>
                        {t('venue_title')}
                    </h2>
                    <p style={{
                        fontSize: '1.1rem',
                        color: '#FFF8EC',
                        marginBottom: '10px',
                        textTransform: 'uppercase',
                        letterSpacing: '3px',
                        fontWeight: '600'
                    }}>
                        {t('venue_subtitle')}
                    </p>
                </div>

                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '40px'
                }}>
                    {/* Main Wedding Ceremony Venue Card */}
                    <div className="reveal" style={{
                        backgroundColor: '#fff',
                        borderRadius: '35px',
                        padding: '45px 35px',
                        boxShadow: '0 30px 70px rgba(0,0,0,0.18)',
                        textAlign: 'center',
                        color: 'var(--text-dark)'
                    }}>
                        <div style={{
                            display: 'inline-block',
                            padding: '6px 22px',
                            background: 'var(--primary)',
                            color: 'white',
                            borderRadius: '50px',
                            fontSize: '0.75rem',
                            fontFamily: 'var(--font-sans)',
                            fontWeight: 'bold',
                            letterSpacing: '2px',
                            textTransform: 'uppercase',
                            marginBottom: '20px'
                        }}>
                            👑 {language === 'hi' ? 'मुख्य विवाह स्थल' : 'MAIN WEDDING VENUE'}
                        </div>

                        <h3 style={{
                            fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                            color: 'var(--primary)',
                            fontFamily: 'var(--font-display)',
                            marginBottom: '10px'
                        }}>
                            Royal Garden
                        </h3>
                        <p style={{
                            fontSize: '1rem',
                            color: 'var(--accent)',
                            letterSpacing: '2px',
                            textTransform: 'uppercase',
                            fontWeight: 'bold',
                            marginBottom: '25px'
                        }}>
                            9 December 2026 • {language === 'hi' ? 'विवाह संस्कार एवं बारात आगमन' : 'VIVAH SANSKAR & CEREMONY'}
                        </p>

                        <div style={{ height: '1px', background: '#f0e6d6', width: '80%', margin: '0 auto 25px auto' }}></div>

                        <div style={{ marginBottom: '30px' }}>
                            <p style={{ fontSize: '1.4rem', color: 'var(--primary)', fontWeight: 'bold', fontFamily: 'var(--font-serif)', margin: 0 }}>
                                Indra Nagar, Dibiyapur, Auraiya
                            </p>
                            <p style={{ fontSize: '1.05rem', color: '#666', marginTop: '5px' }}>
                                Uttar Pradesh, India
                            </p>
                        </div>

                        {/* Interactive Google Map iframe */}
                        <div style={{
                            width: '100%',
                            height: '340px',
                            borderRadius: '20px',
                            overflow: 'hidden',
                            border: '1px solid #ebd9c0',
                            marginBottom: '30px',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.06)'
                        }}>
                            <iframe
                                src="https://maps.google.com/maps?q=Royal+Garden+Indra+Nagar+Dibiyapur+Auraiya+Uttar+Pradesh&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                title="Royal Garden Dibiyapur Location Map"
                            ></iframe>
                        </div>

                        <a
                            href={dibiyapurMapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '10px',
                                background: 'var(--primary)',
                                color: '#fff',
                                textDecoration: 'none',
                                padding: '15px 36px',
                                borderRadius: '50px',
                                fontSize: '0.8rem',
                                fontWeight: 'bold',
                                textTransform: 'uppercase',
                                letterSpacing: '2px',
                                boxShadow: '0 10px 25px rgba(131, 93, 47, 0.25)',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            <span>📍</span> {language === 'hi' ? 'गूगल मैप में रॉयल गार्डन देखें' : 'OPEN ROYAL GARDEN IN MAPS'}
                        </a>
                    </div>

                    {/* Preeti Bhoj Venue Card */}
                    <div className="reveal" style={{
                        backgroundColor: '#FFFDF9',
                        borderRadius: '35px',
                        padding: '40px 35px',
                        boxShadow: '0 25px 60px rgba(0,0,0,0.12)',
                        textAlign: 'center',
                        color: 'var(--text-dark)',
                        border: '2px solid rgba(255, 255, 255, 0.4)'
                    }}>
                        <div style={{
                            display: 'inline-block',
                            padding: '6px 22px',
                            background: 'var(--accent)',
                            color: 'white',
                            borderRadius: '50px',
                            fontSize: '0.75rem',
                            fontFamily: 'var(--font-sans)',
                            fontWeight: 'bold',
                            letterSpacing: '2px',
                            textTransform: 'uppercase',
                            marginBottom: '15px'
                        }}>
                            🍽️ {language === 'hi' ? 'मंडप एवं प्रीतिभोज स्थल' : 'MANDAP & PREETI BHOJ VENUE'}
                        </div>

                        <h3 style={{
                            fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)',
                            color: 'var(--primary)',
                            fontFamily: 'var(--font-display)',
                            marginBottom: '10px'
                        }}>
                            {language === 'hi' ? 'तोमर निवास, कुदरी' : 'Tomar Royal Residence, Kudri'}
                        </h3>
                        <p style={{
                            fontSize: '0.95rem',
                            color: 'var(--accent)',
                            letterSpacing: '2px',
                            textTransform: 'uppercase',
                            fontWeight: 'bold',
                            marginBottom: '20px'
                        }}>
                            7 December 2026 • 4:00 PM Onwards
                        </p>

                        <p style={{ fontSize: '1.25rem', color: 'var(--primary)', fontWeight: 'bold', fontFamily: 'var(--font-serif)', margin: '0 0 5px 0' }}>
                            Village & Post Kudri, Tehsil Garautha
                        </p>
                        <p style={{ fontSize: '1rem', color: '#666', marginBottom: '25px' }}>
                            District Jhansi, Uttar Pradesh, India
                        </p>

                        <a
                            href={kudriMapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '10px',
                                background: 'transparent',
                                border: '2px solid var(--primary)',
                                color: 'var(--primary)',
                                textDecoration: 'none',
                                padding: '12px 30px',
                                borderRadius: '50px',
                                fontSize: '0.8rem',
                                fontWeight: 'bold',
                                textTransform: 'uppercase',
                                letterSpacing: '2px',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            <span>📍</span> {language === 'hi' ? 'कुदरी का मार्ग देखें' : 'DIRECTIONS TO KUDRI, JHANSI'}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Venue;
