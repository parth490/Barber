// Components/Common/ButtonSecondary.jsx
import React from 'react';
import { ChevronRight } from 'lucide-react';

const ButtonSecondary = ({ 
    children = 'Book Now', 
    onClick, 
    icon: Icon = ChevronRight,
    showIcon = true,
    className = '',
    disabled = false,
    type = 'button'
}) => {
    return (
        <button 
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`relative overflow-hidden bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-sm font-semibold px-3 py-2 rounded-full 
                border border-[var(--color-primary)]/30
                transition-all duration-300 
                hover:bg-[var(--color-primary)] hover:text-black hover:border-[var(--color-primary)]
                hover:shadow-lg hover:shadow-[var(--color-primary)]/30
                active:scale-95
                disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
                group/btn ${className}`}
        >
            <span className="relative z-10 flex items-center gap-2">
                {children} 
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></div>
        </button>
    );
};

export default ButtonSecondary;