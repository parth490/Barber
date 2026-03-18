// src/Components/Common/LanguageToggle.jsx
import React from 'react';
import { useRTL } from './RTLContext';

const LanguageToggle = () => {
    const { isRTL, toggleDirection } = useRTL();

    return (
        <button
            onClick={toggleDirection}
            className="px-4 py-2 bg-[var(--color-primary)] text-black rounded-lg 
                       hover:bg-[var(--color-primary-hover-bg)] transition-all duration-300"
        >
            {isRTL ? 'EN' : 'عربي'}
        </button>
    );
};

export default LanguageToggle;