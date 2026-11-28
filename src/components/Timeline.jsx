import React from 'react';
import floral from '../assets/floral.png';
import { useLanguage } from '../hooks/useLanguage';

const Timeline = () => {
    const { t, language } = useLanguage();

    const events = [
        {
            date: language === 'hi' ? '06 दिसम्बर 2026' : '06 December 2026',
            day: language === 'hi' ? 'रविवार' : 'Sunday',
            title: language === 'hi' ? 'संगीत' : 'Sangeet',
            time: language === 'hi' ? 'सायं काल से' : 'Evening Onwards',
            venue: language === 'hi' ? 'ग्राम कुदरी, गरौठा, झाँसी' : 'Village Kudri, Garautha, Jhansi',
            description: language === 'hi'
                ? 'मधुर संगीत, उल्लास और नृत्य के साथ संगीत संध्या का भव्य आयोजन।'
                : 'An enchanting evening of melodious music, joyful dance performances, and family celebrations.'
        },
        {
            date: language === 'hi' ? '07 दिसम्बर 2026' : '07 December 2026',
            day: language === 'hi' ? 'सोमवार' : 'Monday',
            title: language === 'hi' ? 'हल्दी / मेहंदी' : 'Haldi / Mehndi',
            time: language === 'hi' ? 'प्रातः काल से' : 'Morning Onwards',
            venue: language === 'hi' ? 'ग्राम कुदरी, गरौठा, झाँसी' : 'Village Kudri, Garautha, Jhansi',
            description: language === 'hi'
                ? 'उल्लास, पवित्र हल्दी के लेप और पारंपरिक मेहंदी की मधुर धुनों के साथ उत्सव का शुभारंभ।'
                : 'A sacred and joyous celebration with auspicious turmeric, vibrant henna, and traditional folk rhythms.'
        },
        {
            date: language === 'hi' ? '07 दिसम्बर 2026' : '07 December 2026',
            day: language === 'hi' ? 'सोमवार' : 'Monday',
            title: language === 'hi' ? 'मंडप / प्रीतिभोज' : 'Mandap / Preeti Bhoj',
            time: language === 'hi' ? 'सायं 4:00 बजे से प्रभु इच्छा तक' : 'From 4:00 PM Onwards',
            venue: language === 'hi' ? 'ग्राम व पोस्ट कुदरी, गरौठा, झाँसी' : 'Village & Post Kudri, Garautha, Jhansi',
            description: language === 'hi'
                ? 'मंडप पूजन उपरांत आप सभी सम्मानित अतिथियों के लिए भव्य प्रीतिभोज का पावन आयोजन।'
                : 'Mandap sacred rituals followed by the royal wedding feast in honor of our esteemed guests.'
        },
        {
            date: language === 'hi' ? '08 दिसम्बर 2026' : '08 December 2026',
            day: language === 'hi' ? 'मंगलवार' : 'Tuesday',
            title: language === 'hi' ? 'टीका / परिक्रमा' : 'Tika / Parikrama',
            time: language === 'hi' ? 'शुभ मुहुर्त में' : 'Auspicious Muhurat',
            venue: language === 'hi' ? 'पारंपरिक रीति अनुसार' : 'Traditional Auspicious Hours',
            description: language === 'hi'
                ? 'बुजुर्गों के पावन आशीर्वाद, तिलक व शगुन के साथ वैवाहिक बंधनों की पवित्र रस्में।'
                : 'Auspicious pre-wedding tilak and parikrama rituals, seeking heartfelt blessings from elders and family members.'
        },
        {
            date: language === 'hi' ? '09 दिसम्बर 2026' : '09 December 2026',
            day: language === 'hi' ? 'बुधवार' : 'Wednesday',
            title: language === 'hi' ? 'वधू आगमन (Bride\'s Arrival)' : 'Bride\'s Arrival',
            time: language === 'hi' ? 'सायं काल से' : 'Evening Onwards',
            venue: language === 'hi' ? 'रॉयल गार्डन, दिबियापुर, औरैया' : 'Royal Garden, Dibiyapur, Auraiya',
            description: language === 'hi'
                ? 'शाही बारात प्रस्थान, जयमाला एवं सात फेरों के साथ परिणय सूत्र में बंधने का पावन क्षण।'
                : 'Grand royal wedding ceremony, Vedic Vivah Sanskar, Seven Vows (Phere), and eternal union of two souls.'
        }
    ];

    return (
        <section className="section reveal" style={{ backgroundColor: '#FDFCFB', padding: '110px 0' }}>
            <div className="container" style={{ maxWidth: '1050px' }}>
                <div style={{ marginBottom: '70px', textAlign: 'center' }}>
                    <img src={floral} alt="Floral" className="decoration-img floating" style={{ width: '90px', marginBottom: '25px' }} />
                    <h2 style={{ 
                        fontSize: 'clamp(3rem, 6.5vw, 5rem)', 
                        color: 'var(--primary)',
                        fontFamily: 'var(--font-display)' 
                    }}>
                        {t('timeline_title')}
                    </h2>
                    <p style={{ letterSpacing: '4px', textTransform: 'uppercase', fontSize: '0.9rem', color: 'var(--accent)', marginTop: '10px', fontWeight: 'bold' }}>
                        {t('timeline_subtitle')}
                    </p>
                </div>

                <div style={{ position: 'relative', maxWidth: '950px', margin: '0 auto' }}>
                    {/* Schedule Cards Stack / Timeline */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                        {events.map((event, index) => (
                            <div 
                                key={index} 
                                className="reveal" 
                                style={{
                                    background: '#FFFFFF',
                                    borderRadius: '30px',
                                    border: '1px solid rgba(197, 164, 109, 0.3)',
                                    boxShadow: '0 15px 45px rgba(131, 93, 47, 0.05)',
                                    padding: '35px 40px',
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                                    gap: '25px',
                                    alignItems: 'center',
                                    transition: 'all 0.3s ease',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}
                            >
                                {/* Left Gold Accent Bar */}
                                <div style={{
                                    position: 'absolute',
                                    left: 0,
                                    top: 0,
                                    bottom: 0,
                                    width: '6px',
                                    background: index === 4 ? 'var(--primary)' : 'var(--accent)'
                                }}></div>

                                {/* Date & Day Badge */}
                                <div style={{ textAlign: 'left' }}>
                                    <div style={{
                                        display: 'inline-block',
                                        padding: '5px 16px',
                                        background: 'rgba(197, 164, 109, 0.15)',
                                        color: 'var(--primary)',
                                        borderRadius: '50px',
                                        fontSize: '0.75rem',
                                        fontFamily: 'var(--font-sans)',
                                        fontWeight: 'bold',
                                        letterSpacing: '2px',
                                        textTransform: 'uppercase',
                                        marginBottom: '10px'
                                    }}>
                                        {event.day}
                                    </div>
                                    <h4 style={{
                                        fontSize: '1.4rem',
                                        fontFamily: 'var(--font-serif)',
                                        color: 'var(--primary)',
                                        fontWeight: 'bold',
                                        margin: '0 0 5px 0'
                                    }}>
                                        {event.date}
                                    </h4>
                                    <p style={{
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: '0.85rem',
                                        color: 'var(--accent)',
                                        fontWeight: '600',
                                        margin: 0
                                    }}>
                                        ⏰ {event.time}
                                    </p>
                                </div>

                                {/* Ceremony Title & Description */}
                                <div style={{ textAlign: 'left' }}>
                                    <h3 style={{
                                        fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
                                        color: 'var(--primary)',
                                        fontFamily: 'var(--font-display)',
                                        margin: '0 0 10px 0'
                                    }}>
                                        {event.title}
                                    </h3>
                                    <p style={{
                                        fontFamily: 'var(--font-serif)',
                                        fontSize: '1.05rem',
                                        color: 'var(--secondary)',
                                        lineHeight: 1.6,
                                        margin: '0 0 10px 0'
                                    }}>
                                        {event.description}
                                    </p>
                                    <p style={{
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: '0.8rem',
                                        color: '#777',
                                        fontWeight: '500',
                                        margin: 0
                                    }}>
                                        📍 {event.venue}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Timeline;
