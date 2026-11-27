import React, { useState } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { useChatContext } from '../context/ChatContext';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const Chatbot: React.FC = () => {
  const { addSupportRequest } = useChatContext();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! Welcome to Blue Key Interior Design. How can I help you today?',
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isCollectingInfo, setIsCollectingInfo] = useState(false);
  const [collectedInfo, setCollectedInfo] = useState({
    name: '',
    phone: '',
    email: '',
    address: ''
  });
  const [currentField, setCurrentField] = useState('');

  const predefinedResponses = {
    greeting: [
      "Hello! How can I assist you with your interior design needs?",
      "Hi there! I'm here to help you with any questions about our services.",
      "Welcome! What can I help you with today?"
    ],
    services: [
      "We offer complete interior design services for all rooms including living rooms, kitchens, bedrooms, bathrooms, and more. Each design is customized to your style and needs.",
      "Our services include space planning, furniture selection, color consultation, lighting design, and complete room makeovers."
    ],
    pricing: [
      "Our pricing varies based on the scope and size of your project. Would you like to schedule a consultation for a personalized quote?",
      "We offer competitive pricing tailored to your budget. Let me connect you with our team for detailed pricing information."
    ],
    process: [
      "Our design process includes: 1) Initial consultation, 2) Design concept creation, 3) Material selection, 4) Implementation, and 5) Final styling.",
      "We start with understanding your vision, then create detailed designs and help you bring them to life."
    ]
  };

  const getRandomResponse = (category: keyof typeof predefinedResponses) => {
    const responses = predefinedResponses[category];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return getRandomResponse('greeting');
    }
    
    if (message.includes('service') || message.includes('what do you do') || message.includes('help')) {
      return getRandomResponse('services');
    }
    
    if (message.includes('price') || message.includes('cost') || message.includes('pricing')) {
      return getRandomResponse('pricing');
    }
    
    if (message.includes('process') || message.includes('how') || message.includes('work')) {
      return getRandomResponse('process');
    }
    
    if (message.includes('support') || message.includes('contact') || message.includes('speak') || message.includes('help me')) {
      setIsCollectingInfo(true);
      setCurrentField('name');
      return "I'd be happy to connect you with our support team! First, could you please provide your full name?";
    }
    
    return "That's a great question! For detailed information about that, I'd recommend speaking with our design specialists. Would you like me to connect you with our support team?";
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    if (isCollectingInfo) {
      handleInfoCollection(inputMessage);
    } else {
      const botResponse = getBotResponse(inputMessage);
      
      setTimeout(() => {
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: botResponse,
          isBot: true,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
      }, 1000);
    }

    setInputMessage('');
  };

  const handleInfoCollection = (input: string) => {
    const fields = ['name', 'phone', 'email', 'address'];
    const currentIndex = fields.indexOf(currentField);
    
    setCollectedInfo(prev => ({ ...prev, [currentField]: input }));

    if (currentIndex < fields.length - 1) {
      const nextField = fields[currentIndex + 1];
      setCurrentField(nextField);
      
      const prompts = {
        phone: "Thank you! Now, could you please provide your phone number?",
        email: "Great! What's your email address?",
        address: "Perfect! Finally, could you provide your address?"
      };
      
      setTimeout(() => {
        const botMessage: Message = {
          id: Date.now().toString(),
          text: prompts[nextField as keyof typeof prompts],
          isBot: true,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
      }, 500);
    } else {
      // All info collected
      const finalInfo = { ...collectedInfo, address: input };
      addSupportRequest({
        ...finalInfo,
        category: 'Chat Support',
        message: 'Customer contacted via chatbot',
        timestamp: new Date().toISOString()
      });
      
      setTimeout(() => {
        const botMessage: Message = {
          id: Date.now().toString(),
          text: "Thank you for providing all the information! Our support team has been notified and will contact you shortly. Is there anything else I can help you with?",
          isBot: true,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
      }, 500);
      
      setIsCollectingInfo(false);
      setCurrentField('');
      setCollectedInfo({ name: '', phone: '', email: '', address: '' });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 w-16 h-16 bg-blue-900 hover:bg-blue-800 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-40 ${isOpen ? 'hidden' : ''}`}
      >
        <MessageCircle className="w-8 h-8" />
      </button>

      {/* Chat window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[32rem] bg-white rounded-xl shadow-2xl border border-gray-200 z-50 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-blue-900 text-white rounded-t-xl">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold">Blue Key Assistant</h3>
                <p className="text-xs text-blue-200">Online now</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-blue-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div className={`flex items-start space-x-2 max-w-[80%] ${message.isBot ? '' : 'flex-row-reverse space-x-reverse'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${message.isBot ? 'bg-blue-100' : 'bg-gray-100'}`}>
                    {message.isBot ? <Bot className="w-4 h-4 text-blue-900" /> : <User className="w-4 h-4 text-gray-600" />}
                  </div>
                  <div
                    className={`px-3 py-2 rounded-lg ${
                      message.isBot
                        ? 'bg-gray-100 text-gray-800'
                        : 'bg-blue-900 text-white'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
              <button
                onClick={handleSendMessage}
                className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-lg transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;