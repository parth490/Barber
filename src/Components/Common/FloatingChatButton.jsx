// Components/Common/FloatingChatButton.jsx
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

const FloatingChatButton = () => {
    const { t } = useTranslation('chatBox');
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);

    // Set initial message when translation is ready
    useEffect(() => {
        setMessages((prev) => {
            if (prev.length === 0) {
                return [{
                    id: 1,
                    type: 'bot',
                    text: t('ChatBox.initialMessage'),
                    time: t('ChatBox.today'),
                }];
            }
            // Update the first bot message when language changes
            return [
                { ...prev[0], text: t('ChatBox.initialMessage'), time: t('ChatBox.today') },
                ...prev.slice(1),
            ];
        });
    }, [t]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);
     
    // Auto-scroll to bottom when new messages arrive // 
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Focus input when chat opens
    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    // Bot responses based on keywords
    const getBotResponse = (userMessage) => {
        const lowerMessage = userMessage.toLowerCase();  
        if (lowerMessage.includes('book') || lowerMessage.includes('appointment')) {
            return t('ChatBox.responses.booking');
        } else if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('rate')) {
            return t('ChatBox.responses.pricing');
        } else if (lowerMessage.includes('hour') || lowerMessage.includes('time') || lowerMessage.includes('open')) {
            return t('ChatBox.responses.hours');
        } else if (lowerMessage.includes('location') || lowerMessage.includes('address') || lowerMessage.includes('where')) {
            return t('ChatBox.responses.location');
        } else if (lowerMessage.includes('service')) {
            return t('ChatBox.responses.services');
        } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
            return t('ChatBox.responses.greeting');
        } else if (lowerMessage.includes('thank')) {
            return t('ChatBox.responses.thanks');
        } else if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye')) {
            return t('ChatBox.responses.goodbye');
        } else {
            return t('ChatBox.responses.default');
        }
    };
    
    // Handle send message
    const handleSendMessage = () => {
        if (inputValue.trim()) {
            const userMessage = {
                id: messages.length + 1,
                type: 'user',
                text: inputValue,
                time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
            }; 
            setMessages((prev) => [...prev, userMessage]);
            setInputValue('');
            setIsTyping(true);
            
            // Simulate bot typing delay
            setTimeout(() => {
                const botResponse = {
                    id: messages.length + 2,
                    type: 'bot',
                    text: getBotResponse(inputValue),
                    time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
                };
                setMessages((prev) => [...prev, botResponse]);
                setIsTyping(false);
            }, 1000 + Math.random() * 1000);
        }
    };

    // Handle key press
    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    // Quick action buttons
    const quickActions = useMemo(() => [
        { label: t('ChatBox.quickActions.bookAppointment'), message: t('ChatBox.quickMessages.bookAppointment') },
        { label: t('ChatBox.quickActions.services'), message: t('ChatBox.quickMessages.services') },
        { label: t('ChatBox.quickActions.pricing'), message: t('ChatBox.quickMessages.pricing') },
        { label: t('ChatBox.quickActions.location'), message: t('ChatBox.quickMessages.location') },
    ], [t]);
     
    return (
        <div className="fixed bottom-6 end-2 xs:end-6 z-50">
            {/* Chat Window */}
            <div
                className={`absolute bottom-14 sm:bottom-20 end-0 w-[300px] xs:w-[380px] bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 transform ltr:origin-bottom-right rtl:origin-bottom-left ${
                    isOpen 
                        ? 'scale-100 opacity-100 visible' 
                        : 'scale-95 opacity-0 invisible'
                }`}
            >
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 rtl:bg-gradient-to-l px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                            <Bot className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h4 className="text-white font-semibold text-sm">{t('ChatBox.title')}</h4>
                            <div className="flex items-center gap-1">
                                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                                <span className="text-white/80 text-xs">{t('ChatBox.status')}</span>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                    >
                        <X className="w-5 h-5 text-white" />
                    </button>
                </div>

                {/* Messages Container */}
                <div className="h-[350px] overflow-y-auto p-4 bg-gray-50">
                    {/* Date Separator */}
                    <div className="flex justify-center mb-4">
                        <span className="bg-gray-200 text-gray-500 text-xs px-3 py-1 rounded-full">
                            {t('ChatBox.today')}
                        </span>
                    </div> 
                    {/* Messages */}
                    {messages.map((message) => (
                        <div key={message.id} className={`flex mb-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`} >
                            {message.type === 'bot' && (
                                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center me-2 flex-shrink-0">
                                    <Bot className="w-4 h-4 text-white" />
                                </div>
                            )}
                            <div
                                className={`max-w-[75%] px-4 py-2.5 rounded-2xl ${
                                    message.type === 'user'
                                        ? 'bg-blue-500 text-white ltr:rounded-br-md rtl:rounded-bl-md'
                                        : 'bg-white text-gray-800 ltr:rounded-bl-md rtl:rounded-br-md shadow-sm border border-gray-100'
                                }`}
                            >
                                <p className="text-sm leading-relaxed">{message.text}</p>
                            </div>
                        </div>
                    ))} 
                    {/* Typing Indicator */}
                    {isTyping && (
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                                <Bot className="w-4 h-4 text-white" />
                            </div>
                            <div className="bg-white px-4 py-3 rounded-2xl ltr:rounded-bl-md rtl:rounded-br-md shadow-sm border border-gray-100">
                                <div className="flex items-center gap-1">
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                                </div>
                            </div>
                        </div>
                    )} 
                    <div ref={messagesEndRef} />
                </div>

                {/* Quick Actions */}
                {messages.length <= 2 && (
                    <div className="px-4 py-2 bg-gray-50 border-t border-gray-100">
                        <div className="flex flex-wrap gap-2">
                            {quickActions.map((action, index) => (
                                <button
                                    key={index}
                                    onClick={() => {
                                        setInputValue(action.message);
                                        setTimeout(() => handleSendMessage(), 100);
                                    }}
                                    className="bg-white border border-gray-200 text-gray-700 text-xs px-3 py-1.5 rounded-full hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-colors"
                                >
                                    {action.label}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Input Area */}
                <div className="px-4 py-3 bg-white border-t border-gray-100">
                    <div className="flex items-center gap-2">
                        <input
                            ref={inputRef}
                            type="text"
                            placeholder={t('ChatBox.inputPlaceholder')}
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                            className="flex-1 bg-gray-100 border-0 rounded-full px-4 py-2.5 text-gray-800 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                        <button
                            onClick={handleSendMessage}
                            disabled={!inputValue.trim()}
                            className="w-10 h-10 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 rounded-full flex items-center justify-center transition-colors disabled:cursor-not-allowed"
                        >
                            <Send className="w-5 h-5 text-white rtl:rotate-180" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Floating Button */}
            <button onClick={() => setIsOpen(!isOpen)} className="relative group" >
                {/* Pulse Animation */}
                {!isOpen && (
                    <span className="absolute inset-0 rounded-full bg-[var(--color-primary)] animate-ping opacity-20"></span>
                )} 
                {/* Button */}
                <div
                    className={`relative w-10 h-10 sm:w-14 sm:h-14 bg-[var(--color-primary)] rounded-full flex items-center justify-center shadow-lg shadow-[var(--color-primary)]/30 transition-all duration-300 hover:scale-110 ${
                        isOpen ? 'rotate-0' : ''
                    }`}
                >
                    {isOpen ? (
                        <X className="w-4 h-4 sm:w-6 sm:h-6 text-black transition-transform duration-300" />
                    ) : (
                        <MessageCircle className="w-4 h-4 sm:w-6 sm:h-6 text-black rtl:scale-x-[-1]" />
                    )} 
                    {/* Unread Badge */}
                    {!isOpen && messages.length > 1 && (
                        <span className="absolute -top-1 -end-1 w-4 h-4 sm:w-5 sm:h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                            {messages.length - 1 > 9 ? '9+' : messages.length - 1}
                        </span>
                    )}
                </div> 
                {/* Tooltip */}
                {!isOpen && (
                    <span className="absolute end-full me-3 top-1/2 -translate-y-1/2 bg-[#1a1a1a] text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                        {t('ChatBox.tooltip')}
                        <span className="absolute start-full top-1/2 -translate-y-1/2 ltr:-translate-x-1 rtl:translate-x-1 border-4 border-transparent ltr:border-l-[#1a1a1a] rtl:border-r-[#1a1a1a]"></span>
                    </span>
                )}
            </button>
        </div>
    );
};

export default FloatingChatButton;