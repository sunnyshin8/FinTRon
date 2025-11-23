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

interface WatsonChatWidgetProps {
  orchestrationId?: string;
  hostUrl?: string;
  agentId?: string;
}

export default function WatsonChatWidget({
  orchestrationId = process.env.NEXT_PUBLIC_WATSON_ORCHESTRATION_ID || '20251121-1724-3821-001a-8a5063b8d4c2_20251121-1727-1734-909f-b7b61433a9dc',
  hostUrl = process.env.NEXT_PUBLIC_WATSON_HOST_URL || 'https://ap-south-1.dl.watson-orchestrate.ibm.com',
  agentId = process.env.NEXT_PUBLIC_WATSON_AGENT_ID || 'aa164210-0d9b-467a-90eb-352476b74c0b'
}: WatsonChatWidgetProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Clean up any existing scripts and configurations
    const existingScript = document.querySelector(`script[src*="wxoLoader.js"]`);
    if (existingScript) {
      existingScript.remove();
    }

    // Clear any existing root content
    const rootElement = document.getElementById('watson-chat-root');
    if (rootElement) {
      rootElement.innerHTML = '';
    }

    // Configure Watson Orchestrate
    window.wxOConfiguration = {
      orchestrationID: orchestrationId,
      hostURL: hostUrl,
      rootElementID: "watson-chat-root",
      chatOptions: {
        agentId: agentId,
      }
    };

    // Load Watson Orchestrate script
    setTimeout(() => {
      const script = document.createElement('script');
      script.src = `${hostUrl}/wxochat/wxoLoader.js?embed=true`;
      
      script.addEventListener('load', () => {
        console.log('Watson script loaded successfully');
        try {
          if (window.wxoLoader) {
            window.wxoLoader.init();
            setIsLoading(false);
            console.log('Watson chat widget initialized');
          } else {
            throw new Error('wxoLoader not available');
          }
        } catch (err) {
          console.error('Error initializing Watson chat:', err);
          setError('Failed to initialize chat widget');
          setIsLoading(false);
        }
      });
      
      script.addEventListener('error', (error) => {
        console.error('Failed to load Watson Orchestrate script:', error);
        setError('Failed to load chat widget');
        setIsLoading(false);
      });
      
      document.head.appendChild(script);
    }, 0);

    // Cleanup function
    return () => {
      const scriptToRemove = document.querySelector(`script[src*="wxoLoader.js"]`);
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [orchestrationId, hostUrl, agentId]);

  if (error) {
    return (
      <div className="watson-chat-container w-full min-h-[400px] bg-gray-50 rounded-lg border border-gray-200 shadow-sm flex items-center justify-center">
        <div className="text-center text-red-500">
          <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <p className="font-medium">Error Loading Chat</p>
          <p className="text-sm text-gray-500 mt-1">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="watson-chat-container w-full min-h-[400px] bg-white rounded-lg border border-gray-200 shadow-sm relative">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white rounded-lg z-10">
          <div className="text-center text-gray-500">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
            <p>Loading FinTRon AI Assistant...</p>
          </div>
        </div>
      )}
      <div 
        id="watson-chat-root"
        className="w-full min-h-[400px]"
        style={{ minHeight: '400px' }}
      />
    </div>
  );
}