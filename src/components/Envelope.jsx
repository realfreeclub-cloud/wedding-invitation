import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from "motion/react";
import { Mail } from "lucide-react";
import './Envelope.css';
import weddingLogo from '../assets/wedding_logo.png';
import { useLanguage } from '../hooks/useLanguage';

export default function Envelope({ onOpen }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isExiting, setIsExiting] = useState(false);
    const { language } = useLanguage();

    const coupleNames = language === 'hi' ? "कुशाग्र एवं महिमा" : "Kushagra & Mahima";

    const handleOpen = () => {
        setIsOpen(true);
        setTimeout(() => {
            setIsExiting(true);
            setTimeout(onOpen, 1000);
        }, 2400);
    };

    return (
        <AnimatePresence>
            {!isExiting && (
                <Motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.05, filter: "blur(15px)" }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                    className="fixed inset-0 z-[200] bg-[#fbf9f4] flex items-center justify-center overflow-hidden"
                >
                    {/* Subtle Background Pattern */}
                    <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
                        style={{ backgroundImage: 'radial-gradient(circle, #C5A46D 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

                    <div className="relative w-full max-w-lg px-6 flex flex-col items-center">

                        {/* Envelope Container */}
                        <div className="relative w-full aspect-[4/3] [perspective:1000px]">

                            {/* Invitation Card (Slides Up) */}
                            <Motion.div
                                initial={{ y: 0, opacity: 0 }}
                                animate={isOpen ? { y: -240, opacity: 1 } : { y: 0, opacity: 0 }}
                                transition={{ duration: 1.2, delay: 0.7, ease: "easeOut" }}
                                className="absolute inset-x-4 top-4 bottom-4 bg-white shadow-2xl rounded-xl p-8 flex flex-col items-center justify-center text-center border border-[#e8dfcf] z-[15]"
                            >
                                <p className="text-sm font-serif font-bold text-primary mb-2 tracking-widest">
                                    ॥ श्री गणेशाय नमः ॥
                                </p>
                                <div className="mb-3">
                                    <img 
                                        src={weddingLogo} 
                                        alt="Logo" 
                                        className="w-24 h-auto" 
                                        style={{ mixBlendMode: 'multiply' }}
                                    />
                                </div>
                                <h2 className="text-3xl md:text-4xl font-display text-primary mb-2 leading-tight">
                                    {coupleNames}
                                </h2>
                                <div className="h-[1px] w-24 bg-[#C5A46D]/50 mb-3" />
                                <p className="text-stone-500 uppercase tracking-[0.25em] text-[10px] mb-1 font-sans font-semibold">
                                    {language === 'hi' ? "मांगलिक परिणयोत्सव" : "Royal Wedding Invitation"}
                                </p>
                                <p className="text-[#C5A46D] font-serif font-bold text-xl tracking-wider">
                                    7 - 9 December 2026
                                </p>
                                <p className="text-stone-400 text-[11px] font-serif mt-1 italic">
                                    Jhansi • Auraiya, Uttar Pradesh
                                </p>
                            </Motion.div>

                            {/* Envelope Back/Body */}
                            <div className="absolute inset-0 bg-[#f4eee1] shadow-2xl rounded-2xl overflow-hidden border border-[#dfd4be] z-[5]">
                                <div className="absolute inset-0 bg-gradient-to-b from-black/5 to-transparent pointer-events-none" />

                                {/* Decorative Seal */}
                                {!isOpen && (
                                    <Motion.div
                                        initial={{ scale: 1 }}
                                        animate={{ scale: [1, 1.06, 1] }}
                                        transition={{ repeat: Infinity, duration: 2.8 }}
                                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 flex flex-col items-center"
                                    >
                                        <div className="w-16 h-16 bg-[#C5A46D] rounded-full shadow-lg flex items-center justify-center border-4 border-white/60">
                                            <Mail className="text-white w-7 h-7" />
                                        </div>
                                    </Motion.div>
                                )}
                            </div>

                            {/* Envelope Flap (Top) */}
                            <Motion.div
                                className="absolute top-0 left-0 w-full h-1/2 bg-[#ece1cc] origin-top z-30 rounded-t-2xl border-b border-[#cfbe9f]"
                                style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                                animate={isOpen ? { rotateX: -180, zIndex: 0 } : { rotateX: 0 }}
                                transition={{ duration: 0.8, ease: "easeInOut" }}
                            />

                            {/* Envelope Flaps (Sides & Bottom) */}
                            <div className="absolute inset-0 z-20 pointer-events-none">
                                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-[#f4eee1]" style={{ clipPath: 'polygon(0 100%, 100% 100%, 50% 0)' }} />
                                <div className="absolute top-0 left-0 h-full w-1/2 bg-[#efe8d7]/90" style={{ clipPath: 'polygon(0 0, 0 100%, 100% 50%)' }} />
                                <div className="absolute top-0 right-0 h-full w-1/2 bg-[#efe8d7]/90" style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 50%)' }} />
                            </div>
                        </div>

                        {/* Open Button */}
                        {!isOpen && (
                            <Motion.button
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                onClick={handleOpen}
                                className="mt-12 px-10 py-4 bg-[#835D2F] text-white rounded-full font-bold uppercase tracking-[0.3em] text-xs shadow-2xl hover:bg-[#6c4c24] hover:scale-105 transition-all active:scale-95 cursor-pointer border border-[#C5A46D]/30"
                            >
                                {language === 'hi' ? "निमंत्रण पत्र खोलें" : "Open Invitation"}
                            </Motion.button>
                        )}

                        {/* Footer Subtext */}
                        {!isOpen && (
                            <Motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 0.6 }}
                                transition={{ delay: 0.8 }}
                                className="mt-5 text-stone-600 text-xs font-serif tracking-widest italic"
                            >
                                {language === 'hi' ? "॥ शुभ विवाह निमंत्रण ॥" : "A sacred celebration of love and family"}
                            </Motion.p>
                        )}
                    </div>
                </Motion.div>
            )}
        </AnimatePresence>
    );
}
