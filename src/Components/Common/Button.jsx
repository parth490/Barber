import React from 'react';

const Button = ({
    children,
    onClick,
    icon,
    type = 'button',
    disabled = false,
    size = 'md',
    className = '',
}) => {
    const sizeClasses = {
        sm: 'px-3 py-2',
        md: 'px-4 py-2.5',
        lg: 'px-6 py-3',
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled} 
            className={`
                relative overflow-hidden rounded-full
                text-black bg-[var(--color-primary)]
                flex items-center justify-center gap-2 font-medium
                ${sizeClasses[size]}
                transition-all duration-500
                disabled:opacity-50 disabled:cursor-not-allowed
                before:absolute before:inset-0
                before:m-auto before:h-0 before:w-0
                before:rounded-full before:bg-[#be8a2eb6]
                before:duration-500 before:ease-out
                hover:text-white hover:before:h-40 hover:before:w-[1000px]
                ${className}
            `}
        >
            {/* CONTENT LAYER */}
            <span className="text-sm relative z-10 flex items-center gap-2">
                {icon &&
                    React.cloneElement(icon, {
                        className: 'w-4 h-4 md:w-5 md:h-5 lg:w-5 lg:h-5',
                        fill: 'currentColor',
                    })}
                {children}
            </span>
        </button>
    );
};

export default Button;
