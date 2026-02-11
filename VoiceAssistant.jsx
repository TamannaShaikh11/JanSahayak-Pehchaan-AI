import { useState } from 'react'

function VoiceAssistant({ language }) {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [response, setResponse] = useState('')
  const [conversationHistory, setConversationHistory] = useState([])

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert('Speech recognition not supported in this browser')
      return
    }

    const recognition = new webkitSpeechRecognition()
    recognition.lang = language === 'en' ? 'en-US' : 'hi-IN'
    recognition.continuous = false
    recognition.interimResults = false

    recognition.onstart = () => {
      setIsListening(true)
      setTranscript('')
      setResponse('')
    }

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript
      setTranscript(text)
      processCommand(text)
    }

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error)
      setIsListening(false)
    }

    recognition.onend = () => {
      setIsListening(false)
    }

    recognition.start()
  }

  const processCommand = (command) => {
    const lowerCommand = command.toLowerCase()
    let responseText = ''
    
    if (lowerCommand.includes('eligibility') || lowerCommand.includes('पात्रता')) {
      responseText = language === 'en'
        ? 'Please go to the Check Eligibility tab to verify your eligibility for schemes.'
        : 'कृपया योजनाओं के लिए अपनी पात्रता सत्यापित करने के लिए पात्रता जांचें टैब पर जाएं।'
    } else if (lowerCommand.includes('upload') || lowerCommand.includes('अपलोड')) {
      responseText = language === 'en'
        ? 'Please go to the Upload Document tab to upload your documents.'
        : 'कृपया अपने दस्तावेज़ अपलोड करने के लिए दस्तावेज़ अपलोड करें टैब पर जाएं।'
    } else if (lowerCommand.includes('scheme') || lowerCommand.includes('योजना')) {
      responseText = language === 'en'
        ? 'We have schemes like Pradhan Mantri Awas Yojana, Ayushman Bharat, and PM Kisan Samman Nidhi.'
        : 'हमारे पास प्रधानमंत्री आवास योजना, आयुष्मान भारत और पीएम किसान सम्मान निधि जैसी योजनाएं हैं।'
    } else {
      responseText = language === 'en'
        ? 'I can help you with eligibility checks, document uploads, and scheme information.'
        : 'मैं पात्रता जांच, दस्तावेज़ अपलोड और योजना जानकारी में आपकी मदद कर सकता हूं।'
    }
    
    setResponse(responseText)
    setConversationHistory(prev => [...prev, { type: 'user', text: command }, { type: 'assistant', text: responseText }])
  }

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = language === 'en' ? 'en-US' : 'hi-IN'
    window.speechSynthesis.speak(utterance)
  }

  const clearHistory = () => {
    setConversationHistory([])
    setTranscript('')
    setResponse('')
  }

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-8 text-white">
        <div className="relative z-10">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-4xl font-bold mb-2">
                {language === 'en' ? 'Voice Assistant' : 'आवाज सहायक'}
              </h2>
              <p className="text-indigo-100 text-lg">
                {language === 'en' 
                  ? 'Speak naturally to get help with schemes and eligibility' 
                  : 'योजनाओं और पात्रता में मदद पाने के लिए स्वाभाविक रूप से बोलें'}
              </p>
            </div>
            {conversationHistory.length > 0 && (
              <button
                onClick={clearHistory}
                className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-semibold transition-colors backdrop-blur-sm flex items-center space-x-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span>{language === 'en' ? 'Clear' : 'साफ़ करें'}</span>
              </button>
            )}
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
      </div>

      {/* Microphone Button */}
      <div className="flex flex-col items-center justify-center py-12">
        <div className="relative">
          {/* Animated rings when listening */}
          {isListening && (
            <>
              <div className="absolute inset-0 rounded-full bg-red-400 animate-ping opacity-75"></div>
              <div className="absolute inset-0 rounded-full bg-red-400 animate-pulse opacity-50"></div>
            </>
          )}
          
          <button
            onClick={startListening}
            disabled={isListening}
            className={`relative z-10 w-40 h-40 rounded-full text-white text-2xl transition-all duration-300 transform hover:scale-110 shadow-2xl ${
              isListening
                ? 'bg-gradient-to-br from-red-500 to-red-600 scale-110'
                : 'bg-gradient-to-br from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700'
            }`}
          >
            <div className="flex flex-col items-center justify-center">
              {isListening ? (
                <>
                  <svg className="w-20 h-20 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clipRule="evenodd" />
                  </svg>
                  <span className="text-xs mt-2 font-semibold">{language === 'en' ? 'Listening...' : 'सुन रहा हूं...'}</span>
                </>
              ) : (
                <>
                  <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
                  </svg>
                  <span className="text-xs mt-2 font-semibold">{language === 'en' ? 'Tap to Speak' : 'बोलने के लिए टैप करें'}</span>
                </>
              )}
            </div>
          </button>
        </div>

        <p className="mt-8 text-gray-600 text-center max-w-md">
          {isListening
            ? (language === 'en' ? 'Listening to your voice...' : 'आपकी आवाज़ सुन रहा हूं...')
            : (language === 'en' ? 'Click the microphone and speak your question' : 'माइक्रोफ़ोन पर क्लिक करें और अपना प्रश्न बोलें')}
        </p>
      </div>

      {/* Conversation History */}
      {conversationHistory.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-gray-800 flex items-center">
            <svg className="w-6 h-6 mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            {language === 'en' ? 'Conversation' : 'बातचीत'}
          </h3>
          
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {conversationHistory.map((message, index) => (
              <div key={index} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-md ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                  <div className={`rounded-2xl p-4 ${
                    message.type === 'user'
                      ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white'
                      : 'bg-white border-2 border-gray-200 text-gray-800'
                  }`}>
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-lg ${
                        message.type === 'user' ? 'bg-white/20' : 'bg-indigo-100'
                      }`}>
                        {message.type === 'user' ? (
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                          </svg>
                        ) : (
                          <svg className="w-5 h-5 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                            <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
                          </svg>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold mb-1">
                          {message.type === 'user' 
                            ? (language === 'en' ? 'You' : 'आप')
                            : (language === 'en' ? 'Assistant' : 'सहायक')}
                        </p>
                        <p className="leading-relaxed">{message.text}</p>
                      </div>
                      {message.type === 'assistant' && (
                        <button
                          onClick={() => speak(message.text)}
                          className="p-2 hover:bg-indigo-100 rounded-lg transition-colors"
                        >
                          <svg className="w-5 h-5 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd" />
                          </svg>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Commands */}
      <div className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-2xl p-6">
        <div className="flex items-start space-x-4">
          <div className="p-3 bg-yellow-500 rounded-xl">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-yellow-900 mb-3 text-lg">
              {language === 'en' ? 'Try Saying:' : 'कहने की कोशिश करें:'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="bg-white rounded-lg p-3 border-2 border-yellow-100">
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-yellow-900 font-medium text-sm">
                    {language === 'en' ? 'Check my eligibility' : 'मेरी पात्रता जांचें'}
                  </span>
                </div>
              </div>
              <div className="bg-white rounded-lg p-3 border-2 border-yellow-100">
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <span className="text-yellow-900 font-medium text-sm">
                    {language === 'en' ? 'Upload document' : 'दस्तावेज़ अपलोड करें'}
                  </span>
                </div>
              </div>
              <div className="bg-white rounded-lg p-3 border-2 border-yellow-100">
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  <span className="text-yellow-900 font-medium text-sm">
                    {language === 'en' ? 'Tell me about schemes' : 'मुझे योजनाओं के बारे में बताएं'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border-2 border-gray-100 hover:border-indigo-300 hover:shadow-lg transition-all">
          <div className="p-3 bg-indigo-100 rounded-xl w-fit mb-4">
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
            </svg>
          </div>
          <h4 className="font-bold text-gray-800 mb-2">
            {language === 'en' ? 'Multilingual' : 'बहुभाषी'}
          </h4>
          <p className="text-gray-600 text-sm">
            {language === 'en' 
              ? 'Speak in your preferred language' 
              : 'अपनी पसंदीदा भाषा में बोलें'}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border-2 border-gray-100 hover:border-indigo-300 hover:shadow-lg transition-all">
          <div className="p-3 bg-green-100 rounded-xl w-fit mb-4">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h4 className="font-bold text-gray-800 mb-2">
            {language === 'en' ? 'Instant Response' : 'तत्काल प्रतिक्रिया'}
          </h4>
          <p className="text-gray-600 text-sm">
            {language === 'en' 
              ? 'Get immediate answers to your queries' 
              : 'अपने प्रश्नों के तुरंत उत्तर पाएं'}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border-2 border-gray-100 hover:border-indigo-300 hover:shadow-lg transition-all">
          <div className="p-3 bg-purple-100 rounded-xl w-fit mb-4">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h4 className="font-bold text-gray-800 mb-2">
            {language === 'en' ? 'Secure & Private' : 'सुरक्षित और निजी'}
          </h4>
          <p className="text-gray-600 text-sm">
            {language === 'en' 
              ? 'Your conversations are private and secure' 
              : 'आपकी बातचीत निजी और सुरक्षित है'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default VoiceAssistant
