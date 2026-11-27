import React, { useState, useEffect } from 'react';
import { useLanguage } from '../hooks/useLanguage';

const TimeBlock = ({ value, label }) => (
    <div style={{ padding: '15px 20px', minWidth: '100px' }}>
        <div style={{
            fontSize: 'clamp(2.8rem, 6vw, 4.2rem)',
            fontFamily: 'var(--font-serif)',
            color: 'var(--primary)',
            fontWeight: '300',
            lineHeight: '1',
            marginBottom: '8px'
        }}>
            {String(value).padStart(2, '0')}
        </div>
        <div style={{
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '3px',
            color: 'var(--accent)',
            fontFamily: 'var(--font-sans)',
            fontWeight: 'bold'
        }}>
            {label}
        </div>
    </div>
);

const Countdown = () => {
    const { t } = useLanguage();
    // Target is the start of wedding celebrations: December 7, 2026 at 4:00 PM (Preeti Bhoj start)
    const targetDate = new Date('December 7, 2026 16:00:00').getTime();
    
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const updateTimer = () => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance < 0) {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            } else {
                setTimeLeft({
                    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                    seconds: Math.floor((distance % (1000 * 60)) / 1000)
                });
            }
        };

        updateTimer();
        const timer = setInterval(updateTimer, 1000);
        return () => clearInterval(timer);
    }, [targetDate]);

    return (
        <section className="section reveal" style={{ padding: '80px 0 100px 0', backgroundColor: '#FDFCFB' }}>
            <div className="container">
                <p style={{
                    fontSize: '0.8rem',
                    textTransform: 'uppercase',
                    letterSpacing: '4px',
                    color: 'var(--accent)',
                    fontWeight: 'bold',
                    marginBottom: '10px'
                }}>
                    7 DECEMBER 2026
                </p>
                <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '50px', color: 'var(--text-dark)' }}>
                    {t('countdown_title')}
                </h2>

                <div style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    background: 'rgba(255, 255, 255, 0.85)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: '30px',
                    padding: '30px 40px',
                    display: 'inline-flex',
                    border: '1px solid rgba(131, 93, 47, 0.1)',
                    boxShadow: '0 30px 60px rgba(131, 93, 47, 0.08)'
                }}>
                    <TimeBlock value={timeLeft.days} label={t('days')} />
                    <div style={{ fontSize: '2.5rem', opacity: 0.3, color: 'var(--primary)', alignSelf: 'center' }}>:</div>
                    <TimeBlock value={timeLeft.hours} label={t('hours')} />
                    <div style={{ fontSize: '2.5rem', opacity: 0.3, color: 'var(--primary)', alignSelf: 'center' }}>:</div>
                    <TimeBlock value={timeLeft.minutes} label={t('minutes')} />
                    <div style={{ fontSize: '2.5rem', opacity: 0.3, color: 'var(--primary)', alignSelf: 'center' }}>:</div>
                    <TimeBlock value={timeLeft.seconds} label={t('seconds')} />
                </div>
            </div>
        </section>
    );
};

export default Countdown;
