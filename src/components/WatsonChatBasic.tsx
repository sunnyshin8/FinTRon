'use client';

import { useEffect, useRef, useState } from 'react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'watson';
  timestamp: Date;
}

export default function WatsonChatBasic() {
  const containerRef = useRef<HTMLDivElement>(null);
  const initRef = useRef(false);
  const [status, setStatus] = useState<'loading' | 'error' | 'loaded' | 'fallback'>('loading');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState<string>('');
  const [watsonReady, setWatsonReady] = useState<boolean>(false);
  const fallbackTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Simulate Watson response (replace with actual Watson API call)
    setTimeout(() => {
      const watsonResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: `I understand you're asking about "${inputText}". As your FinTRon AI Banking Assistant, I'm here to help with banking services, account management, and financial advice. How can I assist you further?`,
        sender: 'watson',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, watsonResponse]);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  useEffect(() => {
    if (initRef.current || typeof window === 'undefined') return;
    initRef.current = true;

    const containerId = `watson-${Date.now()}`;
    console.log('🚀 Initializing Watson with ID:', containerId);
    
    if (containerRef.current) {
      containerRef.current.id = containerId;
    }

    // Clear any existing configuration
    if ('wxOConfiguration' in window) {
      delete (window as any).wxOConfiguration;
    }
    
    // Remove any existing scripts
    const existingScripts = document.querySelectorAll('script[src*="wxoLoader"]');
    existingScripts.forEach(script => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    });

    // Set fresh configuration
    (window as any).wxOConfiguration = {
      orchestrationID: "20251121-1724-3821-001a-8a5063b8d4c2_20251121-1727-1734-909f-b7b61433a9dc",
      hostURL: "https://ap-south-1.dl.watson-orchestrate.ibm.com",
      rootElementID: containerId,
      chatOptions: {
        agentId: "aa164210-0d9b-467a-90eb-352476b74c0b"
      }
    };

    console.log('📝 Watson Configuration:', (window as any).wxOConfiguration);

    // Set timeout for error handling
    const loadingTimeout = setTimeout(() => {
      setStatus('error');
      setErrorMessage('Watson is taking longer than expected to load. Please check your internet connection.');
    }, 30000);

    // Fallback timeout - switch to fallback interface if Watson doesn't show input
    fallbackTimeoutRef.current = setTimeout(() => {
      console.log('🔄 Fallback timeout triggered, checking Watson interface...');
      setStatus(prevStatus => {
        if (prevStatus === 'loaded') {
          console.log('🔄 Switching to fallback mode - Watson interface not detected');
          setMessages([{
            id: '1',
            text: 'Hello! I\'m your FinTRon AI Banking Assistant. How can I help you today?',
            sender: 'watson',
            timestamp: new Date()
          }]);
          return 'fallback';
        }
        return prevStatus;
      });
    }, 8000); // Reduced to 8 seconds for faster fallback

    // Load script with proper error handling
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.async = true;
    script.src = "https://ap-south-1.dl.watson-orchestrate.ibm.com/wxochat/wxoLoader.js?embed=true";
    
    script.onload = function() {
      console.log('📦 Watson script loaded');
      setTimeout(function() {
        if (typeof (window as any).wxoLoader !== 'undefined') {
          try {
            console.log('🎯 Initializing wxoLoader...');
            (window as any).wxoLoader.init();
            clearTimeout(loadingTimeout);
            setTimeout(() => {
              setStatus('loaded');
              // Check if Watson input interface is available
              setTimeout(() => {
                const watsonInput = document.querySelector('input[placeholder*="Type"], textarea, .watson-input, [data-watson-input], .bx--text-input, [role="textbox"]');
                if (watsonInput) {
                  console.log('✅ Watson input interface detected');
                  setWatsonReady(true);
                  if (fallbackTimeoutRef.current) {
                    clearTimeout(fallbackTimeoutRef.current);
                  }
                } else {
                  console.log('⚠️ Watson input interface not found, fallback will trigger');
                }
              }, 3000);
            }, 2000);
            console.log('✅ Watson chat initialized successfully');
          } catch (e) {
            console.error('Watson initialization error:', e);
            clearTimeout(loadingTimeout);
            setStatus('error');
            setErrorMessage('Failed to initialize Watson chat: ' + (e as Error).message);
          }
        } else {
          clearTimeout(loadingTimeout);
          setStatus('error');
          setErrorMessage('Watson loader not available after script load');
        }
      }, 100);
    };
    
    script.onerror = function() {
      console.error('💥 Failed to load Watson script');
      clearTimeout(loadingTimeout);
      setStatus('error');
      setErrorMessage('Failed to load Watson chat script. Please check your internet connection.');
    };

    if (document.head) {
      document.head.appendChild(script);
      console.log('📌 Watson script added to document head');
    } else {
      setStatus('error');
      setErrorMessage('Unable to add Watson script to page');
    }

    // Cleanup function
    return () => {
      clearTimeout(loadingTimeout);
      if (fallbackTimeoutRef.current) {
        clearTimeout(fallbackTimeoutRef.current);
      }
      const scriptToRemove = document.querySelector('script[src*="wxoLoader"]');
      if (scriptToRemove && scriptToRemove.parentNode) {
        scriptToRemove.parentNode.removeChild(scriptToRemove);
      }
    };
  }, []);

  return (
    <div className="w-full border rounded-lg bg-white">
      <div className="p-4 border-b bg-gray-50">
        <h3 className="font-medium">FinTRon AI Assistant</h3>
        <p className="text-sm text-gray-600">Chat with our AI banking assistant</p>
        {status === 'loaded' && (
          <span className="flex items-center space-x-2">
            <span className="text-blue-500 text-xs">● Watson Loading</span>
            <button 
              onClick={() => {
                setStatus('fallback');
                setMessages([{
                  id: '1',
                  text: 'Hello! I\'m your FinTRon AI Banking Assistant. How can I help you today?',
                  sender: 'watson',
                  timestamp: new Date()
                }]);
              }}
              className="text-xs bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
            >
              Use Fallback
            </button>
          </span>
        )}
        {status === 'fallback' && <span className="text-green-500 text-xs">● Connected (Fallback)</span>}
        {status === 'error' && <span className="text-red-500 text-xs">● Offline</span>}
      </div>
      <div className="relative h-96">
        {status === 'loading' && (
          <div className="flex items-center justify-center h-full text-gray-500">
            <div>
              <div className="animate-spin w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full mx-auto mb-2"></div>
              <p className="text-sm">Connecting to Watson...</p>
            </div>
          </div>
        )}
        
        {status === 'error' && (
          <div className="flex flex-col items-center justify-center h-full text-red-500 p-4">
            <div className="text-3xl mb-2">⚠️</div>
            <p className="text-sm font-medium mb-2">Connection Failed</p>
            <p className="text-xs text-gray-600 text-center mb-4">{errorMessage}</p>
            <div className="space-y-2 w-full max-w-xs">
              <button
                onClick={() => window.location.reload()}
                className="w-full px-3 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
              >
                Retry Connection
              </button>
              <details className="text-xs text-gray-500">
                <summary className="cursor-pointer">Troubleshooting Tips</summary>
                <ul className="mt-2 space-y-1 text-left">
                  <li>• Check internet connection</li>
                  <li>• Ensure HTTPS if deployed</li>
                  <li>• Check browser console for errors</li>
                  <li>• Contact support if issue persists</li>
                </ul>
              </details>
            </div>
          </div>
        )}
        
        {status === 'loaded' && (
          <div className="w-full h-full">
            {/* Watson chat widget will be injected here */}
            {!watsonReady && (
              <div className="flex items-center justify-center h-full text-gray-500">
                <div>
                  <div className="animate-pulse text-sm">Loading chat interface...</div>
                </div>
              </div>
            )}
          </div>
        )}
        
        {status === 'fallback' && (
          <div className="flex flex-col h-full">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-3 py-2 rounded-lg text-sm ${
                      message.sender === 'user'
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Input Area */}
            <div className="border-t p-3">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputText.trim()}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                >
                  Send
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                ⚠️ Fallback mode - Watson interface not available
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}