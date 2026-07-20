import React, { useState } from 'react';
import CertificateLightbox from './CertificateLightbox';

const CertGallery = () => {
    const [activeTab, setActiveTab] = useState('all');
    const [lightboxIndex, setLightboxIndex] = useState(null);

    // Build the full credentials list
    const certs = [];
    for (let i = 1; i <= 28; i++) {
        if (i >= 22 && i <= 27) {
            certs.push({
                src: `/Certi${i}.jpg.jpeg`,
                type: 'certification',
                title: `Certification ${i}`
            });
        } else {
            certs.push({
                src: `/Certi${i}.jpg`,
                type: 'certification',
                title: `Certification ${i}`
            });
        }
    }
    certs.push({
        src: '/CertificateWithGroup.png',
        type: 'certification',
        title: 'Certificate with Group'
    });

    const internships = [
        { src: '/Internship1.jpg', type: 'internship', title: 'Internship Certificate 1' },
        { src: '/internship2.png', type: 'internship', title: 'Internship Certificate 2' },
        { src: '/internship3.jpeg', type: 'internship', title: 'Internship Certificate 3' },
        { src: '/Internship4.jpeg', type: 'internship', title: 'Internship Certificate 4' },
        { src: '/Particpaction.jpg', type: 'internship', title: 'Participation Certificate' }
    ];

    const offerLetters = [
        { src: '/Offerletter1.jpeg', type: 'offer_letter', title: 'Offer Letter Details' },
        { src: '/Offerletter2.png', type: 'offer_letter', title: 'Offer Letter Form' },
        { src: '/Offerletter3.jpg', type: 'offer_letter', title: 'Offer Letter Confirmation' },
        { src: '/OfferMail.jpg', type: 'offer_letter', title: 'Offer Email' }
    ];

    const awards = [
        { src: '/Award1.jpeg', type: 'award', title: 'Award 1' },
        { src: '/Award2.jpeg', type: 'award', title: 'Award 2' },
        { src: '/Award3.jpeg', type: 'award', title: 'Award 3' },
        { src: '/Award4.jpeg', type: 'award', title: 'Award 4' },
        { src: '/Award5.jpeg', type: 'award', title: 'Award 5' },
        { src: '/Award6.jpeg', type: 'award', title: 'Award 6' }
    ];

    const allItems = [...certs, ...internships, ...offerLetters, ...awards];

    // Filter items based on selected tab
    const filteredItems = activeTab === 'all'
        ? allItems
        : allItems.filter(item => item.type === activeTab);

    const handlePrev = () => {
        setLightboxIndex(prev => (prev > 0 ? prev - 1 : filteredItems.length - 1));
    };

    const handleNext = () => {
        setLightboxIndex(prev => (prev < filteredItems.length - 1 ? prev + 1 : 0));
    };

    const tabStyles = (tabName) => ({
        padding: '10px 25px',
        margin: '0 5px 10px 5px',
        background: activeTab === tabName ? 'var(--neon-cyan)' : 'transparent',
        color: activeTab === tabName ? '#000' : 'var(--text-main)',
        border: `2px solid ${activeTab === tabName ? 'var(--neon-cyan)' : '#444'}`,
        borderRadius: '25px',
        cursor: 'pointer',
        fontWeight: '600',
        fontFamily: "'Orbitron', sans-serif",
        textTransform: 'uppercase',
        transition: 'all 0.3s ease',
        boxShadow: activeTab === tabName ? '0 0 15px var(--neon-cyan)' : 'none'
    });

    return (
        <div>
            {/* Tab Filters */}
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                flexWrap: 'wrap',
                marginBottom: '40px',
                gap: '10px'
            }}>
                <button style={tabStyles('all')} onClick={() => setActiveTab('all')}>All ({allItems.length})</button>
                <button style={tabStyles('certification')} onClick={() => setActiveTab('certification')}>Certifications ({certs.length})</button>
                <button style={tabStyles('internship')} onClick={() => setActiveTab('internship')}>Internships ({internships.length})</button>
                <button style={tabStyles('offer_letter')} onClick={() => setActiveTab('offer_letter')}>Offer Letters ({offerLetters.length})</button>
                <button style={tabStyles('award')} onClick={() => setActiveTab('award')}>Awards ({awards.length})</button>
            </div>

            {/* Grid Container */}
            <div className="cert-gallery">
                {filteredItems.map((item, index) => (
                    <div 
                        key={item.src} 
                        className="gallery-item-wrapper"
                        onClick={() => setLightboxIndex(index)}
                        style={{
                            position: 'relative',
                            overflow: 'hidden',
                            borderRadius: '12px',
                            cursor: 'pointer'
                        }}
                    >
                        <img 
                            src={item.src} 
                            alt={item.title} 
                            loading="lazy"
                        />
                        {/* Overlay with dynamic neon border on hover handled in CSS, title shown on hover */}
                        <div className="gallery-item-overlay">
                            <span className="gallery-item-title">{item.title}</span>
                            <span className="gallery-item-icon"><i className="fas fa-search-plus"></i></span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Lightbox Component */}
            {lightboxIndex !== null && (
                <CertificateLightbox
                    imageSrc={filteredItems[lightboxIndex].src}
                    altText={filteredItems[lightboxIndex].title}
                    onClose={() => setLightboxIndex(null)}
                    onPrev={filteredItems.length > 1 ? handlePrev : null}
                    onNext={filteredItems.length > 1 ? handleNext : null}
                />
            )}
        </div>
    );
};

export default CertGallery;
