import React from 'react';

const Loading = () => {
    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-[#0a0a0a] via-[#111111] to-[#0a0a0a]">
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 overflow-hidden opacity-10">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--color-primary)] rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--color-primary)] rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            {/* Main Loading Content */}
            <div className="relative z-10 flex flex-col items-center gap-8">
                {/* Barber Pole SVG Animation */}
                <div className="relative">
                    {/* Rotating Scissors */}
                    <svg
                        className="w-24 h-24 sm:w-32 sm:h-32 animate-spin-slow"
                        viewBox="0 0 100 100"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{ animationDuration: '3s' }}
                    >
                        {/* Outer Circle */}
                        <circle
                            cx="50"
                            cy="50"
                            r="45"
                            stroke="url(#gradient)"
                            strokeWidth="2"
                            fill="none"
                            strokeDasharray="283"
                            strokeDashoffset="0"
                            className="animate-dash"
                        />

                        {/* Scissors Icon */}
                        <g transform="translate(30, 30)">
                            <path
                                d="M15 14C16.1 14 17 13.1 17 12C17 10.9 16.1 10 15 10C13.9 10 13 10.9 13 12C13 13.1 13.9 14 15 14ZM15 16C13.9 16 13 16.9 13 18C13 19.1 13.9 20 15 20C16.1 20 17 19.1 17 18C17 16.9 16.1 16 15 16ZM19.5 12.5L28 21L29 20L20.5 11.5L19.5 12.5ZM19.5 17.5L28 9L29 10L20.5 18.5L19.5 17.5Z"
                                fill="var(--color-primary)"
                                className="animate-pulse"
                            />
                        </g>

                        {/* Gradient Definition */}
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="1" />
                                <stop offset="50%" stopColor="var(--color-primary)" stopOpacity="0.5" />
                                <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="1" />
                            </linearGradient>
                        </defs>
                    </svg>

                    {/* Pulsing Glow Effect */}
                    <div className="absolute inset-0 -z-10">
                        <div className="absolute inset-0 bg-[var(--color-primary)] rounded-full blur-2xl opacity-30 animate-ping" style={{ animationDuration: '2s' }}></div>
                    </div>
                </div>

                {/* Loading Text */}
                <div className="flex flex-col items-center gap-4">
                    <h2
                        className="text-2xl sm:text-3xl font-serif font-bold bg-clip-text text-transparent animate-gradient"
                        style={{
                            backgroundImage: `linear-gradient(90deg, var(--color-primary), #ffffff, var(--color-primary))`,
                            backgroundSize: '200% 100%',
                            WebkitBackgroundClip: 'text',
                            backgroundClip: 'text'
                        }}
                    >
                        Loading...
                    </h2>

                    {/* Animated Dots */}
                    <div className="flex gap-2">
                        <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-[var(--color-primary)] animate-bounce" style={{ animationDelay: '0s' }}></div>
                        <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-[var(--color-primary)] animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-[var(--color-primary)] animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="w-64 sm:w-80 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-[var(--color-primary)] via-white to-[var(--color-primary)] rounded-full animate-loading-bar"
                        style={{
                            backgroundSize: '200% 100%',
                        }}
                    ></div>
                </div>
            </div>

        </div>
    );
};

export default Loading;
