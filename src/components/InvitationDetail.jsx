import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import floral from '../assets/floral.png';

const InvitationDetail = () => {
    const { t, language } = useLanguage();

    return (
        <section className="section" style={{ backgroundColor: '#fff', padding: '100px 0 80px 0' }}>
            <div className="container" style={{ maxWidth: '1150px' }}>
                <div className="reveal" style={{ textAlign: 'center' }}>
                    
                    <p style={{
                        letterSpacing: '4px',
                        textTransform: 'uppercase',
                        fontSize: '0.85rem',
                        color: 'var(--accent)',
                        fontWeight: 'bold',
                        marginBottom: '10px'
                    }}>
                        ॥ परिणय सूत्र बंधन ॥
                    </p>

                    <h2 style={{ 
                        fontSize: 'clamp(3rem, 7vw, 4.8rem)', 
                        marginBottom: '15px', 
                        color: 'var(--primary)', 
                        fontFamily: 'var(--font-display)' 
                    }}>
                        {language === 'hi' ? 'वर एवं वधू परिचय' : 'Groom & Bride Introduction'}
                    </h2>

                    <p style={{
                        maxWidth: '750px',
                        margin: '0 auto 60px auto',
                        fontSize: '1.15rem',
                        color: 'var(--secondary)',
                        fontFamily: 'var(--font-serif)',
                        fontStyle: 'italic'
                    }}>
                        {language === 'hi'
                            ? "ईश्वर की असीम कृपा से दो पावन परिवारों का मिलन और एक नए सफर की शुरुआत..."
                            : "With the divine blessings of God and ancestors, two noble families unite in celebration..."}
                    </p>

                    {/* Royal Couple Presentation Cards */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                        gap: '40px',
                        alignItems: 'stretch',
                        marginBottom: '60px'
                    }}>
                        {/* Groom Card */}
                        <div style={{
                            background: 'linear-gradient(145deg, #FFFCF7 0%, #F8F3E8 100%)',
                            border: '2px solid rgba(197, 164, 109, 0.4)',
                            borderRadius: '35px',
                            padding: '45px 35px',
                            boxShadow: '0 25px 60px rgba(131, 93, 47, 0.08)',
                            textAlign: 'center',
                            position: 'relative',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between'
                        }}>
                            <div>
                                <div style={{
                                    display: 'inline-block',
                                    padding: '6px 20px',
                                    background: 'var(--primary)',
                                    color: 'white',
                                    borderRadius: '50px',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '0.75rem',
                                    fontWeight: 'bold',
                                    letterSpacing: '3px',
                                    textTransform: 'uppercase',
                                    marginBottom: '20px'
                                }}>
                                    {t('couple_groom_title')} • {language === 'hi' ? 'वर' : 'Groom'}
                                </div>

                                <h3 style={{
                                    fontSize: 'clamp(2.6rem, 5vw, 3.8rem)',
                                    color: 'var(--primary)',
                                    fontFamily: 'var(--font-display)',
                                    marginBottom: '15px',
                                    lineHeight: 1.1
                                }}>
                                    {t('couple_groom_name')}
                                </h3>

                                <div style={{
                                    width: '60px',
                                    height: '2px',
                                    background: 'var(--accent)',
                                    margin: '0 auto 25px auto'
                                }}></div>

                                <div style={{
                                    textAlign: 'left',
                                    background: 'rgba(255, 255, 255, 0.75)',
                                    padding: '25px',
                                    borderRadius: '20px',
                                    border: '1px solid rgba(197, 164, 109, 0.2)',
                                    lineHeight: 1.8
                                }}>
                                    <p style={{
                                        fontFamily: 'var(--font-serif)',
                                        fontSize: '1.05rem',
                                        color: 'var(--primary)',
                                        fontWeight: '600',
                                        marginBottom: '12px'
                                    }}>
                                        👑 {t('couple_groom_grandson')}
                                    </p>
                                    <p style={{
                                        fontFamily: 'var(--font-serif)',
                                        fontSize: '1.05rem',
                                        color: 'var(--primary)',
                                        fontWeight: '600',
                                        marginBottom: '12px'
                                    }}>
                                        🌿 {t('couple_groom_son')}
                                    </p>
                                    <p style={{
                                        fontFamily: 'var(--font-serif)',
                                        fontSize: '0.95rem',
                                        color: 'var(--secondary)',
                                        margin: 0
                                    }}>
                                        📍 <strong>{language === 'hi' ? 'निवास:' : 'Residence:'}</strong> {t('couple_groom_residence')}
                                    </p>
                                </div>
                            </div>

                            <p style={{
                                marginTop: '25px',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.75rem',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                color: 'var(--accent)',
                                fontWeight: 'bold'
                            }}>
                                Tomar Dynasty • Kudri, Jhansi
                            </p>
                        </div>

                        {/* Bride Card */}
                        <div style={{
                            background: 'linear-gradient(145deg, #FFFCF7 0%, #F8F3E8 100%)',
                            border: '2px solid rgba(197, 164, 109, 0.4)',
                            borderRadius: '35px',
                            padding: '45px 35px',
                            boxShadow: '0 25px 60px rgba(131, 93, 47, 0.08)',
                            textAlign: 'center',
                            position: 'relative',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between'
                        }}>
                            <div>
                                <div style={{
                                    display: 'inline-block',
                                    padding: '6px 20px',
                                    background: 'var(--accent)',
                                    color: 'white',
                                    borderRadius: '50px',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '0.75rem',
                                    fontWeight: 'bold',
                                    letterSpacing: '3px',
                                    textTransform: 'uppercase',
                                    marginBottom: '20px'
                                }}>
                                    {t('couple_bride_title')} • {language === 'hi' ? 'वधू' : 'Bride'}
                                </div>

                                <h3 style={{
                                    fontSize: 'clamp(2.6rem, 5vw, 3.8rem)',
                                    color: 'var(--primary)',
                                    fontFamily: 'var(--font-display)',
                                    marginBottom: '15px',
                                    lineHeight: 1.1
                                }}>
                                    {t('couple_bride_name')}
                                </h3>

                                <div style={{
                                    width: '60px',
                                    height: '2px',
                                    background: 'var(--accent)',
                                    margin: '0 auto 25px auto'
                                }}></div>

                                <div style={{
                                    textAlign: 'left',
                                    background: 'rgba(255, 255, 255, 0.75)',
                                    padding: '25px',
                                    borderRadius: '20px',
                                    border: '1px solid rgba(197, 164, 109, 0.2)',
                                    lineHeight: 1.8
                                }}>
                                    <p style={{
                                        fontFamily: 'var(--font-serif)',
                                        fontSize: '1.05rem',
                                        color: 'var(--primary)',
                                        fontWeight: '600',
                                        marginBottom: '12px'
                                    }}>
                                        👑 {t('couple_bride_granddaughter')}
                                    </p>
                                    <p style={{
                                        fontFamily: 'var(--font-serif)',
                                        fontSize: '1.05rem',
                                        color: 'var(--primary)',
                                        fontWeight: '600',
                                        marginBottom: '12px'
                                    }}>
                                        🌿 {t('couple_bride_daughter')}
                                    </p>
                                    <p style={{
                                        fontFamily: 'var(--font-serif)',
                                        fontSize: '0.95rem',
                                        color: 'var(--secondary)',
                                        margin: 0
                                    }}>
                                        📍 <strong>{language === 'hi' ? 'निवास:' : 'Residence:'}</strong> {t('couple_bride_residence')}
                                    </p>
                                </div>
                            </div>

                            <p style={{
                                marginTop: '25px',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.75rem',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                color: 'var(--accent)',
                                fontWeight: 'bold'
                            }}>
                                Gaur Dynasty • Ranepur, Kanpur Dehat
                            </p>
                        </div>
                    </div>

                    <img src={floral} alt="" style={{ width: '90px', margin: '0 auto', opacity: 0.6 }} />

                </div>
            </div>
        </section>
    );
};

export default InvitationDetail;
