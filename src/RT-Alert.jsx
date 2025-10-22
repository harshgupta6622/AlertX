import { useState, useEffect } from 'react';
import { AlertTriangle, Activity, MapPin, Users, Cloud, Droplets, Wind, Thermometer, Bell, CheckCircle, AlertCircle, TrendingUp, Radio, Zap } from 'lucide-react';

function DisasterRealtimeDashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [alerts] = useState([
    { id: 1, type: 'critical', title: 'Severe Cyclone Warning', location: 'Coastal Odisha', time: '2 mins ago', status: 'active', severity: 'high' },
    { id: 2, type: 'warning', title: 'Heavy Rainfall Alert', location: 'Mumbai Metropolitan', time: '15 mins ago', status: 'active', severity: 'medium' },
    { id: 3, type: 'info', title: 'Flood Risk Assessment', location: 'Bihar Region', time: '1 hour ago', status: 'monitoring', severity: 'low' },
    { id: 4, type: 'critical', title: 'Earthquake Detected', location: 'Uttarakhand', time: '3 hours ago', status: 'resolved', severity: 'high' }
  ]);

  const [liveData, setLiveData] = useState({
    activeDisasters: 12,
    peopleAffected: 45280,
    rescueTeams: 34,
    shelterCapacity: 78
  });

  const [weatherData] = useState([
    { location: 'Delhi NCR', temp: 32, humidity: 65, windSpeed: 12, condition: 'Cloudy', risk: 'low' },
    { location: 'Mumbai', temp: 28, humidity: 85, windSpeed: 35, condition: 'Heavy Rain', risk: 'high' },
    { location: 'Chennai', temp: 30, humidity: 75, windSpeed: 20, condition: 'Moderate Rain', risk: 'medium' },
    { location: 'Kolkata', temp: 31, humidity: 80, windSpeed: 25, condition: 'Stormy', risk: 'high' }
  ]);

  const [affectedRegions] = useState([
    { name: 'Coastal Odisha', affected: 12500, status: 'critical', teams: 8 },
    { name: 'Mumbai Metro', affected: 8900, status: 'warning', teams: 12 },
    { name: 'Bihar Plains', affected: 15400, status: 'monitoring', teams: 6 },
    { name: 'Uttarakhand Hills', affected: 8480, status: 'stable', teams: 8 }
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      // Simulate live data updates
      setLiveData(prev => ({
        activeDisasters: Math.max(0, prev.activeDisasters + Math.floor(Math.random() * 3) - 1),
        peopleAffected: Math.max(0, prev.peopleAffected + Math.floor(Math.random() * 100) - 50),
        rescueTeams: Math.max(0, prev.rescueTeams + Math.floor(Math.random() * 2) - 1),
        shelterCapacity: Math.max(0, Math.min(100, prev.shelterCapacity + Math.floor(Math.random() * 6) - 3))
      }));
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const getAlertIcon = (type) => {
    switch(type) {
      case 'critical': return <AlertTriangle className="w-5 h-5" />;
      case 'warning': return <AlertCircle className="w-5 h-5" />;
      case 'info': return <Bell className="w-5 h-5" />;
      default: return <Activity className="w-5 h-5" />;
    }
  };

  const getAlertColor = (type) => {
    switch(type) {
      case 'critical': return 'bg-red-50 border-red-300 text-red-700';
      case 'warning': return 'bg-orange-50 border-orange-300 text-orange-700';
      case 'info': return 'bg-blue-50 border-blue-300 text-blue-700';
      default: return 'bg-gray-50 border-gray-300 text-gray-700';
    }
  };

  const getRiskColor = (risk) => {
    switch(risk) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-orange-600 bg-orange-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'critical': return 'bg-red-500';
      case 'warning': return 'bg-orange-500';
      case 'monitoring': return 'bg-yellow-500';
      case 'stable': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bggradienttobr from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-red-500 p-2 rounded-lg">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Real-Time Disaster Monitoring</h1>
                <p className="text-sm text-slate-400">Live Updates & Alerts</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-green-500 px-3 py-2 rounded-lg">
                <Radio className="w-4 h-4 text-white animate-pulse" />
                <span className="text-sm font-semibold text-white">LIVE</span>
              </div>
              <div className="text-right">
                <div className="text-white font-semibold">{currentTime.toLocaleTimeString()}</div>
                <div className="text-xs text-slate-400">{currentTime.toLocaleDateString()}</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bggradienttobr from-red-500 to-red-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <AlertTriangle className="w-8 h-8 opacity-80" />
              <TrendingUp className="w-5 h-5 opacity-60" />
            </div>
            <div className="text-3xl font-bold mb-1">{liveData.activeDisasters}</div>
            <div className="text-sm opacity-90">Active Disasters</div>
          </div>

          <div className="bggradienttobr from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 opacity-80" />
              <Activity className="w-5 h-5 opacity-60 animate-pulse" />
            </div>
            <div className="text-3xl font-bold mb-1">{liveData.peopleAffected.toLocaleString()}</div>
            <div className="text-sm opacity-90">People Affected</div>
          </div>

          <div className="bggradienttobr from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <Zap className="w-8 h-8 opacity-80" />
              <CheckCircle className="w-5 h-5 opacity-60" />
            </div>
            <div className="text-3xl font-bold mb-1">{liveData.rescueTeams}</div>
            <div className="text-sm opacity-90">Active Rescue Teams</div>
          </div>

          <div className="bggradienttobr from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <MapPin className="w-8 h-8 opacity-80" />
              <div className="text-lg font-bold">{liveData.shelterCapacity}%</div>
            </div>
            <div className="text-3xl font-bold mb-1">Available</div>
            <div className="text-sm opacity-90">Shelter Capacity</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Real-Time Alerts */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-slate-800 rounded-xl shadow-xl p-6 border border-slate-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Bell className="w-6 h-6 text-red-500" />
                  Active Alerts
                </h2>
                <span className="text-sm text-slate-400">{alerts.filter(a => a.status === 'active').length} Active</span>
              </div>
              
              <div className="space-y-3">
                {alerts.map(alert => (
                  <div key={alert.id} className={`border-2 rounded-lg p-4 transition ${getAlertColor(alert.type)}`}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        {getAlertIcon(alert.type)}
                        <div>
                          <h3 className="font-bold">{alert.title}</h3>
                          <div className="flex items-center gap-2 text-sm mt-1">
                            <MapPin className="w-4 h-4" />
                            <span>{alert.location}</span>
                            <span className="opacity-60">• {alert.time}</span>
                          </div>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        alert.status === 'active' ? 'bg-red-600 text-white' :
                        alert.status === 'monitoring' ? 'bg-yellow-600 text-white' :
                        'bg-green-600 text-white'
                      }`}>
                        {alert.status.toUpperCase()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Affected Regions */}
            <div className="bg-slate-800 rounded-xl shadow-xl p-6 border border-slate-700">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-blue-500" />
                Affected Regions
              </h2>
              <div className="space-y-3">
                {affectedRegions.map((region, idx) => (
                  <div key={idx} className="bg-slate-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-white">{region.name}</h3>
                        <p className="text-sm text-slate-400">{region.affected.toLocaleString()} people affected</p>
                      </div>
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(region.status)} animate-pulse`}></div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">Rescue Teams: {region.teams}</span>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        region.status === 'critical' ? 'bg-red-500 text-white' :
                        region.status === 'warning' ? 'bg-orange-500 text-white' :
                        region.status === 'monitoring' ? 'bg-yellow-500 text-white' :
                        'bg-green-500 text-white'
                      }`}>
                        {region.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Weather & Risk Data */}
          <div className="space-y-4">
            <div className="bg-slate-800 rounded-xl shadow-xl p-6 border border-slate-700">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Cloud className="w-6 h-6 text-cyan-500" />
                Weather Conditions
              </h2>
              <div className="space-y-3">
                {weatherData.map((weather, idx) => (
                  <div key={idx} className="bg-slate-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-white">{weather.location}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getRiskColor(weather.risk)}`}>
                        {weather.risk.toUpperCase()}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div className="flex items-center gap-1 text-slate-300">
                        <Thermometer className="w-4 h-4 text-red-400" />
                        <span>{weather.temp}°C</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-300">
                        <Droplets className="w-4 h-4 text-blue-400" />
                        <span>{weather.humidity}%</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-300">
                        <Wind className="w-4 h-4 text-cyan-400" />
                        <span>{weather.windSpeed}km/h</span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-400 mt-2">{weather.condition}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* System Status */}
            <div className="bg-slate-800 rounded-xl shadow-xl p-6 border border-slate-700">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Activity className="w-6 h-6 text-green-500" />
                System Status
              </h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Data Connection</span>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-green-500 text-sm font-semibold">Online</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Alert System</span>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-green-500 text-sm font-semibold">Active</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Weather Feed</span>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-green-500 text-sm font-semibold">Synced</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Emergency Network</span>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-green-500 text-sm font-semibold">Ready</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default DisasterRealtimeDashboard;