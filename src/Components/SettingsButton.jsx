// // src/Components/Common/SettingsButton.jsx
// import React, { useState, useRef, useEffect } from 'react';
// import { useRTL } from './RTLContext';

// const SettingsButton = () => {
//     const [isOpen, setIsOpen] = useState(false);
//     const { isRTL, setDirection } = useRTL();
//     const modalRef = useRef(null);
//     const buttonRef = useRef(null);

//     // Close modal when clicking outside
//     useEffect(() => {
//         const handleClickOutside = (event) => {
//             if (
//                 modalRef.current && 
//                 !modalRef.current.contains(event.target) &&
//                 !buttonRef.current.contains(event.target)
//             ) {
//                 setIsOpen(false);
//             }
//         };

//         document.addEventListener('mousedown', handleClickOutside);
//         return () => document.removeEventListener('mousedown', handleClickOutside);
//     }, []);

//     // Close on escape key
//     useEffect(() => {
//         const handleEscape = (e) => {
//             if (e.key === 'Escape') setIsOpen(false);
//         };
//         document.addEventListener('keydown', handleEscape);
//         return () => document.removeEventListener('keydown', handleEscape);
//     }, []);

//     const handleToggle = () => {
//         setDirection(isRTL ? 'ltr' : 'rtl');
//     };

//     return (
//         <div className="fixed end-0 top-1/2 -translate-y-1/2 z-50">
//             {/* Settings Button */} 
//             <button ref={buttonRef} onClick={() => setIsOpen(!isOpen)}
//                 className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center ltr:rounded-l-lg rtl:rounded-r-lg border border-white/20 bg-white/10 backdrop-blur-md hover:border-[var(--color-primary)] hover:bg-white/20 transition-all duration-300 group" 
//                 aria-label="Settings"
//             >
//                 <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white/70 group-hover:text-[var(--color-primary)] transition-colors duration-300 animate-spin-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24" >
//                     <path 
//                         strokeLinecap="round" 
//                         strokeLinejoin="round" 
//                         strokeWidth={1.5} 
//                         d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" 
//                     /> 
//                     <path 
//                         strokeLinecap="round" 
//                         strokeLinejoin="round" 
//                         strokeWidth={1.5} 
//                         d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" 
//                     />
//                 </svg>
//             </button>

//             {/* Direction Modal */}
//             {isOpen && (
//                 <div ref={modalRef} className="absolute end-0 top-12 sm:top-14 bg-white rounded-md shadow-xl py-2 px-3 sm:py-3 sm:px-4 animate-fadeIn min-w-[70px] sm:min-w-[100px]">
//                     {/* RTL Toggle Row */}
//                     <div className="flex items-center justify-between gap-3">
//                         {/* Fixed RTL Text */}
//                         <span className="text-gray-700 text-sm font-medium">RTL</span> 
//                         {/* Toggle Switch with bounce animation */}
//                         <button
//                             onClick={handleToggle}
//                             className={`relative w-7 h-4 sm:w-10 sm:h-5 rounded-full transition-colors duration-300 ease-in-out
//                                 ${isRTL 
//                                     ? 'bg-[var(--color-primary)]' 
//                                     : 'bg-gray-300'
//                                 }`}
//                             aria-label={`Toggle RTL mode. Currently ${isRTL ? 'enabled' : 'disabled'}`}
//                             role="switch"
//                             aria-checked={isRTL}
//                         >
//                             {/* Toggle Knob with bounce animation */}
//                             <span 
//                                 className= {`absolute top-[2px] sm:top-[3px] w-3 h-3 sm:w-3.5 sm:h-3.5 bg-white rounded-full shadow-md 
//                                            transform transition-all duration-300 ease-[cubic-bezier(0.68,-0.55,0.265,1.55)]
//                                     ${isRTL 
//                                         ? 'translate-x-[0px] rtl:-translate-x-[0px]' 
//                                         : 'translate-x-[0px] rtl:-translate-x-[0px]'
//                                     }`}
//                             />
//                         </button>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default SettingsButton;