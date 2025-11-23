'use client';

import { useEffect } from 'react';

export default function TestChatPage() {
  useEffect(() => {
    // Exact configuration as provided
    (window as any).wxOConfiguration = {
      orchestrationID: "20251121-1724-3821-001a-8a5063b8d4c2_20251121-1727-1734-909f-b7b61433a9dc",
      hostURL: "https://ap-south-1.dl.watson-orchestrate.ibm.com",
      rootElementID: "root",
      chatOptions: {
        agentId: "aa164210-0d9b-467a-90eb-352476b74c0b", 
      }
    };

    setTimeout(function () {
      const script = document.createElement('script');
      script.src = `${(window as any).wxOConfiguration.hostURL}/wxochat/wxoLoader.js?embed=true`;
      script.addEventListener('load', function () {
        console.log('Script loaded, wxoLoader available:', !!(window as any).wxoLoader);
        if ((window as any).wxoLoader) {
          (window as any).wxoLoader.init();
          console.log('Watson chat initialized');
        }
      });
      script.addEventListener('error', function(error) {
        console.error('Script loading error:', error);
      });
      document.head.appendChild(script);
    }, 0);
  }, []);

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-2xl font-bold mb-4">Watson Chat Test</h1>
      <p className="mb-4 text-gray-600">
        This is a test page to verify Watson chat integration. Check browser console for debugging info.
      </p>
      <div className="w-full border-2 border-dashed border-gray-300 rounded-lg p-4">
        <p className="text-sm text-gray-500 mb-2">Watson chat should load below:</p>
        <div 
          id="root" 
          className="w-full min-h-[500px] bg-gray-50 rounded border"
        >
          <div className="flex items-center justify-center h-32 text-gray-500">
            Loading Watson Chat...
          </div>
        </div>
      </div>
    </div>
  );
}