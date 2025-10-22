import React, { useState, useEffect } from 'react';
import { AlertCircle, Users, Search, MapPin, Phone, Clock, CheckCircle, XCircle, Send, Menu, X } from 'lucide-react';

function DisasterManagementPlatform() {
  const [activeTab, setActiveTab] = useState('sos');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // SOS State
  const [sosRequests, setSosRequests] = useState([]);
  const [sosForm, setSosForm] = useState({
    name: '',
    phone: '',
    location: '',
    emergency: '',
    description: ''
  });

  // Missing Person State
  const [missingPersons, setMissingPersons] = useState([]);
  const [missingForm, setMissingForm] = useState({
    reporterName: '',
    reporterPhone: '',
    missingName: '',
    age: '',
    lastSeen: '',
    description: '',
    photo: ''
  });

  // Relief State
  const [reliefRequests, setReliefRequests] = useState([]);
  const [reliefForm, setReliefForm] = useState({
    name: '',
    phone: '',
    location: '',
    familySize: '',
    needs: {
      food: false,
      water: false,
      shelter: false,
      medical: false,
      clothing: false
    },
    urgency: 'medium'
  });

  // Load data from storage on mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const savedSos = localStorage.getItem('sosRequests');
    const savedMissing = localStorage.getItem('missingPersons');
    const savedRelief = localStorage.getItem('reliefRequests');
    
    if (savedSos) setSosRequests(JSON.parse(savedSos));
    if (savedMissing) setMissingPersons(JSON.parse(savedMissing));
    if (savedRelief) setReliefRequests(JSON.parse(savedRelief));
  };

  // SOS Functions
  const handleSosSubmit = (e) => {
    e.preventDefault();
    const newRequest = {
      id: Date.now(),
      ...sosForm,
      timestamp: new Date().toISOString(),
      status: 'pending'
    };
    const updated = [...sosRequests, newRequest];
    setSosRequests(updated);
    localStorage.setItem('sosRequests', JSON.stringify(updated));
    setSosForm({ name: '', phone: '', location: '', emergency: '', description: '' });
    alert('SOS request submitted successfully!');
  };

  const updateSosStatus = (id, status) => {
    const updated = sosRequests.map(req => 
      req.id === id ? { ...req, status } : req
    );
    setSosRequests(updated);
    localStorage.setItem('sosRequests', JSON.stringify(updated));
  };

  // Missing Person Functions
  const handleMissingSubmit = (e) => {
    e.preventDefault();
    const newReport = {
      id: Date.now(),
      ...missingForm,
      timestamp: new Date().toISOString(),
      status: 'missing'
    };
    const updated = [...missingPersons, newReport];
    setMissingPersons(updated);
    localStorage.setItem('missingPersons', JSON.stringify(updated));
    setMissingForm({
      reporterName: '',
      reporterPhone: '',
      missingName: '',
      age: '',
      lastSeen: '',
      description: '',
      photo: ''
    });
    alert('Missing person report submitted successfully!');
  };

  const updateMissingStatus = (id, status) => {
    const updated = missingPersons.map(person => 
      person.id === id ? { ...person, status } : person
    );
    setMissingPersons(updated);
    localStorage.setItem('missingPersons', JSON.stringify(updated));
  };

  // Relief Functions
  const handleReliefSubmit = (e) => {
    e.preventDefault();
    const newRequest = {
      id: Date.now(),
      ...reliefForm,
      timestamp: new Date().toISOString(),
      status: 'pending'
    };
    const updated = [...reliefRequests, newRequest];
    setReliefRequests(updated);
    localStorage.setItem('reliefRequests', JSON.stringify(updated));
    setReliefForm({
      name: '',
      phone: '',
      location: '',
      familySize: '',
      needs: {
        food: false,
        water: false,
        shelter: false,
        medical: false,
        clothing: false
      },
      urgency: 'medium'
    });
    alert('Relief request submitted successfully!');
  };

  const updateReliefStatus = (id, status) => {
    const updated = reliefRequests.map(req => 
      req.id === id ? { ...req, status } : req
    );
    setReliefRequests(updated);
    localStorage.setItem('reliefRequests', JSON.stringify(updated));
  };

  // Render SOS Tab
  const renderSosTab = () => (
    <div className="space-y-6">
      <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
        <div className="flex items-center">
          <AlertCircle className="text-red-500 mr-3" size={24} />
          <div>
            <h3 className="text-red-800 font-semibold">Emergency SOS</h3>
            <p className="text-red-700 text-sm">Submit urgent help requests in disaster situations</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Submit SOS Request</h2>
        <form onSubmit={handleSosSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
            <input
              type="text"
              required
              value={sosForm.name}
              onChange={(e) => setSosForm({...sosForm, name: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              placeholder="Enter your full name"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
            <input
              type="tel"
              required
              value={sosForm.phone}
              onChange={(e) => setSosForm({...sosForm, phone: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              placeholder="Enter contact number"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Current Location *</label>
            <input
              type="text"
              required
              value={sosForm.location}
              onChange={(e) => setSosForm({...sosForm, location: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              placeholder="Enter your current location"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Emergency Type *</label>
            <select
              required
              value={sosForm.emergency}
              onChange={(e) => setSosForm({...sosForm, emergency: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              <option value="">Select emergency type</option>
              <option value="medical">Medical Emergency</option>
              <option value="trapped">Trapped/Stuck</option>
              <option value="flood">Flood</option>
              <option value="fire">Fire</option>
              <option value="earthquake">Earthquake</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
            <textarea
              required
              value={sosForm.description}
              onChange={(e) => setSosForm({...sosForm, description: e.target.value})}
              rows="4"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              placeholder="Describe your emergency situation"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center justify-center"
          >
            <Send className="mr-2" size={20} />
            Submit SOS Request
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Active SOS Requests</h2>
        <div className="space-y-4">
          {sosRequests.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No active SOS requests</p>
          ) : (
            sosRequests.map(req => (
              <div key={req.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-lg text-gray-800">{req.name}</h3>
                    <p className="text-sm text-gray-600 flex items-center mt-1">
                      <Clock size={14} className="mr-1" />
                      {new Date(req.timestamp).toLocaleString()}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    req.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    req.status === 'responding' ? 'bg-blue-100 text-blue-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {req.status.toUpperCase()}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-3 text-sm">
                  <p className="flex items-center text-gray-700">
                    <Phone size={14} className="mr-2 text-gray-500" />
                    {req.phone}
                  </p>
                  <p className="flex items-center text-gray-700">
                    <MapPin size={14} className="mr-2 text-gray-500" />
                    {req.location}
                  </p>
                </div>
                
                <div className="mb-3">
                  <p className="text-sm font-medium text-gray-700">Emergency: <span className="text-red-600">{req.emergency}</span></p>
                  <p className="text-sm text-gray-600 mt-1">{req.description}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => updateSosStatus(req.id, 'responding')}
                    className="flex-1 bg-blue-500 text-white py-2 rounded text-sm font-medium hover:bg-blue-600 transition-colors"
                  >
                    Responding
                  </button>
                  <button
                    onClick={() => updateSosStatus(req.id, 'resolved')}
                    className="flex-1 bg-green-500 text-white py-2 rounded text-sm font-medium hover:bg-green-600 transition-colors"
                  >
                    Resolved
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  // Render Missing Persons Tab
  const renderMissingTab = () => (
    <div className="space-y-6">
      <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded">
        <div className="flex items-center">
          <Users className="text-orange-500 mr-3" size={24} />
          <div>
            <h3 className="text-orange-800 font-semibold">Missing Persons Registry</h3>
            <p className="text-orange-700 text-sm">Report and search for missing persons</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Report Missing Person</h2>
        <form onSubmit={handleMissingSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
              <input
                type="text"
                required
                value={missingForm.reporterName}
                onChange={(e) => setMissingForm({...missingForm, reporterName: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Reporter name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Phone *</label>
              <input
                type="tel"
                required
                value={missingForm.reporterPhone}
                onChange={(e) => setMissingForm({...missingForm, reporterPhone: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Reporter phone"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Missing Person's Name *</label>
              <input
                type="text"
                required
                value={missingForm.missingName}
                onChange={(e) => setMissingForm({...missingForm, missingName: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Full name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Age *</label>
              <input
                type="number"
                required
                value={missingForm.age}
                onChange={(e) => setMissingForm({...missingForm, age: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Age"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Last Seen Location *</label>
            <input
              type="text"
              required
              value={missingForm.lastSeen}
              onChange={(e) => setMissingForm({...missingForm, lastSeen: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Last known location"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Physical Description *</label>
            <textarea
              required
              value={missingForm.description}
              onChange={(e) => setMissingForm({...missingForm, description: e.target.value})}
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Height, clothing, distinguishing features, etc."
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors flex items-center justify-center"
          >
            <Search className="mr-2" size={20} />
            Submit Missing Person Report
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Missing Persons Database</h2>
        <div className="space-y-4">
          {missingPersons.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No missing persons reported</p>
          ) : (
            missingPersons.map(person => (
              <div key={person.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-lg text-gray-800">{person.missingName}</h3>
                    <p className="text-sm text-gray-600">Age: {person.age}</p>
                    <p className="text-sm text-gray-600 flex items-center mt-1">
                      <Clock size={14} className="mr-1" />
                      Reported: {new Date(person.timestamp).toLocaleString()}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    person.status === 'missing' ? 'bg-red-100 text-red-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {person.status === 'missing' ? 'MISSING' : 'FOUND'}
                  </span>
                </div>
                
                <div className="mb-3 text-sm">
                  <p className="flex items-center text-gray-700 mb-1">
                    <MapPin size={14} className="mr-2 text-gray-500" />
                    Last seen: {person.lastSeen}
                  </p>
                  <p className="text-gray-600 mt-2"><strong>Description:</strong> {person.description}</p>
                  <p className="text-gray-600 mt-2">
                    <strong>Reporter:</strong> {person.reporterName} ({person.reporterPhone})
                  </p>
                </div>

                {person.status === 'missing' && (
                  <button
                    onClick={() => updateMissingStatus(person.id, 'found')}
                    className="w-full bg-green-500 text-white py-2 rounded text-sm font-medium hover:bg-green-600 transition-colors flex items-center justify-center"
                  >
                    <CheckCircle size={16} className="mr-2" />
                    Mark as Found
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  // Render Relief Tab
  const renderReliefTab = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <div className="flex items-center">
          <AlertCircle className="text-blue-500 mr-3" size={24} />
          <div>
            <h3 className="text-blue-800 font-semibold">Relief & Support</h3>
            <p className="text-blue-700 text-sm">Request essential supplies and assistance</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Request Relief Support</h2>
        <form onSubmit={handleReliefSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
              <input
                type="text"
                required
                value={reliefForm.name}
                onChange={(e) => setReliefForm({...reliefForm, name: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
              <input
                type="tel"
                required
                value={reliefForm.phone}
                onChange={(e) => setReliefForm({...reliefForm, phone: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Contact number"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
            <input
              type="text"
              required
              value={reliefForm.location}
              onChange={(e) => setReliefForm({...reliefForm, location: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Your current location"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Family Size *</label>
            <input
              type="number"
              required
              value={reliefForm.familySize}
              onChange={(e) => setReliefForm({...reliefForm, familySize: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Number of people"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Required Supplies *</label>
            <div className="space-y-2">
              {Object.keys(reliefForm.needs).map(need => (
                <label key={need} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={reliefForm.needs[need]}
                    onChange={(e) => setReliefForm({
                      ...reliefForm,
                      needs: {...reliefForm.needs, [need]: e.target.checked}
                    })}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-700 capitalize">{need}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Urgency Level *</label>
            <select
              required
              value={reliefForm.urgency}
              onChange={(e) => setReliefForm({...reliefForm, urgency: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="low">Low - Can wait a few days</option>
              <option value="medium">Medium - Needed within 24 hours</option>
              <option value="high">High - Urgent, needed immediately</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center"
          >
            <Send className="mr-2" size={20} />
            Submit Relief Request
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Active Relief Requests</h2>
        <div className="space-y-4">
          {reliefRequests.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No active relief requests</p>
          ) : (
            reliefRequests.map(req => (
              <div key={req.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-lg text-gray-800">{req.name}</h3>
                    <p className="text-sm text-gray-600">Family Size: {req.familySize} people</p>
                    <p className="text-sm text-gray-600 flex items-center mt-1">
                      <Clock size={14} className="mr-1" />
                      {new Date(req.timestamp).toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      req.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      req.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {req.status.toUpperCase()}
                    </span>
                    <p className={`text-xs mt-1 font-semibold ${
                      req.urgency === 'high' ? 'text-red-600' :
                      req.urgency === 'medium' ? 'text-orange-600' :
                      'text-green-600'
                    }`}>
                      {req.urgency.toUpperCase()} URGENCY
                    </p>
                  </div>
                </div>
                
                <div className="mb-3 text-sm">
                  <p className="flex items-center text-gray-700 mb-1">
                    <Phone size={14} className="mr-2 text-gray-500" />
                    {req.phone}
                  </p>
                  <p className="flex items-center text-gray-700">
                    <MapPin size={14} className="mr-2 text-gray-500" />
                    {req.location}
                  </p>
                  <div className="mt-2">
                    <p className="font-medium text-gray-700">Required Supplies:</p>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {Object.entries(req.needs).filter(([_, val]) => val).map(([need]) => (
                        <span key={need} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs capitalize">
                          {need}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => updateReliefStatus(req.id, 'processing')}
                    className="flex-1 bg-blue-500 text-white py-2 rounded text-sm font-medium hover:bg-blue-600 transition-colors"
                  >
                    Processing
                  </button>
                  <button
                    onClick={() => updateReliefStatus(req.id, 'delivered')}
                    className="flex-1 bg-green-500 text-white py-2 rounded text-sm font-medium hover:bg-green-600 transition-colors"
                  >
                    Delivered
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bggradienttobr from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bggradienttobr from-red-600 to-orange-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Disaster Management Platform</h1>
              <p className="text-red-100 text-sm mt-1">Emergency Response & Relief System</p>
            </div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className={`${mobileMenuOpen ? 'block' : 'hidden'} md:flex space-y-2 md:space-y-0 md:space-x-1 py-2`}>
            <button
              onClick={() => {
                setActiveTab('sos');
                setMobileMenuOpen(false);
              }}
              className={`w-full md:w-auto px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'sos'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-center">
                <AlertCircle size={18} className="mr-2" />
                SOS Requests
              </div>
            </button>
            
            <button
              onClick={() => {
                setActiveTab('missing');
                setMobileMenuOpen(false);
              }}
              className={`w-full md:w-auto px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'missing'
                  ? 'bg-orange-600 text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-center">
                <Users size={18} className="mr-2" />
                Missing Persons
              </div>
            </button>
            
            <button
              onClick={() => {
                setActiveTab('relief');
                setMobileMenuOpen(false);
              }}
              className={`w-full md:w-auto px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'relief'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-center">
                <Search size={18} className="mr-2" />
                Relief Support
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'sos' && renderSosTab()}
        {activeTab === 'missing' && renderMissingTab()}
        {activeTab === 'relief' && renderReliefTab()}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-3">Emergency Contacts</h3>
              <p className="text-gray-300 text-sm">Police: 100</p>
              <p className="text-gray-300 text-sm">Ambulance: 108</p>
              <p className="text-gray-300 text-sm">Fire: 101</p>
              <p className="text-gray-300 text-sm">Disaster Management: 1078</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
              <p className="text-gray-300 text-sm">Safety Guidelines</p>
              <p className="text-gray-300 text-sm">Evacuation Routes</p>
              <p className="text-gray-300 text-sm">Relief Centers</p>
              <p className="text-gray-300 text-sm">Volunteer Portal</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">About</h3>
              <p className="text-gray-300 text-sm">
                This platform helps coordinate disaster response efforts, 
                connect missing persons with their families, and distribute 
                relief supplies efficiently.
              </p>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400 text-sm">
            <p>© 2025 Disaster Management Platform. All rights reserved.</p>
            <p className="mt-2">Emergency services available 24/7</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
export default DisasterManagementPlatform;