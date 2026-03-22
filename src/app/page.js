"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  HeartHandshake, QrCode, Upload, Send, Play, Pause, RotateCw, Settings, ChevronRight, Activity, Users, Ticket, TrendingUp,
  CheckCircle, XCircle, Camera, Check, AlertCircle, Info
} from 'lucide-react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { useEffect, useRef } from 'react';

export default function CampaignDashboard() {
  const [activeTab, setActiveTab] = useState('campaign');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginPasscode, setLoginPasscode] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if(loginPasscode === '108') {
      setIsAuthenticated(true);
    } else {
      alert("Invalid Temple Pin");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFFEFA] relative overflow-hidden">
         {/* Divine Background decorations */}
         <div className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] bg-gradient-to-br from-[#FF9933]/10 to-transparent rounded-full blur-3xl z-0"></div>
         <div className="absolute bottom-[-10%] left-[-5%] w-[40vw] h-[40vw] bg-gradient-to-tr from-[#CC7A29]/10 to-transparent rounded-full blur-3xl z-0"></div>
         
         <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full max-w-md bg-white rounded-[2rem] shadow-2xl p-10 border border-orange-50 z-10"
         >
            <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FF9933] to-[#CC7A29] flex items-center justify-center shadow-lg shadow-orange-500/20">
                  <HeartHandshake className="text-white w-8 h-8" />
                </div>
            </div>
            
            <div className="text-center mb-10">
              <h1 className="text-3xl font-outfit font-bold text-gray-800 mb-2">Prasadam System</h1>
              <p className="text-gray-500 font-inter text-sm">Secure Command Gateway</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
               <div>
                 <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Temple Passcode</label>
                 <div className="relative">
                    <input 
                      type="password" 
                      value={loginPasscode}
                      onChange={(e) => setLoginPasscode(e.target.value)}
                      placeholder="Enter 108 to test" 
                      className="w-full pl-5 pr-12 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF9933]/50 focus:border-[#FF9933] transition-all bg-gray-50/50" 
                    />
                 </div>
               </div>
               
               <button 
                  type="submit"
                  className="w-full bg-gray-900 hover:bg-black text-white py-4 rounded-xl font-semibold shadow-lg shadow-gray-900/20 transition-all flex items-center justify-center gap-2 group"
               >
                  Authorize Access <ChevronRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
               </button>
            </form>
         </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#FFFEFA]">
      
      {/* Sidebar Architecture */}
      <aside className="w-full md:w-64 bg-white border-r border-orange-100 flex flex-col pt-8 pb-4 shadow-sm z-10">
        <div className="px-6 flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF9933] to-[#CC7A29] flex items-center justify-center shadow-md">
            <HeartHandshake className="text-white w-5 h-5" />
          </div>
          <div>
            <h1 className="font-outfit font-bold text-lg text-gray-800 leading-tight">Prasadam</h1>
            <p className="text-xs text-gray-500 font-medium tracking-wider uppercase">Distribution</p>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {[
            { id: 'overview', icon: Activity, label: 'Overview' },
            { id: 'campaign', icon: Send, label: 'Campaign Builder' },
            { id: 'scanner', icon: QrCode, label: 'Live Scanner' },
            { id: 'analytics', icon: TrendingUp, label: 'Analytics' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === item.id 
                ? 'bg-[#FFF3E8] text-[#CC7A29]' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-[#FF9933]' : 'text-gray-400'}`} />
              {item.label}
              {activeTab === item.id && <ChevronRight className="w-4 h-4 ml-auto opacity-50" />}
            </button>
          ))}
        </nav>

        <div className="mt-auto px-4">
          <button onClick={() => setIsAuthenticated(false)} className="w-full flex items-center gap-3 px-3 py-3 text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors">
            <Settings className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 overflow-auto bg-[#F5EEDC]/10 pb-20">
        {/* Dynamic Header */}
        <header className="px-8 py-6 flex justify-between items-center sticky top-0 bg-[#FFFEFA]/80 backdrop-blur-md z-0 border-b border-orange-100">
          <h2 className="text-2xl font-outfit font-semibold text-gray-800">
            {activeTab === 'campaign' && 'Campaign Builder'}
            {activeTab === 'overview' && 'System Overview'}
            {activeTab === 'scanner' && 'Scanner Node'}
            {activeTab === 'analytics' && 'Festival Reports'}
          </h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-sm font-medium text-gray-600">Sys: Operational</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white shadow-sm ring-1 ring-orange-100 overflow-hidden">
              <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Admin" alt="Admin user" className="w-full h-full object-cover"/>
            </div>
          </div>
        </header>

        {/* Dynamic Screens */}
        <div className="px-8 py-6 max-w-6xl mx-auto">
          {activeTab === 'campaign' && <CampaignBuilderScreen />}
          {activeTab === 'overview' && <OverviewScreen />}
          {activeTab === 'scanner' && <ScannerNodeScreen />}
        </div>
      </main>
    </div>
  );
}

function OverviewScreen() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Scans Today" value="8,402" icon={QrCode} trend="+12%" color="bg-[#FF9933]" />
        <StatCard title="Pending Messages" value="1,240" icon={Send} trend="-5%" color="bg-blue-500" />
        <StatCard title="Volunteers Active" value="45" icon={Users} trend="+3" color="bg-green-500" />
      </div>
      
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 pt-5">
         <h3 className="font-outfit font-semibold text-lg text-gray-800 mb-4">Live Traffic Queue</h3>
         <div className="h-48 border-2 border-dashed border-gray-100 rounded-xl flex items-center justify-center bg-gray-50/50">
            <p className="text-gray-400 text-sm flex items-center gap-2">
              <Activity className="w-4 h-4" /> Live Traffic Chart Visualization Placeholder
            </p>
         </div>
      </div>
    </div>
  );
}

