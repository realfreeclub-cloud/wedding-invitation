import React, { useState } from 'react';
import { motion as Motion } from 'motion/react';
import { useLanguage } from '../hooks/useLanguage';

const RSVP = () => {
    const { t, language } = useLanguage();
    const [status, setStatus] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus(t('rsvp_success'));
        setSubmitted(true);
    };

    return (
        <section className="section" style={{ backgroundColor: '#fff', padding: '110px 0' }}>
            <div className="container">
                <div className="reveal" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                    <h2 style={{ 
                        fontSize: 'clamp(3rem, 7vw, 5.5rem)', 
                        color: 'var(--primary)', 
                        marginBottom: '15px',
                        fontFamily: 'var(--font-display)'
                    }}>
                        {t('rsvp_title')}
                    </h2>
                    <p style={{
                        marginBottom: '50px',
                        color: 'var(--accent)',
                        fontFamily: 'var(--font-serif)',
                        letterSpacing: '3px',
                        fontSize: '1.15rem',
                        fontStyle: 'italic'
                    }}>
                        {t('rsvp_deadline')}
                    </p>

                    <form onSubmit={handleSubmit} style={{
                        textAlign: 'left',
                        background: '#FDFCFB',
                        padding: 'clamp(30px, 6vw, 70px)',
                        borderRadius: '40px',
                        boxShadow: '0 30px 80px rgba(131, 93, 47, 0.06)',
                        border: '1px solid rgba(131, 93, 47, 0.1)'
                    }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '25px', marginBottom: '25px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '10px', fontFamily: 'var(--font-sans)', fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--accent)' }}>
                                    {t('rsvp_fullname')}
                                </label>
                                <input type="text" required style={{ width: '100%', padding: '16px', border: '1px solid rgba(131, 93, 47, 0.15)', borderRadius: '15px', fontFamily: 'var(--font-serif)', fontSize: '1.1rem', background: 'white' }} placeholder={language === 'hi' ? "आपका शुभ नाम" : "Your Name"} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '10px', fontFamily: 'var(--font-sans)', fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--accent)' }}>
                                    {language === 'hi' ? 'मोबाइल नंबर' : 'Phone Number'}
                                </label>
                                <input type="tel" required style={{ width: '100%', padding: '16px', border: '1px solid rgba(131, 93, 47, 0.15)', borderRadius: '15px', fontFamily: 'var(--font-serif)', fontSize: '1.1rem', background: 'white' }} placeholder={language === 'hi' ? "मोबाइल नंबर" : "Phone Number"} />
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '25px', marginBottom: '35px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '10px', fontFamily: 'var(--font-sans)', fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--accent)' }}>
                                    {t('rsvp_attendance')}
                                </label>
                                <select required style={{ width: '100%', padding: '16px', border: '1px solid rgba(131, 93, 47, 0.15)', borderRadius: '15px', fontFamily: 'var(--font-serif)', fontSize: '1.05rem', appearance: 'none', backgroundColor: '#fff' }}>
                                    <option value="">{language === 'hi' ? 'विकल्प चुनें' : 'Select an option'}</option>
                                    <option value="yes">{language === 'hi' ? 'हर्षपूर्वक उपस्थित रहेंगे' : 'Joyfully Accept with Blessings'}</option>
                                    <option value="no">{language === 'hi' ? 'क्षमा सहित अनुपस्थित' : 'Regretfully Decline'}</option>
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '10px', fontFamily: 'var(--font-sans)', fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--accent)' }}>
                                    {t('rsvp_guest_count')}
                                </label>
                                <input type="number" min="1" max="15" defaultValue="1" style={{ width: '100%', padding: '16px', border: '1px solid rgba(131, 93, 47, 0.15)', borderRadius: '15px', fontFamily: 'var(--font-serif)', fontSize: '1.1rem', background: 'white' }} />
                            </div>
                        </div>

                        <button type="submit" disabled={submitted} style={{
                            width: '100%',
                            padding: '20px',
                            background: submitted ? '#4CAF50' : 'var(--primary)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '50px',
                            fontFamily: 'var(--font-sans)',
                            fontWeight: 'bold',
                            textTransform: 'uppercase',
                            letterSpacing: '3px',
                            cursor: submitted ? 'default' : 'pointer',
                            fontSize: '0.8rem',
                            boxShadow: '0 15px 40px rgba(131, 93, 47, 0.25)',
                            transition: 'all 0.3s ease'
                        }}>
                            {submitted ? (language === 'hi' ? 'शुभकामनाएं प्रेषित!' : 'RESPONSE SENT!') : t('rsvp_submit')}
                        </button>

                        {status && (
                            <Motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                style={{ 
                                    marginTop: '25px', 
                                    textAlign: 'center', 
                                    color: 'var(--primary)', 
                                    fontWeight: 'bold',
                                    fontSize: '1.1rem',
                                    fontFamily: 'var(--font-serif)'
                                }}
                            >
                                ✨ {status}
                            </Motion.p>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
};

export default RSVP;
