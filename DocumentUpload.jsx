import { useState } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:8000'

function DocumentUpload({ language }) {
  const [files, setFiles] = useState([])
  const [uploading, setUploading] = useState(false)
  const [result, setResult] = useState(null)
  const [profile, setProfile] = useState(null)

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files)
    setFiles(selectedFiles)
    setResult(null)
    setProfile(null)
  }

  const handleUpload = async () => {
    if (files.length === 0) return

    setUploading(true)
    const formData = new FormData()
    files.forEach(file => {
      formData.append('files', file)
    })

    try {
      const response = await axios.post(`${API_URL}/create-citizen-profile`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setProfile(response.data.profile)
      setResult(response.data)
    } catch (error) {
      console.error('Upload error:', error)
      alert('Error uploading documents')
    } finally {
      setUploading(false)
    }
  }

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-8 text-white">
        <div className="relative z-10">
          <h2 className="text-4xl font-bold mb-2">
            {language === 'en' ? 'Upload Your Documents' : 'अपने दस्तावेज़ अपलोड करें'}
          </h2>
          <p className="text-indigo-100 text-lg">
            {language === 'en' 
              ? 'Securely upload and process your identity documents' 
              : 'अपने पहचान दस्तावेज़ सुरक्षित रूप से अपलोड और प्रोसेस करें'}
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
      </div>

      {/* Supported Documents Info */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-6">
        <div className="flex items-start space-x-4">
          <div className="p-3 bg-blue-500 rounded-xl">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-blue-900 mb-3 text-lg">
              {language === 'en' ? 'Supported Documents' : 'समर्थित दस्तावेज़'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="flex items-center space-x-2 bg-white rounded-lg p-3">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-blue-800 font-medium">{language === 'en' ? 'Aadhaar Card' : 'आधार कार्ड'}</span>
              </div>
              <div className="flex items-center space-x-2 bg-white rounded-lg p-3">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-blue-800 font-medium">{language === 'en' ? 'Ration Card' : 'राशन कार्ड'}</span>
              </div>
              <div className="flex items-center space-x-2 bg-white rounded-lg p-3">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-blue-800 font-medium">{language === 'en' ? 'Income Certificate' : 'आय प्रमाण पत्र'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upload Area */}
      <div className="relative group">
        <input
          type="file"
          onChange={handleFileChange}
          accept="image/*,.pdf"
          multiple
          className="hidden"
          id="file-upload"
        />
        <label
          htmlFor="file-upload"
          className="cursor-pointer block border-3 border-dashed border-gray-300 rounded-2xl p-12 text-center hover:border-indigo-400 hover:bg-indigo-50/50 transition-all duration-300 group-hover:scale-[1.02]"
        >
          <div className="flex flex-col items-center space-y-4">
            <div className="p-6 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl group-hover:scale-110 transition-transform duration-300">
              <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <div>
              <p className="text-xl font-bold text-gray-800 mb-2">
                {language === 'en' ? 'Drop files here or click to browse' : 'फ़ाइलें यहां छोड़ें या ब्राउज़ करने के लिए क्लिक करें'}
              </p>
              <p className="text-gray-500">
                {language === 'en' ? 'Supports: JPG, PNG, PDF (Max 10MB each)' : 'समर्थित: JPG, PNG, PDF (प्रत्येक अधिकतम 10MB)'}
              </p>
            </div>
            <div className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold group-hover:bg-indigo-700 transition-colors flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>{language === 'en' ? 'Select Files' : 'फ़ाइलें चुनें'}</span>
            </div>
          </div>
        </label>
      </div>

      {/* Selected Files */}
      {files.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-800 flex items-center">
              <svg className="w-5 h-5 mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {language === 'en' ? 'Selected Files' : 'चयनित फ़ाइलें'}
            </h3>
            <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-bold">
              {files.length} {language === 'en' ? 'files' : 'फ़ाइलें'}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {files.map((file, index) => (
              <div key={index} className="group flex items-center justify-between bg-white border-2 border-gray-200 rounded-xl p-4 hover:border-indigo-300 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center space-x-3 flex-1">
                  <div className="p-2 bg-indigo-100 rounded-lg">
                    <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">{file.name}</p>
                    <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(2)} KB</p>
                  </div>
                </div>
                <button
                  onClick={() => removeFile(index)}
                  className="ml-3 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
          
          <button
            onClick={handleUpload}
            disabled={uploading}
            className="w-full px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-bold text-lg hover:from-green-600 hover:to-green-700 disabled:from-gray-400 disabled:to-gray-500 transition-all duration-300 transform hover:scale-[1.02] disabled:scale-100 flex items-center justify-center space-x-3 shadow-lg"
          >
            {uploading ? (
              <>
                <svg className="animate-spin w-6 h-6" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>{language === 'en' ? 'Processing Documents...' : 'दस्तावेज़ प्रोसेस हो रहे हैं...'}</span>
              </>
            ) : (
              <>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <span>{language === 'en' ? 'Upload & Create Profile' : 'अपलोड करें और प्रोफ़ाइल बनाएं'}</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Profile Result */}
      {profile && (
        <div className="space-y-6 animate-fadeIn">
          <div className="relative overflow-hidden bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-8">
            <div className="absolute top-0 right-0 w-48 h-48 bg-green-200/30 rounded-full -mr-24 -mt-24"></div>
            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 bg-green-500 rounded-xl">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-green-900">
                    {language === 'en' ? 'Profile Created Successfully!' : 'प्रोफ़ाइल सफलतापूर्वक बनाई गई!'}
                  </h3>
                  <p className="text-green-700">
                    {language === 'en' ? 'Your documents have been processed' : 'आपके दस्तावेज़ प्रोसेस किए गए हैं'}
                  </p>
                </div>
              </div>
              
              {/* Profile Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {profile.name && (
                  <div className="bg-white rounded-xl p-4 border-2 border-green-100">
                    <div className="flex items-center space-x-2 mb-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <p className="text-sm text-gray-600 font-medium">{language === 'en' ? 'Name' : 'नाम'}</p>
                    </div>
                    <p className="text-lg font-bold text-gray-800">{profile.name}</p>
                  </div>
                )}
                
                {profile.aadhaar_number && (
                  <div className="bg-white rounded-xl p-4 border-2 border-green-100">
                    <div className="flex items-center space-x-2 mb-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                      </svg>
                      <p className="text-sm text-gray-600 font-medium">{language === 'en' ? 'Aadhaar' : 'आधार'}</p>
                    </div>
                    <p className="text-lg font-bold text-gray-800 font-mono">{profile.aadhaar_number}</p>
                  </div>
                )}
                
                {profile.age && (
                  <div className="bg-white rounded-xl p-4 border-2 border-green-100">
                    <div className="flex items-center space-x-2 mb-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="text-sm text-gray-600 font-medium">{language === 'en' ? 'Age' : 'आयु'}</p>
                    </div>
                    <p className="text-lg font-bold text-gray-800">{profile.age} {language === 'en' ? 'years' : 'वर्ष'}</p>
                  </div>
                )}
                
                {profile.gender && (
                  <div className="bg-white rounded-xl p-4 border-2 border-green-100">
                    <div className="flex items-center space-x-2 mb-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <p className="text-sm text-gray-600 font-medium">{language === 'en' ? 'Gender' : 'लिंग'}</p>
                    </div>
                    <p className="text-lg font-bold text-gray-800">{profile.gender}</p>
                  </div>
                )}
                
                {profile.income && (
                  <div className="bg-white rounded-xl p-4 border-2 border-green-100">
                    <div className="flex items-center space-x-2 mb-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-sm text-gray-600 font-medium">{language === 'en' ? 'Income' : 'आय'}</p>
                    </div>
                    <p className="text-lg font-bold text-gray-800">₹{profile.income.toLocaleString()}</p>
                  </div>
                )}
                
                {profile.category && (
                  <div className="bg-white rounded-xl p-4 border-2 border-green-100">
                    <div className="flex items-center space-x-2 mb-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                      </svg>
                      <p className="text-sm text-gray-600 font-medium">{language === 'en' ? 'Category' : 'श्रेणी'}</p>
                    </div>
                    <p className="text-lg font-bold text-gray-800">{profile.category}</p>
                  </div>
                )}
              </div>

              {profile.address && (
                <div className="bg-white rounded-xl p-4 border-2 border-green-100 mb-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="text-sm text-gray-600 font-medium">{language === 'en' ? 'Address' : 'पता'}</p>
                  </div>
                  <p className="text-gray-800">{profile.address}</p>
                </div>
              )}

              {/* Documents Processed */}
              <div className="bg-white rounded-xl p-6 border-2 border-green-100">
                <h4 className="font-bold text-gray-800 mb-4 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  {language === 'en' ? 'Documents Processed' : 'प्रोसेस किए गए दस्तावेज़'}
                </h4>
                <div className="space-y-3">
                  {profile.documents.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-green-100 rounded-lg">
                          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">{doc.filename}</p>
                          <p className="text-sm text-gray-600">
                            {language === 'en' ? 'Type:' : 'प्रकार:'} <span className="font-medium">{doc.document_type.replace('_', ' ')}</span>
                          </p>
                        </div>
                      </div>
                      <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => {
                  const eligibilityData = {
                    name: profile.name || '',
                    age: profile.age || '',
                    income: profile.income || '',
                    has_house: false
                  }
                  localStorage.setItem('citizenProfile', JSON.stringify(eligibilityData))
                  alert(language === 'en' 
                    ? 'Profile saved! Go to Eligibility Checker to check schemes.' 
                    : 'प्रोफ़ाइल सहेजी गई! योजनाओं की जांच के लिए पात्रता जांचकर्ता पर जाएं।')
                }}
                className="w-full mt-6 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center space-x-3 shadow-lg"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{language === 'en' ? 'Check Eligibility for Schemes' : 'योजनाओं के लिए पात्रता जांचें'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DocumentUpload
