import React, { useState } from 'react';

const LiveChatWidget: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="fixed bottom-8 right-8 z-40">
            {isOpen && (
                <div className="bg-white w-80 h-96 rounded-lg shadow-2xl mb-4 flex flex-col animate-fade-in-up">
                    <div className="bg-brand-navy text-white p-4 rounded-t-lg">
                        <h3 className="font-bold">Chat with an MEOR Expert</h3>
                        <p className="text-sm opacity-80">We typically respond within a few minutes.</p>
                    </div>
                    <div className="p-4 flex-grow text-center text-brand-navy-light">
                        Live chat functionality would be integrated here.
                    </div>
                    <div className="p-4 border-t border-brand-gray-light">
                        <input type="text" placeholder="Type your message..." className="w-full px-3 py-2 border border-brand-gray rounded-md"/>
                    </div>
                </div>
            )}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="bg-brand-green text-white rounded-full w-16 h-16 flex items-center justify-center shadow-xl transform hover:scale-110 transition-transform duration-300"
                aria-label={isOpen ? "Close chat" : "Open live chat"}
            >
                {isOpen ? (
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                ) : (
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                )}
            </button>
        </div>
    );
};

export default LiveChatWidget;