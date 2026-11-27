import React from 'react';
import { useLanguage } from '../hooks/useLanguage';

const BalManuhar = () => {
    const { t, language } = useLanguage();

    const children = [
        "Abhiraj Pratap Singh Parmar",
        "Devansh Tomar",
        "Shivanya Singh Rajawat",
        "Sangram Singh Tomar"
    ];

    const childrenHi = [
        "अभिराज प्रताप सिंह परमार",
        "देवांश तोमर",
        "शिवान्या सिंह राजावत",
        "संग्राम सिंह तोमर"
    ];

    const list = language === 'hi' ? childrenHi : children;

    return (
        <section className="section reveal" style={{ 
            backgroundColor: '#FFFBF3', 
            padding: '90px 0',
            position: 'relative'
        }}>
            <div className="container" style={{ maxWidth: '950px' }}>
                <div style={{
                    background: 'linear-gradient(135deg, #FFFFFF 0%, #FFF8EC 100%)',
                    border: '2px solid rgba(197, 164, 109, 0.4)',
                    borderRadius: '35px',
                    padding: '50px 35px',
                    boxShadow: '0 25px 70px rgba(131, 93, 47, 0.08)',
                    textAlign: 'center',
                    position: 'relative'
                }}>
                    {/* Badge */}
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '10px',
                        background: 'var(--accent)',
                        color: 'white',
                        padding: '6px 24px',
                        borderRadius: '50px',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.75rem',
                        fontWeight: 'bold',
                        letterSpacing: '3px',
                        textTransform: 'uppercase',
                        marginBottom: '20px'
                    }}>
                        <span>✨</span>
                        {t('bal_manuhar_tag')}
                        <span>✨</span>
                    </div>

                    <h2 style={{
                        fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
                        color: 'var(--primary)',
                        fontFamily: 'var(--font-display)',
                        marginBottom: '20px'
                    }}>
                        {t('bal_manuhar_title')}
                    </h2>

                    {/* Cute Rhyme Box */}
                    <div style={{
                        background: 'rgba(255, 255, 255, 0.9)',
                        border: '1px dashed var(--accent)',
                        borderRadius: '25px',
                        padding: '30px 25px',
                        maxWidth: '750px',
                        margin: '0 auto 35px auto'
                    }}>
                        <p style={{
                            fontSize: '1.4rem',
                            fontFamily: 'var(--font-serif)',
                            color: 'var(--primary)',
                            lineHeight: 1.8,
                            fontWeight: '600',
                            fontStyle: 'italic',
                            margin: 0
                        }}>
                            "{t('bal_manuhar_rhyme')}"
                        </p>
                    </div>

                    <p style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.8rem',
                        letterSpacing: '3px',
                        textTransform: 'uppercase',
                        color: 'var(--accent)',
                        fontWeight: 'bold',
                        marginBottom: '20px'
                    }}>
                        {t('bal_manuhar_from')}:
                    </p>

                    {/* Children Names Grid */}
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        gap: '15px',
                        maxWidth: '800px',
                        margin: '0 auto'
                    }}>
                        {list.map((name, index) => (
                            <div 
                                key={index}
                                style={{
                                    background: 'white',
                                    border: '1px solid rgba(197, 164, 109, 0.3)',
                                    borderRadius: '50px',
                                    padding: '12px 24px',
                                    fontFamily: 'var(--font-serif)',
                                    fontSize: '1.15rem',
                                    color: 'var(--primary)',
                                    fontWeight: 'bold',
                                    boxShadow: '0 8px 20px rgba(0,0,0,0.03)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px'
                                }}
                            >
                                <span>🌸</span>
                                <span>{name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BalManuhar;
