'use client';

import { useEffect, useState } from 'react';

declare global {
  interface Window {
    wxOConfiguration?: {
      orchestrationID: string;
      hostURL: string;
      rootElementID: string;
      chatOptions: {
        agentId: string;
      };
    };
    wxoLoader?: {
      init: () => void;
    };
  }
}

export default function WatsonChatWidgetSimple() {
  const [isLoading, setIsLoading] = useState(true);
  const [chatRootId] = useState(() => `watson-chat-${Date.now()}`);

  useEffect(() => {
    // Wait for DOM to be ready
    setTimeout(() => {
      // Update the DOM element ID first
      const rootElement = document.getElementById('watson-root-container');
      if (rootElement) {
        rootElement.id = chatRootId;
      }

      // Configure Watson with the unique ID
      window.wxOConfiguration = {
        orchestrationID: "20251121-1724-3821-001a-8a5063b8d4c2_20251121-1727-1734-909f-b7b61433a9dc",
        hostURL: "https://ap-south-1.dl.watson-orchestrate.ibm.com",
        rootElementID: chatRootId,
        chatOptions: {
          agentId: "aa164210-0d9b-467a-90eb-352476b74c0b", 
        }
      };
      
      console.log('Watson configuration set with root ID:', chatRootId);
      
      // Load Watson script
      const script = document.createElement('script');
      const hostURL = window.wxOConfiguration?.hostURL || "https://ap-south-1.dl.watson-orchestrate.ibm.com";
      script.src = `${hostURL}/wxochat/wxoLoader.js?embed=true`;
      
      script.addEventListener('load', function () {
        console.log('Watson script loaded, initializing...');
        if (window.wxoLoader) {
          try {
            window.wxoLoader.init();
            setIsLoading(false);
            console.log('Watson chat initialized successfully');
          } catch (error) {
            console.error('Error initializing Watson:', error);
            setIsLoading(false);
          }
        } else {
          console.error('wxoLoader not available after script load');
          setIsLoading(false);
        }
      });
      
      script.addEventListener('error', function(error) {
        console.error('Failed to load Watson script:', error);
        setIsLoading(false);
      });
      
      document.head.appendChild(script);
    }, 100);

    // Cleanup
    return () => {
      const existingScript = document.querySelector('script[src*="wxoLoader.js"]');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, [chatRootId]);

  return (
    <div className="w-full min-h-[500px] relative bg-white rounded-lg border border-gray-200">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
            <p className="text-gray-500">Loading Watson Chat...</p>
          </div>
        </div>
      )}
      <div 
        id="watson-root-container" 
        className="w-full min-h-[500px]"
        style={{ minHeight: '500px' }}
      />
    </div>
  );
}