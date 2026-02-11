import { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:8000'

function EligibilityChecker({ language }) {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    income: '',
    occupation: '',
    has_house: false,
    land_size: ''
  })
  const [results, setResults] = useState(null)
  const [checking, setChecking] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)

  useEffect(() => {
    const savedProfile = localStorage.getItem('citizenProfile')
    if (savedProfile) {
      const profile = JSON.parse(savedProfile)
      setFormData(prev => ({
        ...prev,
        ...profile
      }))
    }
  }, [])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setChecking(true)

    try {
      const payload = {
        name: formData.name,
        age: parseInt(formData.age),
        income: parseFloat(formData.income),
        occupation: formData.occupation || null,
        has_house: formData.has_house,
        land_size: formData.land_size ? parseFloat(formData.land_size) : null
      }

      const response = await axios.post(`${API_URL}/check-eligibility`, payload)
      setResults(response.data)
    } catch (error) {
      console.error('Error checking eligibility:', error)
      alert('Error checking eligibility')
    } finally {
      setChecking(false)
    }
  }

  const clearProfile = () => {
    localStorage.removeItem('citizenProfile')
    setFormData({
      name: '',
      age: '',
      income: '',
      occupation: '',
      has_house: false,
      land_size: ''
    })
    setResults(null)
    setCurrentStep(1)
  }

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-8 text-white">
        <div className="relative z-10">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-4xl font-bold mb-2">
                {language === 'en' ? 'Check Your Eligibility' : 'अपनी पात्रता जांचें'}
              </h2>
              <p className="text-indigo-100 text-lg">
                {language === 'en' 
                  ? 'Find government schemes you qualify for' 
                  : 'उन सरकारी योजनाओं को खोजें जिनके लिए आप योग्य हैं'}
              </p>
            </div>
            {localStorage.getItem('citizenProfile') && (
              <button
                onClick={clearProfile}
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

      {/* Profile Loaded Alert */}
      {localStorage.getItem('citizenProfile') && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-blue-500 rounded-xl">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-blue-900">
                {language === 'en' ? 'Profile Data Loaded' : 'प्रोफ़ाइल डेटा लोड किया गया'}
              </p>
              <p className="text-blue-700 text-sm">
                {language === 'en' 
                  ? 'Your information from uploaded documents has been pre-filled' 
                  : 'अपलोड किए गए दस्तावेज़ों से आपकी जानकारी पहले से भरी गई है'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Personal Information */}
        <div className="bg-white rounded-2xl p-8 border-2 border-gray-100 shadow-lg">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold">
              1
            </div>
            <h3 className="text-2xl font-bold text-gray-800">
              {language === 'en' ? 'Personal Information' : 'व्यक्तिगत जानकारी'}
            </h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                <svg className="w-4 h-4 mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {language === 'en' ? 'Full Name' : 'पूरा नाम'}
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                placeholder={language === 'en' ? 'Enter your full name' : 'अपना पूरा नाम दर्ज करें'}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                  <svg className="w-4 h-4 mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {language === 'en' ? 'Age' : 'आयु'}
                </label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                  placeholder={language === 'en' ? 'Your age' : 'आपकी आयु'}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                  <svg className="w-4 h-4 mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {language === 'en' ? 'Occupation' : 'व्यवसाय'}
                </label>
                <input
                  type="text"
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                  placeholder={language === 'en' ? 'Your occupation' : 'आपका व्यवसाय'}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Step 2: Financial Information */}
        <div className="bg-white rounded-2xl p-8 border-2 border-gray-100 shadow-lg">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center text-white font-bold">
              2
            </div>
            <h3 className="text-2xl font-bold text-gray-800">
              {language === 'en' ? 'Financial & Property Details' : 'वित्तीय और संपत्ति विवरण'}
            </h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                <svg className="w-4 h-4 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {language === 'en' ? 'Annual Income (₹)' : 'वार्षिक आय (₹)'}
              </label>
              <input
                type="number"
                name="income"
                value={formData.income}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                placeholder={language === 'en' ? 'Enter annual income' : 'वार्षिक आय दर्ज करें'}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                <svg className="w-4 h-4 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                {language === 'en' ? 'Land Size (acres)' : 'भूमि का आकार (एकड़)'}
              </label>
              <input
                type="number"
                step="0.1"
                name="land_size"
                value={formData.land_size}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                placeholder={language === 'en' ? 'Land size in acres' : 'एकड़ में भूमि का आकार'}
              />
            </div>

            <div className="flex items-center p-4 bg-gray-50 rounded-xl">
              <input
                type="checkbox"
                name="has_house"
                checked={formData.has_house}
                onChange={handleChange}
                className="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500"
              />
              <label className="ml-3 text-sm font-bold text-gray-700 flex items-center">
                <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                {language === 'en' ? 'I own a house' : 'मेरे पास घर है'}
              </label>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={checking}
          className="w-full px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 transition-all duration-300 transform hover:scale-[1.02] disabled:scale-100 flex items-center justify-center space-x-3 shadow-lg"
        >
          {checking ? (
            <>
              <svg className="animate-spin w-6 h-6" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>{language === 'en' ? 'Checking Eligibility...' : 'पात्रता जांच रहे हैं...'}</span>
            </>
          ) : (
            <>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{language === 'en' ? 'Check Eligibility' : 'पात्रता जांचें'}</span>
            </>
          )}
        </button>
      </form>

      {/* Results */}
      {results && (
        <div className="space-y-6 animate-fadeIn">
          <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-8">
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-200/30 rounded-full -mr-24 -mt-24"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-blue-500 rounded-xl">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-blue-900">
                      {language === 'en' ? 'Eligible Schemes Found' : 'पात्र योजनाएं मिलीं'}
                    </h3>
                    <p className="text-blue-700">
                      {language === 'en' ? 'You qualify for these government schemes' : 'आप इन सरकारी योजनाओं के लिए योग्य हैं'}
                    </p>
                  </div>
                </div>
                <div className="px-6 py-3 bg-blue-500 text-white rounded-xl font-bold text-2xl">
                  {results.total_eligible}
                </div>
              </div>

              {results.eligible_schemes.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {results.eligible_schemes.map(scheme => (
                    <div key={scheme.id} className="group bg-white rounded-2xl p-6 border-2 border-blue-100 hover:border-blue-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                      <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-blue-100 rounded-xl group-hover:bg-blue-200 transition-colors">
                          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                          {language === 'en' ? 'Eligible' : 'पात्र'}
                        </span>
                      </div>
                      <h4 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
                        {language === 'en' ? scheme.name : scheme.name_hi}
                      </h4>
                      <p className="text-gray-600 leading-relaxed mb-4">{scheme.benefits}</p>
                      <button className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center group-hover:translate-x-1 transition-transform">
                        {language === 'en' ? 'Apply Now' : 'अभी आवेदन करें'}
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-gray-600 text-lg">
                    {language === 'en'
                      ? 'No schemes found matching your profile. Try updating your information.'
                      : 'आपकी प्रोफ़ाइल से मेल खाने वाली कोई योजना नहीं मिली। अपनी जानकारी अपडेट करने का प्रयास करें।'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default EligibilityChecker
