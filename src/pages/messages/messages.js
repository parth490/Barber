// Pages/Messages/Messages.jsx
import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
    Search,
    Send,
    Paperclip,
    Smile,
    MoreVertical,
    Check,
    CheckCheck,
    ChevronLeft,
    Phone,
    Video,
    Info
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

// =========== //
// Constants //
// =========== //

// ======================== //
     // Sub Components //
// ======================== //

// Conversation Item Component
const ConversationItem = ({ conversation, isSelected, onClick, t }) => (
    <div
        onClick={onClick}
        className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-300 ${
            isSelected
                ? 'bg-[var(--color-primary)]/20'
                : 'hover:bg-white/5'
        }`}
    >
        <div className="relative flex-shrink-0">
            <img
                src={conversation.avatar}
                alt={conversation.nameKey ? t(`Messages.conversations.${conversation.nameKey}`) : conversation.name}
                className="w-12 h-12 rounded-full object-cover"
            />
            {conversation.online && (
                <span className="absolute bottom-0 end-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0D0D1A]"></span>
            )}
        </div>
        <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-2">
                <h4 className=" font-medium text-sm truncate">
                    {conversation.nameKey ? t(`Messages.conversations.${conversation.nameKey}`) : conversation.name}
                </h4>
                <span className="text-white/40 text-xs">{conversation.time}</span>
            </div>
            <div className="flex items-center justify-between">
                <p className="text-white/60 text-xs truncate">
                    {conversation.lastMessageKey ? t(`Messages.conversations.${conversation.lastMessageKey}`) : conversation.lastMessage}
                </p>
                {conversation.unread > 0 && (
                    <span className="w-5 h-5 bg-[var(--color-primary)] text-black text-xs font-bold rounded-full flex items-center justify-center flex-shrink-0 ms-2">
                        {conversation.unread}
                    </span>
                )}
            </div>
        </div>
    </div>
);

// Message Bubble Component //
const MessageBubble = ({ message, t }) => {
    const isMe = message.senderId === 'me';
    return (
        <div className={`flex ${isMe ? 'justify-end' : 'justify-start'} mb-3`}>
            <div className={`max-w-[75%] ${isMe ? 'order-2' : 'order-1'}`}>
                <div className={`px-4 py-2.5 rounded-2xl ${
                    isMe
                        ? 'bg-[var(--color-primary)] text-black ltr:rounded-br-md rtl:rounded-bl-md'
                        : 'bg-white/10  ltr:rounded-bl-md rtl:rounded-br-md'
                }`}>
                    <p className="text-sm"> {message.textKey ? t(`Messages.chatMessages.${message.textKey}`) : message.text}</p>
                </div>
                <div className={`flex items-center gap-1 mt-1 ${isMe ? 'justify-end' : 'justify-start'}`}>
                    <span className="text-white/40 text-[10px]">{message.time}</span>
                    {isMe && (
                        message.status === 'read'
                            ? <CheckCheck className="w-3 h-3 text-blue-400" />
                            : <Check className="w-3 h-3 text-white/40" />
                    )}
                </div>
            </div>
        </div>
    );
};

  // =================== //
// == Main Component == //
  // =================== //
const Messages = () => {
    const { t } = useTranslation('Messages');
    const [selectedConversation, setSelectedConversation] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [messageInput, setMessageInput] = useState('');
    const [showChat, setShowChat] = useState(false);
    const messagesEndRef = useRef(null);

    // Memoized conversation data
    const conversationsData = useMemo(() => [
        {
            id: 1,
            name: 'Lunagariya Saxi',
            nameKey: 'name1',
            avatar: '/assets/images/chat-avatar-1.png',
            lastMessage: 'Hey, you there?',
            lastMessageKey: 'conv1',
            time: '4:43 PM',
            unread: 2,
            online: true,
        },
        {
            id: 2,
            name: 'Christina',
            nameKey: 'name2',
            avatar: '/assets/images/chat-avatar-2.png',
            lastMessage: 'Hey, you there?',
            lastMessageKey: 'conv2',
            time: '4:43 PM',
            unread: 1,
            online: false,
        },
        {
            id: 3,
            name: 'LuxeCuts Studio',
            nameKey: 'name3',
            avatar: '/assets/images/chat-avatar-3.png',
            lastMessage: 'Your appointment is confirmed for tomorrow at 3 PM',
            lastMessageKey: 'conv3',
            time: '2:30 PM',
            unread: 0,
            online: true,
        },
        {
            id: 4,
            name: 'Glam Salon Support',
            nameKey: 'name4',
            avatar: '/assets/images/chat-avatar-4.png',
            lastMessage: 'Thank you for your booking!',
            lastMessageKey: 'conv4',
            time: 'Yesterday',
            unread: 0,
            online: false,
        },
        {
            id: 5,
            name: 'Elite Cuts Team',
            nameKey: 'name5',
            avatar: '/assets/images/chat-avatar-5.png',
            lastMessage: 'We have a special offer for you this weekend!',
            lastMessageKey: 'conv5',
            time: '3:15 PM',
            unread: 3,
            online: true,
        },
        {
            id: 6,
            name: 'Sarah Mitchell',
            nameKey: 'name6',
            avatar: '/assets/images/chat-avatar-6.png',
            lastMessage: 'Thanks for the amazing haircut!',
            lastMessageKey: 'conv6',
            time: '11:20 AM',
            unread: 0,
            online: false,
        },
        {
            id: 7,
            name: 'Urban Style Support',
            nameKey: 'name7',
            avatar: '/assets/images/chat-avatar-7.png',
            lastMessage: 'Your feedback has been received. Thank you!',
            lastMessageKey: 'conv7',
            time: 'Yesterday',
            unread: 0,
            online: true,
        },
        {
            id: 8,
            name: 'Bliss Beauty Team',
            nameKey: 'name8',
            avatar: '/assets/images/chat-avatar-8.png',
            lastMessage: 'Reminder: Your appointment is in 2 hours',
            lastMessageKey: 'conv8',
            time: '9:00 AM',
            unread: 1,
            online: true,
        },
    ], [t]);

    // Memoized messages data
    const messagesData = useMemo(() => [
        {
            id: 1,
            senderId: 'other',
            text: 'hello',
            textKey: 'msg1',
            time: '5:03 PM',
            status: 'read',
        },
        {
            id: 2,
            senderId: 'me',
            text: 'Hi, How are you?',
            textKey: 'msg2',
            time: '5:04 PM',
            status: 'read',
        },
        {
            id: 3,
            senderId: 'other',
            text: 'I am good, thanks! I wanted to confirm your appointment for tomorrow.',
            textKey: 'msg3',
            time: '5:05 PM',
            status: 'read',
        },
        {
            id: 4,
            senderId: 'me',
            text: 'Yes, I will be there at 3 PM',
            textKey: 'msg4',
            time: '5:06 PM',
            status: 'delivered',
        },
        {
            id: 5,
            senderId: 'other',
            text: 'Perfect! We have reserved the premium styling package for you.',
            textKey: 'msg5',
            time: '5:07 PM',
            status: 'read',
        },
        {
            id: 6,
            senderId: 'me',
            text: 'That sounds great! Can I also add a beard trim?',
            textKey: 'msg6',
            time: '5:08 PM',
            status: 'read',
        },
        {
            id: 7,
            senderId: 'other',
            text: 'Absolutely! I have added the beard trim to your appointment. The total will be $75.',
            textKey: 'msg7',
            time: '5:09 PM',
            status: 'read',
        },
        {
            id: 8,
            senderId: 'me',
            text: 'Perfect, see you tomorrow then! 👍',
            textKey: 'msg8',
            time: '5:10 PM',
            status: 'delivered',
        },
    ], [t]);

    const [messages, setMessages] = useState(messagesData);

    // Filter conversations based on search
    const filteredConversations = conversationsData.filter(conv =>
        conv.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Scroll to bottom of messages
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (showChat) {
            scrollToBottom();
        }
    }, [messages, showChat]);

    // Handle send message
    const handleSendMessage = () => {
        if (messageInput.trim()) {
            const newMessage = {
                id: messages.length + 1,
                senderId: 'me',
                text: messageInput,
                time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
                status: 'delivered',
            };
            setMessages([...messages, newMessage]);
            setMessageInput('');
        }
    };

    // Handle conversation click
    const handleConversationClick = (conversation) => {
        setSelectedConversation(conversation);
        setShowChat(true);
    };

    // Handle back from chat
    const handleBackFromChat = () => {
        setShowChat(false);
    };

    return (
        <section className="messages-page min-h-screen pt-20 pb-8">
            <div className="container mx-auto px-4">
                {/* Page Header */}
                <div className="mb-5">
                    <h2 className="font-medium mb-2">{t('Messages.pageTitle')}</h2>
                    <p className="text-white/60 text-sm">{t('Messages.pageSubtitle')}</p>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 lg:gap-6">
                    
                    {/* Left Panel - Conversations List */}
                    <div className={`lg:col-span-1 ${showChat ? 'hidden lg:block' : ''}`}> 
                        <div className="relative mb-4">
                            <Search className="absolute start-3 !top-1/2 !-translate-y-1/2 w-5 h-5 text-white/40"/>
                            <input type="text" placeholder={t('Messages.searchPlaceholder')} value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl ps-10 pe-4 py-3  text-sm placeholder:text-white/40 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                            />
                        </div>

                        {/* Conversations List */}
                        <div className="bg-[#0D0D1A] rounded-2xl border border-white/10 p-3 max-h-[calc(100vh-240px)] overflow-y-auto scrollbar-modal modal-scrollbar scrollbar-hide">
                            <div className="space-y-1">
                                {filteredConversations.length > 0 ? (
                                    filteredConversations.map((conversation) => (
                                        <ConversationItem
                                            key={conversation.id}
                                            conversation={conversation}
                                            isSelected={selectedConversation?.id === conversation.id}
                                            onClick={() => handleConversationClick(conversation)}
                                            t={t}
                                        />
                                    ))
                                ) : (
                                    <div className="text-center py-8">
                                        <Send className="w-12 h-12 text-white/20 mx-auto mb-3" />
                                        <p className="text-white/50 text-sm">{t('Messages.noConversationsFound')}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Panel - Chat */}
                    <div className={`lg:col-span-2 ${!showChat && !selectedConversation ? 'hidden lg:block' : ''}`}>
                        {selectedConversation ? (
                            // Chat View
                            <div className="bg-[#0D0D1A] rounded-2xl border border-white/10 overflow-hidden h-[calc(100vh-180px)] flex flex-col">
                                {/* Chat Header */}
                                <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-white/10 bg-[#0D0D1A]">
                                    <div className="flex items-center gap-2 flex-1 min-w-0"> 
                                        <button onClick={handleBackFromChat} className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors flex-shrink-0" >
                                            <ChevronLeft className="w-5 h-5  rtl:-scale-x-100" />
                                        </button> 
                                        <div className="relative flex-shrink-0">
                                            <img
                                                src={selectedConversation.avatar}
                                                alt={selectedConversation.nameKey ? t(`Messages.conversations.${selectedConversation.nameKey}`) : selectedConversation.name}
                                                className="w-10 h-10 rounded-full object-cover"
                                            />
                                            {selectedConversation.online && (
                                                <span className="absolute bottom-0 end-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0D0D1A]"></span>
                                            )}
                                        </div>
                                        {/* Chat Header End */}
                                        <div className="min-w-0">
                                            <h4 className="font-medium text-sm truncate">
                                                {selectedConversation.nameKey ? t(`Messages.conversations.${selectedConversation.nameKey}`) : selectedConversation.name}
                                            </h4>
                                            <p className={`text-xs ${selectedConversation.online ? 'text-green-400' : 'text-white/40'}`}>
                                                {selectedConversation.online ? t('Messages.online') : t('Messages.offline')}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 flex-shrink-0">
                                        <button className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                                            <Phone className="w-4 h-4 text-white" />
                                        </button>
                                        <button className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                                            <Video className="w-4 h-4 text-white" />
                                        </button>
                                    </div>
                                </div>

                                {/* Date Separator */}
                                <div className="flex items-center justify-center py-3 bg-[#0a0a12]">
                                    <span className="bg-white/10 text-white/50 text-xs px-3 py-1 rounded-full">
                                        {t('Messages.today')}
                                    </span>
                                </div>

                                {/* Messages */}
                                <div className="flex-1 overflow-y-auto px-4 py-2 bg-[#0a0a12] scrollbar-modal modal-scrollbar scrollbar-hide">
                                    {messages.map((message) => (
                                        <MessageBubble key={message.id} message={message} t={t} />
                                    ))}
                                    <div ref={messagesEndRef} />
                                </div>

                                {/* Message Input */}
                                <div className="px-4 py-3 border-t border-white/10 bg-[#0D0D1A]">
                                    <div className="flex items-center gap-2">
                                        <button className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors flex-shrink-0">
                                            <Paperclip className="w-5 h-5 text-white/60" />
                                        </button> 
                                        <div className="flex-1 relative">
                                            <input
                                                type="text"
                                                placeholder={t('Messages.typePlaceholder')}
                                                value={messageInput}
                                                onChange={(e) => setMessageInput(e.target.value)}
                                                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                                className="w-full bg-white/5 border border-white/10 rounded-full ps-4 pe-10 py-2.5  text-sm placeholder:text-white/40 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                                            />
                                            <button className="absolute end-3 top-1/2 -translate-y-1/2">
                                                <Smile className="w-5 h-5 text-white/40 hover:text-white/60 transition-colors" />
                                            </button>
                                        </div>
                                        <button
                                            onClick={handleSendMessage}
                                            disabled={!messageInput.trim()}
                                            className="w-10 h-10 bg-[var(--color-primary)] rounded-full flex items-center justify-center hover:bg-[var(--color-primary-hover-bg)] transition-colors flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
                                        > 
                                            <Send className="w-5 h-5 text-black rtl:-scale-x-100" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            // Empty State
                            <div className="bg-[#0D0D1A] rounded-2xl border border-white/10 h-[calc(100vh-180px)] flex items-center justify-center">
                                <div className="text-center px-4">
                                    <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Send className="w-12 h-12 text-white/20" />
                                    </div>
                                    <h3 className=" font-medium text-lg mb-2">{t('Messages.selectConversation')}</h3>
                                    <p className="text-white/50 text-sm max-w-xs mx-auto">
                                        {t('Messages.selectConversationDesc')}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Messages;