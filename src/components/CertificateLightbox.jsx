import React, { useEffect } from 'react';

const CertificateLightbox = ({ imageSrc, altText, onClose, onPrev, onNext }) => {
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowLeft' && onPrev) onPrev();
            if (e.key === 'ArrowRight' && onNext) onNext();
        };
        window.addEventListener('keydown', handleKeyDown);
        // Prevent body scrolling when open
        document.body.style.overflow = 'hidden';
        
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'unset';
        };
    }, [onClose, onPrev, onNext]);

    if (!imageSrc) return null;

    return (
        <div 
            className="lightbox-overlay" 
            onClick={onClose}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                backgroundColor: 'rgba(0, 0, 0, 0.95)',
                backdropFilter: 'blur(8px)',
                zIndex: 2000,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                animation: 'fadeIn 0.3s ease'
            }}
        >
            {/* Close Button */}
            <button 
                onClick={onClose}
                style={{
                    position: 'absolute',
                    top: '25px',
                    right: '30px',
                    background: 'transparent',
                    border: 'none',
                    color: 'white',
                    fontSize: '2.5rem',
                    cursor: 'pointer',
                    transition: '0.2s',
                    zIndex: 2010
                }}
                className="lightbox-close"
                aria-label="Close Lightbox"
            >
                &times;
            </button>

            {/* Left Control */}
            {onPrev && (
                <button 
                    onClick={(e) => { e.stopPropagation(); onPrev(); }}
                    style={{
                        position: 'absolute',
                        left: '20px',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '50%',
                        color: 'white',
                        width: '60px',
                        height: '60px',
                        fontSize: '1.8rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: '0.2s',
                        zIndex: 2010
                    }}
                    className="lightbox-nav-btn"
                    aria-label="Previous Certificate"
                >
                    &#10094;
                </button>
            )}

            {/* Main Content Area */}
            <div 
                onClick={(e) => e.stopPropagation()} 
                style={{
                    position: 'relative',
                    maxWidth: '85%',
                    maxHeight: '85%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    animation: 'zoomIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
            >
                <img 
                    src={imageSrc} 
                    alt={altText || 'Certificate'} 
                    style={{
                        maxWidth: '100%',
                        maxHeight: '75vh',
                        objectFit: 'contain',
                        borderRadius: '8px',
                        boxShadow: '0 10px 40px rgba(0, 243, 255, 0.2), 0 0 1px 1px rgba(0, 243, 255, 0.5)'
                    }}
                />
                {altText && (
                    <div style={{
                        marginTop: '15px',
                        color: '#00f3ff',
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: '1.1rem',
                        textTransform: 'uppercase',
                        textShadow: '0 0 10px rgba(0, 243, 255, 0.5)',
                        letterSpacing: '1px',
                        textAlign: 'center'
                    }}>
                        {altText}
                    </div>
                )}
            </div>

            {/* Right Control */}
            {onNext && (
                <button 
                    onClick={(e) => { e.stopPropagation(); onNext(); }}
                    style={{
                        position: 'absolute',
                        right: '20px',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '50%',
                        color: 'white',
                        width: '60px',
                        height: '60px',
                        fontSize: '1.8rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: '0.2s',
                        zIndex: 2010
                    }}
                    className="lightbox-nav-btn"
                    aria-label="Next Certificate"
                >
                    &#10095;
                </button>
            )}
        </div>
    );
};

export default CertificateLightbox;
