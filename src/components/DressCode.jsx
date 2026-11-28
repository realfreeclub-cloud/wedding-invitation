import React from 'react';
import champagne from '../assets/champagne.png';
import { useLanguage } from '../hooks/useLanguage';

const DressCode = () => {
    const { t, language } = useLanguage();

    const themes = [
        {
            day: language === 'hi' ? '06 दिसम्बर 2026' : '06 DECEMBER, 2026',
            event: language === 'hi' ? 'संगीत' : 'Sangeet',
            themeLabel: language === 'hi' ? 'परिधान थीम' : 'THEME',
            theme: language === 'hi' ? 'शानदार शाम और चमकदार परिधान' : 'Glitz, Glamour & Indo-Western',
            color: '#835D2F'
        },
        {
            day: language === 'hi' ? '07 दिसम्बर 2026' : '07 DECEMBER, 2026',
            event: language === 'hi' ? 'हल्दी / मेहंदी' : 'Haldi / Mehndi',
            themeLabel: language === 'hi' ? 'परिधान थीम' : 'THEME',
            theme: language === 'hi' ? 'हल्दी पीला एवं मयूर हरा' : 'Mustard Yellow & Forest Green',
            color: '#A67C00'
        },
        {
            day: language === 'hi' ? '07 दिसम्बर 2026' : '07 DECEMBER, 2026',
            event: language === 'hi' ? 'मंडप / प्रीतिभोज' : 'Mandap / Preeti Bhoj',
            themeLabel: language === 'hi' ? 'परिधान थीम' : 'THEME',
            theme: language === 'hi' ? 'शाही भारतीय उत्सव परिधान' : 'Regal Traditional Festive',
            color: 'var(--primary)'
        },
        {
            day: language === 'hi' ? '08 दिसम्बर 2026' : '08 DECEMBER, 2026',
            event: language === 'hi' ? 'टीका / परिक्रमा' : 'Tika / Parikrama',
            themeLabel: language === 'hi' ? 'परिधान थीम' : 'THEME',
            theme: language === 'hi' ? 'सौम्य पारंपरिक परिधान' : 'Graceful Ethnic & Pastel Hues',
            color: '#B8860B'
        },
        {
            day: language === 'hi' ? '09 दिसम्बर 2026' : '09 DECEMBER, 2026',
            event: language === 'hi' ? 'वधू आगमन' : "Bride's Arrival",
            themeLabel: language === 'hi' ? 'परिधान थीम' : 'THEME',
            theme: language === 'hi' ? 'शाही राजपूताना वैभव' : 'Royal Rajputana Splendor',
            color: '#835D2F'
        }
    ];

    return (
        <section className="section reveal" style={{ backgroundColor: '#F9F8F6', padding: '110px 0' }}>
            <div className="container" style={{ maxWidth: '1200px' }}>
                <div className="reveal" style={{ textAlign: 'center' }}>
                    <img src={champagne} alt="Champagne" className="decoration-img floating" style={{ width: '90px', marginBottom: '30px' }} />
                    <h2 style={{ 
                        fontSize: 'clamp(3rem, 6.5vw, 5rem)', 
                        marginBottom: '15px', 
                        color: 'var(--primary)',
                        fontFamily: 'var(--font-display)' 
                    }}>
                        {t('dress_code_title')}
                    </h2>
                    <p style={{
                        maxWidth: '600px',
                        margin: '0 auto 50px auto',
                        fontSize: '1.2rem',
                        color: 'var(--accent)',
                        fontFamily: 'var(--font-serif)',
                        fontStyle: 'italic'
                    }}>
                        "{language === 'hi' ? 'उत्सव की शोभा आपके पावन परिधानों से है...' : 'Elegance is the only beauty that never fades'}"
                    </p>

                    <div style={{ 
                        display: 'grid', 
                        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', 
                        gap: '25px', 
                        maxWidth: '1200px', 
                        margin: '0 auto' 
                    }}>
                        {themes.map((th, index) => (
                            <div key={index} style={{
                                padding: '40px 25px',
                                background: 'white',
                                borderRadius: '30px',
                                boxShadow: '0 20px 40px rgba(0,0,0,0.03)',
                                border: '1px solid rgba(131, 93, 47, 0.08)',
                                textAlign: 'center',
                                transition: 'transform 0.3s ease'
                            }}>
                                <p style={{ 
                                    fontFamily: 'var(--font-sans)', 
                                    letterSpacing: '3px', 
                                    textTransform: 'uppercase', 
                                    fontSize: '0.7rem', 
                                    color: 'var(--accent)', 
                                    marginBottom: '15px', 
                                    fontWeight: 'bold' 
                                }}>
                                    {th.day}
                                </p>
                                <h3 style={{ 
                                    fontSize: '2.2rem', 
                                    marginBottom: '10px', 
                                    color: 'var(--primary)', 
                                    fontFamily: 'var(--font-display)' 
                                }}>
                                    {th.event}
                                </h3>
                                <div style={{ height: '1px', background: 'var(--accent)', width: '30px', margin: '0 auto 15px auto', opacity: 0.3 }}></div>
                                <p style={{ 
                                    color: 'var(--accent)', 
                                    fontSize: '0.75rem', 
                                    fontWeight: 'bold', 
                                    textTransform: 'uppercase', 
                                    letterSpacing: '2px', 
                                    marginBottom: '8px' 
                                }}>
                                    {th.themeLabel}
                                </p>
                                <p style={{ 
                                    color: th.color, 
                                    fontSize: '1.15rem', 
                                    fontWeight: '600', 
                                    fontFamily: 'var(--font-serif)',
                                    margin: 0 
                                }}>
                                    {th.theme}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DressCode;