function CampaignBuilderScreen() {
  const [uploadStatus, setUploadStatus] = useState(null); // 'uploading', 'success', 'error'
  const [uploadMessage, setUploadMessage] = useState('');
  const fileInputRef = useRef(null);

  const handleFileUpload = async (event) => {
      const file = event.target.files?.[0] || event.dataTransfer?.files?.[0];
      if (!file) return;

      setUploadStatus('uploading');
      setUploadMessage('Processing CSV...');

      const formData = new FormData();
      formData.append('file', file);
      // Pass a dummy eventId for now (optional)
      formData.append('eventId', '65f1a23b4c9e8d7a123f1b2c'); 

      try {
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/ingestion/upload`, {
              method: 'POST',
              body: formData,
          });
          const result = await res.json();
          
          if (res.ok) {
              setUploadStatus('success');
              setUploadMessage(result.message);
              alert(`Success! ${result.message}`);
          } else {
              setUploadStatus('error');
              setUploadMessage(result.error || 'Upload failed');
              alert(`Error: ${result.error}`);
          }
      } catch (err) {
          setUploadStatus('error');
          setUploadMessage('Network error. Is the backend running?');
          console.error(err);
      }
      
      // Reset input
      if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDragOver = (e) => {
      e.preventDefault();
  };

  const handleDrop = (e) => {
      e.preventDefault();
      handleFileUpload(e);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Configuration Column */}
      <div className="lg:col-span-2 space-y-6">
        <motion.div 
          initial={{ opacity: 0, y: 15 }} 
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-orange-100 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-[#FF9933]"></div>
          <h3 className="text-xl font-outfit font-semibold text-gray-800 mb-1">Create Event</h3>
          <p className="text-sm text-gray-500 mb-6 font-inter">Setup an event for QR mapping and routing.</p>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Event Name</label>
              <input type="text" placeholder="e.g. Janmashtami 2026 - Evening" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF9933]/50 focus:border-[#FF9933] transition-all" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                 <input type="date" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF9933]/50 focus:border-[#FF9933] transition-all" />
               </div>
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">QR Type</label>
                 <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF9933]/50 bg-white">
                    <option>Individual (1 QR = 1 Token)</option>
                    <option>Category (Fallback)</option>
                 </select>
               </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 15 }} 
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-xl font-outfit font-semibold text-gray-800 mb-1">Ingest Datasets</h3>
              <p className="text-sm text-gray-500 font-inter">Upload attendees via CSV for auto-processing.</p>
            </div>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 px-4 py-2 bg-gray-50 text-gray-700 rounded-lg text-sm font-medium border border-gray-200 hover:bg-gray-100 transition"
              disabled={uploadStatus === 'uploading'}
            >
              {uploadStatus === 'uploading' ? (
                 <RotateCw className="w-4 h-4 animate-spin text-[#FF9933]" />
              ) : (
                 <Upload className="w-4 h-4" />
              )}
              {uploadStatus === 'uploading' ? 'Parsing...' : 'Browse Files'}
            </button>
            <input 
              type="file" 
              accept=".csv" 
              ref={fileInputRef} 
              style={{ display: 'none' }} 
              onChange={handleFileUpload} 
            />
          </div>
          
          <div 
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="border-2 border-dashed border-gray-200 bg-gray-50/50 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-[#FF9933]/50 hover:bg-[#FFF3E8]/30 transition group"
            onClick={() => fileInputRef.current?.click()}
          >
             <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3 group-hover:bg-[#FF9933]/10 transition">
                {uploadStatus === 'uploading' ? (
                   <RotateCw className="w-6 h-6 animate-spin text-[#FF9933]" />
                ) : (
                   <Upload className="w-6 h-6 text-gray-400 group-hover:text-[#FF9933] transition" />
                )}
             </div>
             <p className="font-medium text-gray-700">
               {uploadStatus === 'uploading' ? "Uploading..." : "Drag & drop your CSV file"}
             </p>
             <p className={`text-xs mt-1 ${uploadStatus === 'success' ? 'text-green-500 font-bold' : uploadStatus === 'error' ? 'text-red-500 font-bold' : 'text-gray-500'}`}>
                {uploadMessage || "Columns req: Name, Phone, Category"}
             </p>
          </div>
        </motion.div>
      </div>

      {/* Campaign Ops Sidebar */}
      <div className="space-y-6">
        <motion.div 
          initial={{ opacity: 0, x: 15 }} 
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-900 rounded-2xl p-6 shadow-xl text-white relative overflow-hidden"
        >
          {/* subtle decoration */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-[#FF9933]/20 to-transparent rounded-full blur-2xl"></div>

          <h3 className="font-outfit font-semibold text-lg mb-4 flex items-center gap-2">
            <Send className="w-5 h-5 text-[#FF9933]" /> Live WAPI Panel
          </h3>
          
          <div className="space-y-4 mb-6">
            <div className="bg-gray-800 rounded-xl p-4 flex justify-between items-center">
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1">Queue Size</p>
                <p className="text-2xl font-outfit font-bold">1,402</p>
              </div>
              <Activity className="w-8 h-8 text-blue-400 opacity-50" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-800 rounded-xl p-3 border border-gray-700">
                <p className="text-xs text-gray-400 mb-1">Rate Limit</p>
                <p className="text-sm font-semibold text-[#FF9933]">10 / sec</p>
              </div>
              <div className="bg-gray-800 rounded-xl p-3 border border-gray-700">
                <p className="text-xs text-gray-400 mb-1">Errors</p>
                <p className="text-sm font-semibold text-red-400">0</p>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 bg-[#FF9933] hover:bg-[#E68A2E] text-white py-3 rounded-xl font-medium flex justify-center items-center gap-2 transition shadow-lg shadow-orange-500/20">
              <Play className="w-4 h-4 fill-white flex-shrink-0" /> Launch
            </button>
            <button className="p-3 bg-gray-800 hover:bg-gray-700 rounded-xl text-white transition border border-gray-700 flex-shrink-0">
               <Pause className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 15 }} 
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
        >
          <div className="flex justify-between items-center mb-4">
             <h4 className="font-outfit font-semibold text-gray-800 text-sm">Recent Actions</h4>
             <button className="text-xs text-[#FF9933] font-medium hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {[1,2,3].map((i) => (
              <div key={i} className="flex gap-3">
                 <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 mt-1">
                    <RotateCw className="w-4 h-4 text-blue-500" />
                 </div>
                 <div>
                    <p className="text-sm text-gray-800 font-medium leading-tight">Sync Completed (BulkUpload)</p>
                    <p className="text-xs text-gray-500">Dataset 'Patrons_Final' parsed correctly. 430 entries loaded.</p>
                 </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

    </div>
  );
}

function StatCard({ title, value, icon: Icon, trend, color }) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-center gap-4">
       <div className={`w-12 h-12 rounded-full ${color} flex items-center justify-center flex-shrink-0 shadow-sm`}>
          <Icon className="w-6 h-6 text-white" />
       </div>
       <div>
          <p className="text-sm text-gray-500 font-medium mb-1">{title}</p>
          <div className="flex items-baseline gap-2">
            <h4 className="text-2xl font-outfit font-bold text-gray-800">{value}</h4>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${trend.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {trend}
            </span>
          </div>
       </div>
    </div>
  );
}

function ScannerNodeScreen() {
  const [scanState, setScanState] = useState('idle'); // idle, scanning, valid, invalid
  const [scannedData, setScannedData] = useState(null);
  
  useEffect(() => {
    if (scanState === 'scanning') {
      const scanner = new Html5QrcodeScanner("reader", { 
        qrbox: { width: 250, height: 250 }, 
        fps: 10,
      }, false);
  
      scanner.render((text) => {
        scanner.clear();
        // Mock API Validation Delay
        setScanState('validating');
        setTimeout(() => {
          setScannedData({ name: "Rahul Sharma", category: "VIP", id: text });
          setScanState('valid');
        }, 500);
      }, (err) => {
        // Ignore errors during fast scan
      });

      return () => {
        scanner.clear().catch(console.error);
      };
    }
  }, [scanState]);

  const resetScanner = () => {
    setScanState('idle');
    setScannedData(null);
  };

  return (
    <div className="max-w-md mx-auto">
      {/* Scanner Viewport */}
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 relative">
        <div className="bg-gray-900 px-6 py-4 flex justify-between items-center text-white">
          <div>
             <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">Gateway 1</p>
             <p className="font-outfit font-medium flex items-center gap-2"><QrCode className="w-4 h-4 text-[#FF9933]"/> Entrance Scanner</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center shadow-inner">
             <Camera className="w-5 h-5 text-gray-300" />
          </div>
        </div>
        
        <div className="p-6 bg-gray-50 flex flex-col items-center min-h-[460px]">
          {scanState === 'idle' && (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center justify-center flex-1 h-full w-full py-8"
            >
               <div className="relative mb-8">
                <div className="absolute inset-0 bg-[#FF9933]/20 animate-ping rounded-full"></div>
                <div className="w-24 h-24 bg-white border border-gray-100 shadow-xl rounded-full flex flex-col items-center justify-center relative z-10">
                  <QrCode className="w-10 h-10 text-[#FF9933]" />
                </div>
              </div>
              <h3 className="text-xl font-outfit font-semibold text-gray-800 mb-2">Ready to Scan</h3>
              <p className="text-center text-gray-500 text-sm mb-10 px-4 font-inter">Position the attendee's QR code within the frame for instant validation.</p>
              
              <button 
                onClick={() => setScanState('scanning')}
                className="w-full bg-[#FF9933] hover:bg-[#E68A2E] text-white py-4 rounded-2xl font-semibold shadow-lg shadow-orange-500/30 transition-all flex items-center justify-center gap-2 text-lg"
              >
                <Camera className="w-6 h-6" /> Activate Camera
              </button>
            </motion.div>
          )}

          {scanState === 'scanning' && (
             <div className="w-full h-full flex flex-col">
                <div id="reader" className="w-full rounded-2xl overflow-hidden shadow-inner border-4 border-dashed border-[#FF9933] bg-gray-100 min-h-[300px]"></div>
                <button onClick={resetScanner} className="mt-6 text-sm text-gray-500 hover:text-gray-800 font-medium pb-2 border-b border-transparent hover:border-gray-800 self-center transition-all">Cancel Scanning</button>
             </div>
          )}

          {scanState === 'validating' && (
             <div className="flex flex-col items-center justify-center flex-1 h-full py-12 w-full">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-gray-200 border-t-[#FF9933] rounded-full animate-spin mb-6"></div>
                  <div className="absolute inset-0 flex items-center justify-center mb-6">
                     <QrCode className="w-6 h-6 text-gray-400" />
                  </div>
                </div>
                <p className="text-lg font-outfit font-medium text-gray-800">Verifying Cryptographically...</p>
                <p className="text-xs text-gray-400 mt-2 tracking-wider">SECURE SH256 TOKEN</p>
             </div>
          )}

          {scanState === 'valid' && scannedData && (
             <motion.div 
                initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                className="w-full"
             >
                <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center mb-6 relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-green-400/10 rounded-full blur-3xl"></div>
                   <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-500/30 ring-4 ring-green-100">
                      <Check className="w-8 h-8 text-white" strokeWidth={3} />
                   </div>
                   <h2 className="text-2xl font-outfit font-bold text-gray-900 mb-1">Valid Token</h2>
                   <p className="text-green-700 font-medium tracking-wide">Access Granted.</p>
                </div>
                
                <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-5 mb-6 space-y-4">
                   <div className="flex justify-between items-start">
                     <div>
                       <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider mb-1">Devotee Name</p>
                       <p className="text-xl font-outfit font-semibold text-gray-800">{scannedData.name}</p>
                     </div>
                     <span className="inline-block bg-purple-100 text-purple-700 font-bold px-3 py-1 rounded-lg text-sm shadow-sm">{scannedData.category}</span>
                   </div>
                   <div className="bg-gray-50 border border-gray-100 rounded-xl p-3 flex justify-between items-center">
                        <p className="text-xs text-gray-500 font-medium flex items-center gap-1"><Ticket className="w-4 h-4"/> Entitlement</p>
                        <p className="font-semibold text-gray-800 text-sm">1x VIP Prasadam Meal</p>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-auto">
                   <button onClick={resetScanner} className="py-4 rounded-xl border border-gray-300 text-gray-600 font-semibold hover:bg-gray-100 hover:text-gray-900 transition flex justify-center items-center gap-2">
                       Reset
                   </button>
                   <button onClick={resetScanner} className="py-4 rounded-xl bg-gray-900 text-white font-semibold shadow-xl shadow-gray-900/20 hover:bg-black transition flex items-center justify-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-400" /> Complete
                   </button>
                </div>
             </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}
