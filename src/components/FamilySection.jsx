import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import paperTexture from '../assets/paper-texture.png';

const FamilySection = () => {
    const { t, language } = useLanguage();

    // From (Prerak / निमंत्रक)
    const preraks = [
        { name: "Thakur Ganga Singh Tomar (Advocate)", nameHi: "ठाकुर गंगा सिंह तोमर (एडवोकेट)" },
        { name: "Narendra Pratap Singh (Mukhiya)", nameHi: "नरेन्द्र प्रताप सिंह (मुखिया)" },
        { name: "Smt. Geeta Tomar – Shri Pawan Singh Tomar", nameHi: "श्रीमती गीता तोमर – श्री पवन सिंह तोमर" }
    ];

    const contactNumbers = [
        { label: "06394246709", tel: "+916394246709" },
        { label: "06392918664", tel: "+916392918664" },
        { label: "09140346622", tel: "+919140346622" }
    ];

    // Vineet (The Hosts / Organising Family)
    const vineetList = [
        { name: "Virendra Pratap Singh (Former Village Head / Ex-Pradhan)", nameHi: "वीरेन्द्र प्रताप सिंह (पूर्व प्रधान)" },
        { name: "Rampratap Singh", nameHi: "रामप्रताप सिंह" },
        { name: "Uday Pratap Singh", nameHi: "उदय प्रताप सिंह" },
        { name: "Shravan Kumar", nameHi: "श्रवण कुमार" },
        { name: "Siddhpal Singh", nameHi: "सिद्धपाल सिंह" },
        { name: "Roop Singh", nameHi: "रूप सिंह" },
        { name: "Janak Singh", nameHi: "जनक सिंह" },
        { name: "Anil Kumar Singh", nameHi: "अनिल कुमार सिंह" },
        { name: "Arvind Singh", nameHi: "अरविंद सिंह" },
        { name: "Rajkumar Singh", nameHi: "राजकुमार सिंह" },
        { name: "Surendra", nameHi: "सुरेन्द्र" },
        { name: "Santosh", nameHi: "संतोष" },
        { name: "Shyam Singh", nameHi: "श्याम सिंह" },
        { name: "Ramnarayan", nameHi: "रामनारायण" },
        { name: "Aditya", nameHi: "आदित्य" },
        { name: "Ajit", nameHi: "अजीत" },
        { name: "Entire Tomar Family", nameHi: "समस्त तोमर परिवार" }
    ];

    // Darshanabhilashi
    const darshanList = [
        "Dr. Munendra Pratap Singh (BHMS)",
        "Vijay Singh",
        "Surendra Pratap Singh (T.I.)",
        "Agrim Parmar",
        "Sanjay Singh",
        "Siddharth Singh (U.P.P.)",
        "Gaurav Singh",
        "Devraj Singh",
        "Abhayraj Singh",
        "Shaurya",
        "Kunal",
        "Dev Tomar",
        "Lucky Tomar",
        "Himanshu",
        "Tejpratap Singh",
        "Avneesh",
        "Siddharth Singh",
        "Mayank",
        "Tejas",
        "Sanskar",
        "Kartik Singh"
    ];

    const darshanListHi = [
        "डॉ. मुनेन्द्र प्रताप सिंह (BHMS)",
        "विजय सिंह",
        "सुरेन्द्र प्रताप सिंह (T.I.)",
        "अग्रिम परमार",
        "संजय सिंह",
        "सिद्धार्थ सिंह (U.P.P.)",
        "गौरव सिंह",
        "देवराज सिंह",
        "अभयराज सिंह",
        "शौर्य",
        "कुणाल",
        "देव तोमर",
        "लकी तोमर",
        "हिमांशु",
        "तेजप्रताप सिंह",
        "अवनीश",
        "सिद्धार्थ सिंह",
        "मयंक",
        "तेजस",
        "संस्कार",
        "कार्तिक सिंह"
    ];

    // Chacha (Paternal Uncles & Family Members)
    const chachaList = [
        "Ramdatya Singh",
        "Arun Singh",
        "Ajni Kumar",
        "Krishna Pratap",
        "Brijendra Singh",
        "Ramu",
        "Neetu",
        "Sushend Singh",
        "Prabal Pratap",
        "Jitendra",
        "Ritesh",
        "Deepanshu",
        "Mangal",
        "Kanha",
        "Nikhil",
        "Divyaraj"
    ];

    const chachaListHi = [
        "रामदत्य सिंह",
        "अरुण सिंह",
        "अजनी कुमार",
        "कृष्ण प्रताप",
        "बृजेन्द्र सिंह",
        "रामू",
        "नीतू",
        "सुशेंद्र सिंह",
        "प्रबल प्रताप",
        "जितेन्द्र",
        "रितेश",
        "दीपांशु",
        "मंगल",
        "कान्हा",
        "निखिल",
        "दिव्यराज"
    ];

    // Mama – Mami
    const mamaMami = [
        { en: "Smt. Reeta Devi – Shri Ajay Pratap Singh", hi: "श्रीमती रीता देवी – श्री अजय प्रताप सिंह" },
        { en: "Smt. Uma Devi – Shri Bhan Pratap Singh", hi: "श्रीमती उमा देवी – श्री भान प्रताप सिंह" },
        { en: "Smt. Rakhi Devi – Shri Abhay Pratap Singh", hi: "श्रीमती राखी देवी – श्री अभय प्रताप सिंह" }
    ];

    // Bua – Fufa
    const buaFufa = [
        { en: "Smt. Rama Devi – Shri Narendra Singh Rajawat", hi: "श्रीमती रामा देवी – श्री नरेन्द्र सिंह राजावत" },
        { en: "Smt. Rekha Devi – Shri Jitendra Singh Rajawat", hi: "श्रीमती रेखा देवी – श्री जितेन्द्र सिंह राजावत" },
        { en: "Smt. Sakshi Devi – Shri Ashok Singh Shikarpur", hi: "श्रीमती साक्षी देवी – श्री अशोक सिंह शिकारपुर" }
    ];

    // Mausa – Mausi
    const mausaMausi = [
        { en: "Smt. Pratibha Devi – Shri Ajay Parmar", hi: "श्रीमती प्रतिभा देवी – श्री अजय परमार" },
        { en: "Smt. Sudha Devi – Shri Girraj Tomar", hi: "श्रीमती सुधा देवी – श्री गिरराज तोमर" },
        { en: "Smt. Pratima Devi – Shri Sandeep Tomar", hi: "श्रीमती प्रतिमा देवी – श्री संदीप तोमर" },
        { en: "Smt. Sarita Devi – Shri Bablu Tomar", hi: "श्रीमती सरिता देवी – श्री बबलू तोमर" }
    ];

    // Nana – Nani
    const nanaNani = [
        { en: "Shri Indravir Singh Bhadoria", hi: "श्री इंद्रवीर सिंह भदौरिया" },
        { en: "Smt. Munni Devi – Shri Balvir Singh Bhadoria", hi: "श्रीमती मुन्नी देवी – श्री बलवीर सिंह भदौरिया" }
    ];

    const currentDarshan = language === 'hi' ? darshanListHi : darshanList;
    const currentChacha = language === 'hi' ? chachaListHi : chachaList;

    return (
        <section className="section reveal" style={{ 
            backgroundColor: '#FAF8F5', 
            padding: '110px 0',
            position: 'relative' 
        }}>
            <div className="container" style={{ maxWidth: '1200px' }}>
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <p style={{
                        fontSize: '0.85rem',
                        letterSpacing: '4px',
                        textTransform: 'uppercase',
                        color: 'var(--accent)',
                        fontWeight: 'bold',
                        marginBottom: '10px'
                    }}>
                        ॥ स्वजन एवं परिवार ॥
                    </p>
                    <h2 style={{
                        fontSize: 'clamp(2.8rem, 6vw, 4.8rem)',
                        color: 'var(--primary)',
                        fontFamily: 'var(--font-display)',
                        marginBottom: '15px'
                    }}>
                        {t('family_title')}
                    </h2>
                    <p style={{
                        fontSize: '1.15rem',
                        color: 'var(--secondary)',
                        fontFamily: 'var(--font-serif)',
                        fontStyle: 'italic',
                        maxWidth: '700px',
                        margin: '0 auto'
                    }}>
                        {t('family_subtitle')}
                    </p>
                </div>

                {/* 1. Prerak (Invitation Senders & Contact) - Royal Feature Card */}
                <div style={{
                    background: '#FFFFFF',
                    backgroundImage: `url(${paperTexture})`,
                    backgroundSize: 'cover',
                    border: '2px solid rgba(197, 164, 109, 0.4)',
                    borderRadius: '35px',
                    padding: '45px 35px',
                    boxShadow: '0 20px 50px rgba(131, 93, 47, 0.08)',
                    textAlign: 'center',
                    marginBottom: '50px'
                }}>
                    <div style={{
                        display: 'inline-block',
                        padding: '6px 20px',
                        background: 'var(--primary)',
                        color: '#fff',
                        borderRadius: '50px',
                        fontSize: '0.75rem',
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 'bold',
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        marginBottom: '20px'
                    }}>
                        {t('prerak_title')}
                    </div>

                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        gap: '20px',
                        marginBottom: '30px'
                    }}>
                        {preraks.map((p, i) => (
                            <div key={i} style={{
                                background: 'rgba(255, 255, 255, 0.9)',
                                border: '1px solid rgba(197, 164, 109, 0.3)',
                                borderRadius: '20px',
                                padding: '15px 25px',
                                fontFamily: 'var(--font-serif)',
                                fontSize: '1.2rem',
                                color: 'var(--primary)',
                                fontWeight: 'bold'
                            }}>
                                ✦ {language === 'hi' ? p.nameHi : p.name}
                            </div>
                        ))}
                    </div>

                    <p style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.95rem',
                        color: 'var(--secondary)',
                        marginBottom: '20px'
                    }}>
                        📍 <strong>{language === 'hi' ? 'निवास पता:' : 'Address:'}</strong> {t('prerak_address')}
                    </p>

                    {/* Click-to-Call Buttons */}
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '15px'
                    }}>
                        <span style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.75rem',
                            letterSpacing: '2px',
                            textTransform: 'uppercase',
                            color: 'var(--accent)',
                            fontWeight: 'bold'
                        }}>
                            📞 {language === 'hi' ? 'संपर्क सूत्र:' : 'CONTACT NUMBERS:'}
                        </span>
                        {contactNumbers.map((c, i) => (
                            <a
                                key={i}
                                href={`tel:${c.tel}`}
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    background: 'var(--accent)',
                                    color: 'white',
                                    padding: '8px 20px',
                                    borderRadius: '50px',
                                    textDecoration: 'none',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '0.85rem',
                                    fontWeight: 'bold',
                                    letterSpacing: '1px',
                                    boxShadow: '0 4px 15px rgba(197, 164, 109, 0.3)',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <span>📱</span> {c.label}
                            </a>
                        ))}
                    </div>
                </div>

                {/* 2. Family Relations Grid (Vineet, Darshanabhilashi, Chacha, Relatives) */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '30px'
                }}>
                    {/* Vineet (Hosts) Card */}
                    <div style={{
                        background: '#FFFFFF',
                        border: '1px solid rgba(197, 164, 109, 0.3)',
                        borderRadius: '30px',
                        padding: '35px 30px',
                        boxShadow: '0 15px 40px rgba(0,0,0,0.03)'
                    }}>
                        <h3 style={{
                            fontSize: '1.4rem',
                            fontFamily: 'var(--font-serif)',
                            color: 'var(--primary)',
                            fontWeight: 'bold',
                            borderBottom: '2px solid rgba(197, 164, 109, 0.3)',
                            paddingBottom: '12px',
                            marginBottom: '20px'
                        }}>
                            ⚜️ {t('vineet_title')}
                        </h3>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
                            gap: '10px',
                            maxHeight: '380px',
                            overflowY: 'auto',
                            paddingRight: '5px'
                        }}>
                            {vineetList.map((v, i) => (
                                <div key={i} style={{
                                    background: '#FDFBF7',
                                    padding: '10px 12px',
                                    borderRadius: '12px',
                                    fontSize: '0.9rem',
                                    fontFamily: 'var(--font-serif)',
                                    color: 'var(--secondary)',
                                    lineHeight: 1.4,
                                    border: '1px solid rgba(197, 164, 109, 0.15)'
                                }}>
                                    {language === 'hi' ? v.nameHi : v.name}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Darshanabhilashi Card */}
                    <div style={{
                        background: '#FFFFFF',
                        border: '1px solid rgba(197, 164, 109, 0.3)',
                        borderRadius: '30px',
                        padding: '35px 30px',
                        boxShadow: '0 15px 40px rgba(0,0,0,0.03)'
                    }}>
                        <h3 style={{
                            fontSize: '1.4rem',
                            fontFamily: 'var(--font-serif)',
                            color: 'var(--primary)',
                            fontWeight: 'bold',
                            borderBottom: '2px solid rgba(197, 164, 109, 0.3)',
                            paddingBottom: '12px',
                            marginBottom: '20px'
                        }}>
                            🙏 {t('darshan_title')}
                        </h3>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
                            gap: '10px',
                            maxHeight: '380px',
                            overflowY: 'auto',
                            paddingRight: '5px'
                        }}>
                            {currentDarshan.map((name, i) => (
                                <div key={i} style={{
                                    background: '#FDFBF7',
                                    padding: '10px 12px',
                                    borderRadius: '12px',
                                    fontSize: '0.9rem',
                                    fontFamily: 'var(--font-serif)',
                                    color: 'var(--secondary)',
                                    lineHeight: 1.4,
                                    border: '1px solid rgba(197, 164, 109, 0.15)'
                                }}>
                                    {name}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Chacha (Paternal Uncles & Family) Card */}
                    <div style={{
                        background: '#FFFFFF',
                        border: '1px solid rgba(197, 164, 109, 0.3)',
                        borderRadius: '30px',
                        padding: '35px 30px',
                        boxShadow: '0 15px 40px rgba(0,0,0,0.03)'
                    }}>
                        <h3 style={{
                            fontSize: '1.4rem',
                            fontFamily: 'var(--font-serif)',
                            color: 'var(--primary)',
                            fontWeight: 'bold',
                            borderBottom: '2px solid rgba(197, 164, 109, 0.3)',
                            paddingBottom: '12px',
                            marginBottom: '20px'
                        }}>
                            👑 {t('chacha_title')}
                        </h3>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
                            gap: '10px',
                            maxHeight: '380px',
                            overflowY: 'auto',
                            paddingRight: '5px'
                        }}>
                            {currentChacha.map((name, i) => (
                                <div key={i} style={{
                                    background: '#FDFBF7',
                                    padding: '10px 12px',
                                    borderRadius: '12px',
                                    fontSize: '0.9rem',
                                    fontFamily: 'var(--font-serif)',
                                    color: 'var(--secondary)',
                                    lineHeight: 1.4,
                                    border: '1px solid rgba(197, 164, 109, 0.15)'
                                }}>
                                    {name}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 3. Maternal, Paternal Uncles & Grandparents Cards */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '25px',
                    marginTop: '30px'
                }}>
                    {/* Mama – Mami */}
                    <div style={{
                        background: '#FFFFFF',
                        borderRadius: '25px',
                        padding: '30px',
                        border: '1px solid rgba(197, 164, 109, 0.25)',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
                    }}>
                        <h4 style={{
                            fontSize: '1.2rem',
                            fontFamily: 'var(--font-serif)',
                            color: 'var(--primary)',
                            fontWeight: 'bold',
                            marginBottom: '15px',
                            borderBottom: '1px solid rgba(197, 164, 109, 0.3)',
                            paddingBottom: '8px'
                        }}>
                            🌺 {t('mama_mami_title')}
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: 2, fontSize: '0.95rem', fontFamily: 'var(--font-serif)', color: 'var(--secondary)' }}>
                            {mamaMami.map((item, i) => (
                                <li key={i}>✦ {language === 'hi' ? item.hi : item.en}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Bua – Fufa */}
                    <div style={{
                        background: '#FFFFFF',
                        borderRadius: '25px',
                        padding: '30px',
                        border: '1px solid rgba(197, 164, 109, 0.25)',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
                    }}>
                        <h4 style={{
                            fontSize: '1.2rem',
                            fontFamily: 'var(--font-serif)',
                            color: 'var(--primary)',
                            fontWeight: 'bold',
                            marginBottom: '15px',
                            borderBottom: '1px solid rgba(197, 164, 109, 0.3)',
                            paddingBottom: '8px'
                        }}>
                            🌸 {t('bua_fufa_title')}
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: 2, fontSize: '0.95rem', fontFamily: 'var(--font-serif)', color: 'var(--secondary)' }}>
                            {buaFufa.map((item, i) => (
                                <li key={i}>✦ {language === 'hi' ? item.hi : item.en}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Mausa – Mausi */}
                    <div style={{
                        background: '#FFFFFF',
                        borderRadius: '25px',
                        padding: '30px',
                        border: '1px solid rgba(197, 164, 109, 0.25)',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
                    }}>
                        <h4 style={{
                            fontSize: '1.2rem',
                            fontFamily: 'var(--font-serif)',
                            color: 'var(--primary)',
                            fontWeight: 'bold',
                            marginBottom: '15px',
                            borderBottom: '1px solid rgba(197, 164, 109, 0.3)',
                            paddingBottom: '8px'
                        }}>
                            🌼 {t('mausa_mausi_title')}
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: 2, fontSize: '0.95rem', fontFamily: 'var(--font-serif)', color: 'var(--secondary)' }}>
                            {mausaMausi.map((item, i) => (
                                <li key={i}>✦ {language === 'hi' ? item.hi : item.en}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Nana – Nani */}
                    <div style={{
                        background: '#FFFFFF',
                        borderRadius: '25px',
                        padding: '30px',
                        border: '1px solid rgba(197, 164, 109, 0.25)',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
                    }}>
                        <h4 style={{
                            fontSize: '1.2rem',
                            fontFamily: 'var(--font-serif)',
                            color: 'var(--primary)',
                            fontWeight: 'bold',
                            marginBottom: '15px',
                            borderBottom: '1px solid rgba(197, 164, 109, 0.3)',
                            paddingBottom: '8px'
                        }}>
                            🪷 {t('nana_nani_title')}
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: 2, fontSize: '0.95rem', fontFamily: 'var(--font-serif)', color: 'var(--secondary)' }}>
                            {nanaNani.map((item, i) => (
                                <li key={i}>✦ {language === 'hi' ? item.hi : item.en}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FamilySection;
