import WatsonChatBasic from '@/components/WatsonChatBasic';

export default function TestChatPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">
          FinTRon AI Chat Test
        </h1>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Instructions */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">How to Test:</h2>
            <ol className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start">
                <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-2 mt-0.5">1</span>
                Wait for Watson to load (should take ~8 seconds)
              </li>
              <li className="flex items-start">
                <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-2 mt-0.5">2</span>
                If Watson interface loads, chat normally
              </li>
              <li className="flex items-start">
                <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-2 mt-0.5">3</span>
                If no input appears, click "Use Fallback" or wait for automatic fallback
              </li>
              <li className="flex items-start">
                <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-2 mt-0.5">4</span>
                Fallback mode will show message input and Send button
              </li>
            </ol>
            
            <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
              <h3 className="font-medium text-yellow-800 mb-2">Status Indicators:</h3>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li><span className="text-blue-500">●</span> Watson Loading - Script loaded, checking interface</li>
                <li><span className="text-green-500">●</span> Connected (Fallback) - Chat ready with input field</li>
                <li><span className="text-red-500">●</span> Offline - Connection failed</li>
              </ul>
            </div>
          </div>
          
          {/* Chat Widget */}
          <div>
            <WatsonChatBasic />
          </div>
        </div>
        
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Check browser console (F12) for detailed debugging information</p>
        </div>
      </div>
    </div>
  );
}