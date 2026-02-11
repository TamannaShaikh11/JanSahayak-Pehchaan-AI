import { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:8000'

function Dashboard({ language }) {
  const [schemes, setSchemes] = useState([])
  const [profiles, setProfiles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [stats, setStats] = useState({
    totalSchemes: 0,
    documentsProcessed: 0,
    eligibilityChecks: 0,
    citizenProfiles: 0
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    setError(null)
    await Promise.all([fetchSchemes(), fetchProfiles()])
    setLoading(false)
  }

  const fetchSchemes = async () => {
    try {
      const response = await axios.get(`${API_URL}/schemes?lang=${language}`)
      setSchemes(response.data.schemes || [])
      setStats(prev => ({ ...prev, totalSchemes: (response.data.schemes || []).length }))
    } catch (error) {
      console.error('Error fetching schemes:', error)
      // Set default schemes if API fails
      setSchemes([
        {
          id: 1,
          name: 'Pradhan Mantri Awas Yojana',
          name_hi: 'प्रधानमंत्री आवास योजना',
          benefits: 'Housing for all - Financial assistance for building houses'
        },
        {
          id: 2,
          name: 'Ayushman Bharat',
          name_hi: 'आयुष्मान भारत',
          benefits: 'Health insurance coverage up to ₹5 lakhs per family per year'
        },
        {
          id: 3,
          name: 'PM Kisan Samman Nidhi',
          name_hi: 'पीएम किसान सम्मान निधि',
          benefits: 'Income support of ₹6,000 per year to farmer families'
        }
      ])
      setStats(prev => ({ ...prev, totalSchemes: 3 }))
    }
  }

  const fetchProfiles = async () => {
    try {
      const response = await axios.get(`${API_URL}/all-profiles`)
      setProfiles(response.data.profiles || [])
      setStats(prev => ({ 
        ...prev, 
        citizenProfiles: response.data.total_profiles || 0,
        documentsProcessed: (response.data.profiles || []).reduce((sum, p) => sum + (p.documents?.length || 0), 0)
      }))
    } catch (error) {
      console.error('Error fetching profiles:', error)
      // Set empty profiles if API fails
      setProfiles([])
    }
  }

  return (
    <div className="space-y-8">
      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <svg className="animate-spin w-16 h-16 mx-auto text-indigo-600 mb-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-gray-600 text-lg font-semibold">
              {language === 'en' ? 'Loading Dashboard...' : 'डैशबोर्ड लोड हो रहा है...'}
            </p>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-red-500 rounded-xl">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="font-bold text-red-900">
                {language === 'en' ? 'Error Loading Data' : 'डेटा लोड करने में त्रुटि'}
              </p>
              <p className="text-red-700 text-sm">
                {language === 'en' 
                  ? 'Unable to connect to the server. Please make sure the backend is running on http://localhost:8000' 
                  : 'सर्वर से कनेक्ट नहीं हो पा रहा है। कृपया सुनिश्चित करें कि बैकएंड http://localhost:8000 पर चल रहा है'}
              </p>
            </div>
            <button
              onClick={loadData}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              {language === 'en' ? 'Retry' : 'पुनः प्रयास करें'}
            </button>
          </div>
        </div>
      )}

      {/* Content - Only show when not loading */}
      {!loading && (
        <>
      {/* Welcome Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-8 text-white">
        <div className="relative z-10">
          <h2 className="text-4xl font-bold mb-2">
            {language === 'en' ? 'Welcome to Your Dashboard' : 'आपके डैशबोर्ड में आपका स्वागत है'}
          </h2>
          <p className="text-indigo-100 text-lg">
            {language === 'en' 
              ? 'Track your schemes, documents, and eligibility status' 
              : 'अपनी योजनाओं, दस्तावेज़ों और पात्रता स्थिति को ट्रैक करें'}
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="group relative overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
            <h3 className="text-sm font-medium mb-1 opacity-90">
              {language === 'en' ? 'Total Schemes' : 'कुल योजनाएं'}
            </h3>
            <p className="text-4xl font-bold">{stats.totalSchemes}</p>
          </div>
        </div>

        <div className="group relative overflow-hidden bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
            <h3 className="text-sm font-medium mb-1 opacity-90">
              {language === 'en' ? 'Citizen Profiles' : 'नागरिक प्रोफ़ाइल'}
            </h3>
            <p className="text-4xl font-bold">{stats.citizenProfiles}</p>
          </div>
        </div>

        <div className="group relative overflow-hidden bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <h3 className="text-sm font-medium mb-1 opacity-90">
              {language === 'en' ? 'Documents Processed' : 'प्रोसेस किए गए दस्तावेज़'}
            </h3>
            <p className="text-4xl font-bold">{stats.documentsProcessed}</p>
          </div>
        </div>

        <div className="group relative overflow-hidden bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <h3 className="text-sm font-medium mb-1 opacity-90">
              {language === 'en' ? 'Eligibility Checks' : 'पात्रता जांच'}
            </h3>
            <p className="text-4xl font-bold">{stats.eligibilityChecks}</p>
          </div>
        </div>
      </div>

      {/* Recent Profiles */}
      {profiles.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-800 flex items-center">
              <svg className="w-7 h-7 mr-3 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              {language === 'en' ? 'Recent Citizen Profiles' : 'हाल के नागरिक प्रोफ़ाइल'}
            </h3>
            <span className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold">
              {profiles.length} {language === 'en' ? 'Total' : 'कुल'}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {profiles.slice(0, 4).map((profile, index) => (
              <div key={index} className="group bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                      {(profile.name || 'A')[0].toUpperCase()}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">
                        {profile.name || (language === 'en' ? 'Anonymous' : 'अनाम')}
                      </h4>
                      {profile.aadhaar_number && (
                        <p className="text-sm text-gray-500 font-mono">
                          {profile.aadhaar_number}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full flex items-center">
                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {language === 'en' ? 'Verified' : 'सत्यापित'}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  {profile.age && (
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500 mb-1">{language === 'en' ? 'Age' : 'आयु'}</p>
                      <p className="text-lg font-bold text-gray-800">{profile.age}</p>
                    </div>
                  )}
                  {profile.gender && (
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500 mb-1">{language === 'en' ? 'Gender' : 'लिंग'}</p>
                      <p className="text-lg font-bold text-gray-800">{profile.gender}</p>
                    </div>
                  )}
                  {profile.income && (
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500 mb-1">{language === 'en' ? 'Income' : 'आय'}</p>
                      <p className="text-lg font-bold text-gray-800">₹{profile.income.toLocaleString()}</p>
                    </div>
                  )}
                  {profile.category && (
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500 mb-1">{language === 'en' ? 'Category' : 'श्रेणी'}</p>
                      <p className="text-lg font-bold text-gray-800">{profile.category}</p>
                    </div>
                  )}
                </div>
                
                {profile.documents && profile.documents.length > 0 && (
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-600">
                      <svg className="w-4 h-4 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      {profile.documents.length} {language === 'en' ? 'documents' : 'दस्तावेज़'}
                    </div>
                    <button className="text-indigo-600 hover:text-indigo-700 font-semibold text-sm flex items-center group-hover:translate-x-1 transition-transform">
                      {language === 'en' ? 'View' : 'देखें'}
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Available Schemes */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800 flex items-center">
            <svg className="w-7 h-7 mr-3 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            {language === 'en' ? 'Available Schemes' : 'उपलब्ध योजनाएं'}
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {schemes.map(scheme => (
            <div key={scheme.id} className="group relative bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full -mr-16 -mt-16 opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-3">
                  <div className="p-3 bg-indigo-100 rounded-xl group-hover:bg-indigo-200 transition-colors">
                    <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <h4 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">
                  {language === 'en' ? scheme.name : scheme.name_hi}
                </h4>
                <p className="text-gray-600 leading-relaxed">{scheme.benefits}</p>
                <button className="mt-4 text-indigo-600 hover:text-indigo-700 font-semibold text-sm flex items-center group-hover:translate-x-1 transition-transform">
                  {language === 'en' ? 'Learn More' : 'और जानें'}
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
        </>
      )}
    </div>
  )
}

export default Dashboard
