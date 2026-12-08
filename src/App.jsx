import React, { useState, useEffect, useRef } from 'react';
import { 
  Activity, 
  AlertTriangle, 
  ArrowRight, 
  Bell, 
  CheckCircle2, 
  ChevronRight, 
  Cpu, 
  IndianRupee, 
  Droplets, 
  Fan, 
  Gauge, 
  Globe, 
  Info, 
  Layers, 
  Map, 
  MapPin, 
  Navigation, 
  Plus, 
  QrCode, 
  RefreshCw, 
  RotateCcw, 
  Shield, 
  Sliders, 
  Thermometer, 
  TrendingUp, 
  Truck, 
  User, 
  Warehouse, 
  Wind, 
  X,
  MapPin as PinIcon,
  MessageSquare,
  Database,
  Search,
  Trash2,
  BookOpen
} from 'lucide-react';
import './App.css';

// Translation Dictionaries for Multilingual Support
const translations = {
  en: {
    title: "AgriFlow 360",
    subtitle: "AI-Powered Farm-to-Market Supply Chain Automation",
    farmerPortal: "Farmer Portal",
    driverPanel: "Driver Panel",
    controlRoom: "Autonomous Control",
    batching: "Cooperative Transport",
    traceability: "QR Traceability",
    registerCrop: "Register Crop Batch",
    cropType: "Crop Type",
    quantity: "Quantity (kg)",
    harvestDate: "Harvest Date",
    storageLoc: "Storage Location",
    destMandi: "Destination Mandi",
    sensorSim: "IoT Sensor Simulation",
    temp: "Temperature",
    humidity: "Humidity",
    moisture: "Grain Moisture",
    aiPrediction: "AI Prediction & Spoilage Risk",
    freshness: "Freshness Score",
    spoilageRisk: "Spoilage Risk",
    shelfLife: "Remaining Shelf Life",
    financialLoss: "Est. Spoilage Loss",
    mandiAdvisor: "Profit-Aware Mandi Advisor",
    actionTips: "Prescriptive Spoilage Prevention Actions",
    coolingSys: "Cooling System",
    ventSys: "Ventilation Fans",
    waterMist: "Water Mist Spray",
    autoMode: "Fully Autonomous Mode",
    active: "ACTIVE",
    inactive: "INACTIVE",
    routeOpt: "Smart Route Optimization",
    transporterTrust: "Transporter Reliability Score",
    emergencySOS: "SOS & Emergency Dispatch",
    sellNow: "Sell Today",
    waitSell: "Wait 2 Days",
    recMandi: "System Recommendation",
    chatbotTab: "AgriBot AI"
  },
  kn: {
    title: "ಅಗ್ರಿಫ್ಲೋ 360",
    subtitle: "ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ಆಧಾರಿತ ಕೃಷಿ ಪೂರೈಕೆ ಸರಪಳಿ ಯಾಂತ್ರೀಕರಣ",
    farmerPortal: "ರೈತ ಪೋರ್ಟಲ್",
    driverPanel: "ಚಾಲಕ ಫಲಕ",
    controlRoom: "ಸ್ವಯಂಚಾಲಿತ ನಿಯಂತ್ರಣ",
    batching: "ಸಹಕಾರಿ ಸಾರಿಗೆ",
    traceability: "QR ಟ್ರೇಸಿಂಗ್",
    registerCrop: "ಬೆಳೆ ಬ್ಯಾಚ್ ನೋಂದಾಯಿಸಿ",
    cropType: "ಬೆಳೆ ಪ್ರಕಾರ",
    quantity: "ಪ್ರಮಾಣ (ಕೆಜಿ)",
    harvestDate: "ಕೊಯ್ಲು ದಿನಾಂಕ",
    storageLoc: "ಶೇಖರಣಾ ಸ್ಥಳ",
    destMandi: "ಗಮ್ಯಸ್ಥಾನ ಮಂಡಿ",
    sensorSim: "ಐಒಟಿ ಸಂವೇದಕ ಸಿಮ್ಯುಲೇಶನ್",
    temp: "ತಾಪಮಾನ",
    humidity: "ಆರ್ದ್ರತೆ",
    moisture: "ಧಾನ್ಯದ ತೇವಾಂಶ",
    aiPrediction: "AI ಮುನ್ಸೂಚನೆ ಮತ್ತು ಹಾಳಾಗುವ ಅಪಾಯ",
    freshness: "ತಾಜಾತನ ಸ್ಕೋರ್",
    spoilageRisk: "ಹಾಳಾಗುವ ಅಪಾಯ",
    shelfLife: "ಉಳಿದಿರುವ ಶೆಲ್ಫ್ ಅವಧಿ",
    financialLoss: "ಅಂದಾಜು ಹಾಳಾಗುವ ನಷ್ಟ",
    mandiAdvisor: "ಲಾಭ-ತಿಳುವಳಿಕೆ ಮಂಡಿ ಸಲಹೆಗಾರ",
    actionTips: "ಹಾಳಾಗುವುದನ್ನು ತಡೆಗಟ್ಟುವ ಕ್ರಮಗಳು",
    coolingSys: "ಕೂಲಿಂಗ್ ವ್ಯವಸ್ಥೆ",
    ventSys: "வெண்டிலேஷன் ಫ್ಯಾನ್‌ಗಳು", // corrected typo in Kannada translation
    waterMist: "ವಾಟರ್ ಮಿಸ್ಟ್ ಸ್ಪ್ರೇ",
    autoMode: "ಸ್ವಯಂಚಾಲಿತ ಮೋಡ್",
    active: "ಸಕ್ರಿಯ",
    inactive: "ನಿಷ್ಕ್ರಿಯ",
    routeOpt: "ಸ್ಮಾರ್ಟ್ ಮಾರ್ಗ ಆಪ್ಟಿಮೈಸೇಶನ್",
    transporterTrust: "ಸಾರಿಗೆ ವಿಶ್ವಾಸಾರ್ಹತೆ ಸ್ಕೋರ್",
    emergencySOS: "ತುರ್ತು ರವಾನೆ ಮತ್ತು SOS",
    sellNow: "ಇಂದೇ ಮಾರಿ",
    waitSell: "೨ ದಿನ ಕಾಯಿರಿ",
    recMandi: "ಸಿಸ್ಟಮ್ ಶಿಫಾರಸು",
    chatbotTab: "ಅಗ್ರಿಬಾಟ್ AI"
  },
  hi: {
    title: "एग्रीफ्लो 360",
    subtitle: "एआई-संचालित स्मार्ट कृषि आपूर्ति श्रृंखला स्वचालन",
    farmerPortal: "किसान पोर्टल",
    driverPanel: "चालक पैनल",
    controlRoom: "स्वचालित नियंत्रण कक्ष",
    batching: "सहकारी परिवहन",
    traceability: "क्यूआर ट्रैसेबिलिटी",
    registerCrop: "फसल बैच पंजीकृत करें",
    cropType: "फसल का प्रकार",
    quantity: "मात्रा (किग्रा)",
    harvestDate: "कटाई की तारीख",
    storageLoc: "भंडारण स्थान",
    destMandi: "गंतव्य मंडी",
    sensorSim: "आईओटी सेंसर सिमुलेशन",
    temp: "तापमान",
    humidity: "नमी (आर्द्रता)",
    moisture: "अनाज की नमी",
    aiPrediction: "एआई स्पॉइलेज और लाइफ प्रेडिक्शन",
    freshness: "ताजगी स्कोर",
    spoilageRisk: "खराब होने का जोखिम",
    shelfLife: "शेष शेल्फ जीवन",
    financialLoss: "अनुमानित नुकसान मूल्य",
    mandiAdvisor: "लाभ-सचेत मंडी सलाहकार",
    actionTips: "नुकसान रोकने के एआई सुझाव",
    coolingSys: "शीतलन प्रणाली",
    ventSys: "निकास पंखे (वेंटीलेशन)",
    waterMist: "जल धुंध स्प्रे (मिस्ट)",
    autoMode: "पूर्ण स्वचालित मोड",
    active: "सक्रिय",
    inactive: "निष्क्रिय",
    routeOpt: "स्मार्ट मार्ग अनुकूलन",
    transporterTrust: "परिवहनकर्ता विश्वसनीयता स्कोर",
    emergencySOS: "आपातकालीन प्रेषण और एसओएस",
    sellNow: "आज ही बेचें",
    waitSell: "2 दिन प्रतीक्षा करें",
    recMandi: "सिस्टम की सिफारिश",
    chatbotTab: "एग्रीबॉट एआई"
  },
  ta: {
    title: "அக்ரிஃப்ளோ 360",
    subtitle: "AI-ஆல் இயங்கும் விநியோக சங்கிலி ஆட்டோமேஷன்",
    farmerPortal: "விவசாயி போர்ட்டல்",
    driverPanel: "ஓட்டுநர் குழு",
    controlRoom: "தானியங்கி கட்டுப்பாட்டு அறை",
    batching: "கூட்டு போக்குவரத்து",
    traceability: "QR கண்டறிதல்",
    registerCrop: "பயிர் தொகுதியை பதிவு செய்க",
    cropType: "பயிர் வகை",
    quantity: "அளவு (கிலோ)",
    harvestDate: "அறுவடை தேதி",
    storageLoc: "சேமிப்பு இடம்",
    destMandi: "மண்டி இலக்கு",
    sensorSim: "IoT சென்சார் உருவகப்படுத்துதல்",
    temp: "வெப்பநிலை",
    humidity: "ஈரப்பதம்",
    moisture: "தானிய ஈரப்பதம்",
    aiPrediction: "AI சேத கணிப்பு & ஆயுட்காலம்",
    freshness: "புத்துணர்ச்சி மதிப்பீடு",
    spoilageRisk: "கெட்டுப்போகும் ஆபத்து",
    shelfLife: "மீதமுள்ள அடுக்கு வாழ்க்கை",
    financialLoss: "மதிப்பிடப்பட்ட இழப்பு",
    mandiAdvisor: "மண்டி லாப அறிவுரையாளர்",
    actionTips: "சேதம் தடுக்கும் AI நடவடிக்கைகள்",
    coolingSys: "குளிரூட்டும் முறை",
    ventSys: "காற்றோட்ட மின்விசிறிகள்",
    waterMist: "நீர் தெளிப்பான் (மிஸ்ட்)",
    autoMode: "முழு தானியங்கி முறை",
    active: "செயலில் உள்ளது",
    inactive: "செயலிழந்துள்ளது",
    routeOpt: "பயண வழி மேம்படுத்தல்",
    transporterTrust: "போக்குவரத்து நம்பகத்தன்மை",
    emergencySOS: "அவசர அனுப்புதல் & SOS",
    sellNow: "இன்றே விற்கவும்",
    waitSell: "2 நாட்கள் காத்திருக்க",
    recMandi: "பரிந்துரைக்கப்பட்ட முடிவு",
    chatbotTab: "அக்ரிபாட் AI"
  }
};

// Initial Crop Batch Mock Data
const initialBatches = [
  {
    id: "BATCH-8902",
    farmerName: "Basavaraj Patil",
    cropType: "Tomato",
    quantity: 800,
    harvestDate: "2026-06-14",
    storageLoc: "Kolar Warehouse Sec A",
    destMandi: "Bengaluru Mandi",
    temp: 14,
    humidity: 88,
    moisture: 12,
    ageDays: 2,
    hoursInTransit: 0,
    coolingActive: false,
    ventilationActive: false,
    mistActive: false,
    autoMode: true,
    routeChosen: "Route A (Direct)",
    routeProgress: 0,
    shipmentStatus: "In Storage",
    transporterScore: 92,
    delayReported: false,
    alternativeRouteAccepted: false,
    sosEscalated: false,
    telemetryLogs: [
      "Batch BATCH-8902 registered successfully.",
      "IoT sensors connected to Firebase Database.",
      "Autonomous environmental control initialized."
    ]
  },
  {
    id: "BATCH-4512",
    farmerName: "Shantha Kumar",
    cropType: "Onion",
    quantity: 2500,
    harvestDate: "2026-06-10",
    storageLoc: "Chitradurga Dry Yard",
    destMandi: "Mysuru Mandi",
    temp: 24,
    humidity: 78, // High humidity triggers ventilation
    moisture: 15,
    ageDays: 6,
    hoursInTransit: 4,
    coolingActive: false,
    ventilationActive: true,
    mistActive: false,
    autoMode: true,
    routeChosen: "Route A (Direct)",
    routeProgress: 45,
    shipmentStatus: "In Transit",
    transporterScore: 88,
    delayReported: false,
    alternativeRouteAccepted: false,
    sosEscalated: false,
    telemetryLogs: [
      "Batch BATCH-4512 registered.",
      "High storage humidity detected (78% > 70%).",
      "Auto-triggered exhaust ventilation fans. Status: ON"
    ]
  },
  {
    id: "BATCH-3310",
    farmerName: "Kavitha Reddy",
    cropType: "Coriander",
    quantity: 200,
    harvestDate: "2026-06-15",
    storageLoc: "Gundlupet Cold Farm",
    destMandi: "Bengaluru Mandi",
    temp: 18,
    humidity: 55, // Low moisture/humidity triggers water mist
    moisture: 9,
    ageDays: 1,
    hoursInTransit: 0,
    coolingActive: false,
    ventilationActive: false,
    mistActive: true,
    autoMode: true,
    routeChosen: "Route B (Alternative)",
    routeProgress: 0,
    shipmentStatus: "In Storage",
    transporterScore: 95,
    delayReported: false,
    alternativeRouteAccepted: true,
    sosEscalated: false,
    telemetryLogs: [
      "Coriander registered. High perishability profile active.",
      "Drying warning! Low moisture levels detected (9%).",
      "Auto-mist activated to preserve green leafy freshness."
    ]
  }
];

const cityCoordinates = {
  kolar: { lat: 13.1368, lng: 78.1292 },
  bengaluru: { lat: 12.9716, lng: 77.5946 },
  bangalore: { lat: 12.9716, lng: 77.5946 },
  mysuru: { lat: 12.2958, lng: 76.6394 },
  mysore: { lat: 12.2958, lng: 76.6394 },
  hubballi: { lat: 15.3647, lng: 75.1240 },
  hubli: { lat: 15.3647, lng: 75.1240 },
  chennai: { lat: 13.0827, lng: 80.2707 },
  mumbai: { lat: 19.0760, lng: 72.8777 },
  delhi: { lat: 28.7041, lng: 77.1025 },
  kolarfarm: { lat: 13.1368, lng: 78.1292 },
  kolargreenhouses: { lat: 13.1368, lng: 78.1292 }
};

const cropIdealThresholds = {
  Apple: {
    minTemp: 0, maxTemp: 8, minHum: 85, maxHum: 96, pricePerKg: 130, transitCostPerKm: 22,
    defaultTemp: 4, defaultHum: 92, defaultMoisture: 10,
    fresh: { temp: [0, 8], humidity: [85, 96], moisture: [8, 14] },
    stable: { temp: [9, 15], humidity: [75, 84], moisture: [15, 18] },
    warning: { temp: [16, 22], humidity: [60, 74], moisture: [19, 22] },
    critical: { temp: 22, humidity: 60, moisture: 22 }
  },
  Potato: {
    minTemp: 4, maxTemp: 14, minHum: 80, maxHum: 95, pricePerKg: 20, transitCostPerKm: 14,
    defaultTemp: 8, defaultHum: 90, defaultMoisture: 12,
    fresh: { temp: [4, 14], humidity: [80, 95], moisture: [10, 16] },
    stable: { temp: [15, 20], humidity: [70, 79], moisture: [17, 20] },
    warning: { temp: [21, 28], humidity: [55, 69], moisture: [21, 24] },
    critical: { temp: 28, humidity: 55, moisture: 24 }
  },
  Tomato: {
    minTemp: 8, maxTemp: 20, minHum: 78, maxHum: 92, pricePerKg: 32, transitCostPerKm: 18,
    defaultTemp: 14, defaultHum: 85, defaultMoisture: 11,
    fresh: { temp: [8, 20], humidity: [78, 92], moisture: [8, 14] },
    stable: { temp: [21, 26], humidity: [65, 77], moisture: [15, 18] },
    warning: { temp: [27, 34], humidity: [50, 64], moisture: [19, 22] },
    critical: { temp: 34, humidity: 50, moisture: 22 }
  },
  Onion: {
    minTemp: 0, maxTemp: 10, minHum: 55, maxHum: 78, pricePerKg: 24, transitCostPerKm: 15,
    defaultTemp: 5, defaultHum: 70, defaultMoisture: 11,
    fresh: { temp: [0, 10], humidity: [55, 78], moisture: [8, 14] },
    stable: { temp: [11, 18], humidity: [79, 85], moisture: [15, 17] },
    warning: { temp: [19, 28], humidity: [86, 90], moisture: [18, 20] },
    critical: { temp: 28, humidity: 90, moisture: 20 }
  },
  Coriander: {
    minTemp: 0, maxTemp: 10, minHum: 85, maxHum: 96, pricePerKg: 18, transitCostPerKm: 20,
    defaultTemp: 4, defaultHum: 90, defaultMoisture: 12,
    fresh: { temp: [0, 10], humidity: [85, 96], moisture: [10, 16] },
    stable: { temp: [11, 16], humidity: [70, 84], moisture: [17, 19] },
    warning: { temp: [17, 24], humidity: [55, 69], moisture: [20, 22] },
    critical: { temp: 24, humidity: 55, moisture: 22 }
  }
};

export default function App() {
  const [lang, setLang] = useState('en');
  const [batches, setBatches] = useState(initialBatches);
  const [selectedBatchId, setSelectedBatchId] = useState(initialBatches[0].id);
  const [activeTab, setActiveTab] = useState('farmer'); // farmer, driver, automation, batching, buyer
  
  // Registration Form States
  const [newCrop, setNewCrop] = useState('Tomato');
  const [newFarmer, setNewFarmer] = useState('Ramesh Patil');
  const [newQuantity, setNewQuantity] = useState('2500');
  const [newLoc, setNewLoc] = useState('Kolar Farm Greenhouses');
  const [newMandi, setNewMandi] = useState('Bengaluru Mandi');
  const [newHarvestDate, setNewHarvestDate] = useState(new Date().toISOString().split('T')[0]);

  // QR scanner simulation states
  const [isScanning, setIsScanning] = useState(false);
  const [scannedBatch, setScannedBatch] = useState(null);

  // Chatbot & Knowledge Base States
  const [chatbotMessages, setChatbotMessages] = useState([
    {
      sender: 'bot',
      text: "👋 Welcome to AgriBot AI! I am your smart agricultural storage and logistics assistant. You can ask me anything about crop temperature rules, humidity requirements, spoilage warning limits, or general best practices.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [kbItems, setKbItems] = useState([
    {
      id: 'kb-1',
      question: 'Optimal Storage for Apple 🍎',
      answer: 'Apple requires temperature between 0°C and 4°C, humidity between 90% and 95%, and grain moisture of 8% to 12%. Temperatures above 10°C will trigger spoilage warnings.',
      category: 'Apple'
    },
    {
      id: 'kb-2',
      question: 'Optimal Storage for Potato 🥔',
      answer: 'Potatoes should be stored at 4°C to 10°C with 85% to 95% humidity and 10% to 14% moisture. Temperatures above 18°C accelerate mold and rot.',
      category: 'Potato'
    },
    {
      id: 'kb-3',
      question: 'Tomato Temperature Limits 🍅',
      answer: 'Tomatoes prefer 10°C to 15°C and 85% to 90% humidity. Spoilage risk rises quickly above 25°C, with a major quality drop and decay if temp exceeds 30°C.',
      category: 'Tomato'
    },
    {
      id: 'kb-4',
      question: 'Onion Storage Guidelines 🧅',
      answer: 'Onions thrive in dry cold storage at 0°C to 5°C with 65% to 75% humidity. High humidity (>85%) causes rot and sprouting.',
      category: 'Onion'
    },
    {
      id: 'kb-5',
      question: 'Coriander Preservation Rules 🌿',
      answer: 'Coriander requires cold mist storage at 0°C to 5°C and high humidity (90–95%). Low humidity (<75%) causes rapid dehydration and wilting.',
      category: 'Coriander'
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showAddCustomForm, setShowAddCustomForm] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [customKbQ, setCustomKbQ] = useState('');
  const [customKbA, setCustomKbA] = useState('');
  const [notification, setNotification] = useState(null);

  const [cooperativeGroups, setCooperativeGroups] = useState([
    {
      id: 1,
      destination: "Bengaluru Mandi",
      cropType: "Tomato",
      farmersCount: 3,
      radius: 15,
      load: 3.2,
      savings: 8200,
      status: "Pending",
      efficiency: 34,
      co2Saved: 168
    },
    {
      id: 2,
      destination: "Mysuru Mandi",
      cropType: "Onion",
      farmersCount: 4,
      radius: 12,
      load: 4.8,
      savings: 12400,
      status: "Pending",
      efficiency: 28,
      co2Saved: 210
    },
    {
      id: 3,
      destination: "Tumakuru Mandi",
      cropType: "Potato",
      farmersCount: 2,
      radius: 18,
      load: 1.8,
      savings: 4100,
      status: "Pending",
      efficiency: 15,
      co2Saved: 75
    }
  ]);

  const activePolylinesRef = useRef([]);
  const activeMarkersRef = useRef([]);
  const latestRequestRef = useRef(0);

  const showToast = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Google Maps States
  const [googleMapsLoaded, setGoogleMapsLoaded] = useState(false);
  const [googleMapsError, setGoogleMapsError] = useState(false);
  const [mapOrigin, setMapOrigin] = useState('Kolar, Karnataka, India');
  const [mapDestination, setMapDestination] = useState('Bengaluru, Karnataka, India');
  const [transitPoints, setTransitPoints] = useState(() => {
    const pts = [];
    const kolarLat = 13.1368, kolarLng = 78.1292;
    const blrLat = 12.9716, blrLng = 77.5946;
    for (let i = 0; i <= 20; i++) {
      const ratio = i / 20;
      const curve = Math.sin(ratio * Math.PI) * 0.04;
      pts.push({
        lat: kolarLat + (blrLat - kolarLat) * ratio + curve,
        lng: kolarLng + (blrLng - kolarLng) * ratio
      });
    }
    return pts;
  });
  const [currentTransitIndex, setCurrentTransitIndex] = useState(-1);
  const [activeTransitRoute, setActiveTransitRoute] = useState('Route A');
  const mapRef = useRef(null);
  const mapObjRef = useRef(null);
  const routePolylineARef = useRef(null);
  const routePolylineBRef = useRef(null);
  const truckMarkerRef = useRef(null);
  const originMarkerRef = useRef(null);
  const destMarkerRef = useRef(null);

  // Interactive Live Telemetry Log Updater Ref
  const logContainerRef = useRef(null);

  // Selected Batch
  const currentBatch = batches.find(b => b.id === selectedBatchId) || batches[0];

  // Helper to scroll logs to bottom
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [currentBatch.telemetryLogs]);

  // 1. Load Google Maps API Script
  useEffect(() => {
    const key = import.meta.env.VITE_GOOGLE_MAPS_KEY;
    if (window.google && window.google.maps) {
      setGoogleMapsLoaded(true);
      return;
    }
    const scriptId = 'google-maps-script';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = `https://maps.googleapis.com/maps/api/js?key=${key}&libraries=places,geometry`;
      script.async = true;
      script.defer = true;
      script.onload = () => {
        setGoogleMapsLoaded(true);
      };
      script.onerror = () => {
        console.error("Failed to load Google Maps API script.");
        setGoogleMapsError(true);
      };
      document.head.appendChild(script);
    }
  }, []);

  const clearAllMapObjects = () => {
    if (activePolylinesRef.current) {
      activePolylinesRef.current.forEach(p => {
        if (p) p.setMap(null);
      });
      activePolylinesRef.current = [];
    }
    if (activeMarkersRef.current) {
      activeMarkersRef.current.forEach(m => {
        if (m) m.setMap(null);
      });
      activeMarkersRef.current = [];
    }
    if (routePolylineARef.current) {
      routePolylineARef.current.setMap(null);
      routePolylineARef.current = null;
    }
    if (routePolylineBRef.current) {
      routePolylineBRef.current.setMap(null);
      routePolylineBRef.current = null;
    }
    if (originMarkerRef.current) {
      originMarkerRef.current.setMap(null);
      originMarkerRef.current = null;
    }
    if (destMarkerRef.current) {
      destMarkerRef.current.setMap(null);
      destMarkerRef.current = null;
    }
    if (truckMarkerRef.current) {
      truckMarkerRef.current.setMap(null);
      truckMarkerRef.current = null;
    }
  };

  // 2. Calculate Routing & Initialize Map Obj
  const calculateGoogleMapRoute = async () => {
    if (!googleMapsLoaded || !window.google || !mapRef.current) return;

    if (!mapObjRef.current) {
      const mapInstance = new window.google.maps.Map(mapRef.current, {
        center: { lat: 13.1368, lng: 78.1292 }, // Kolar Lat/Lng
        zoom: 9,
        mapId: 'DEMO_MAP_ID',
        disableDefaultUI: false,
        zoomControl: true,
        styles: [
          { elementType: 'geometry', stylers: [{ color: '#0f172a' }] },
          { elementType: 'labels.text.stroke', stylers: [{ color: '#0f172a' }] },
          { elementType: 'labels.text.fill', stylers: [{ color: '#94a3b8' }] },
          { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#1e293b' }] },
          { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#334155' }] },
          { featureType: 'road', elementType: 'labels.text.fill', stylers: [{ color: '#cbd5e1' }] },
          { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#020617' }] }
        ]
      });
      mapObjRef.current = mapInstance;
    }

    const mapObj = mapObjRef.current;

    // Helper to resolve address queries to Lat/Lng
    const getCoordsAsync = async (address) => {
      const clean = address.toLowerCase().replace(/,/g, '').trim();
      for (const [city, coords] of Object.entries(cityCoordinates)) {
        if (clean.includes(city)) return coords;
      }
      try {
        const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(address)}`;
        const res = await fetch(url, { headers: { 'User-Agent': 'AgriFlow360/2.0' } });
        const data = await res.json();
        if (data && data.length > 0) {
          return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
        }
      } catch (e) {
        console.error("OSM Geocoding failed:", e);
      }
      if (clean.includes('dest') || clean.includes('mandi') || clean.includes('bengaluru') || clean.includes('bangalore')) {
        return { lat: 12.9716, lng: 77.5946 };
      }
      if (clean.includes('chennai')) {
        return { lat: 13.0827, lng: 80.2707 };
      }
      if (clean.includes('mysore') || clean.includes('mysuru')) {
        return { lat: 12.2958, lng: 76.6394 };
      }
      return { lat: 13.1368, lng: 78.1292 }; // default Kolar
    };

    latestRequestRef.current += 1;
    const currentRequestId = latestRequestRef.current;

    // 1. Try Google Maps DirectionsService for real driving routes
    const directionsService = new window.google.maps.DirectionsService();
    try {
      directionsService.route(
        {
          origin: mapOrigin,
          destination: mapDestination,
          travelMode: window.google.maps.TravelMode.DRIVING,
          provideRouteAlternatives: true
        },
        async (response, status) => {
          if (currentRequestId !== latestRequestRef.current) return;

          if (status === window.google.maps.DirectionsStatus.OK && response.routes && response.routes.length > 0) {
            // Clear previous map objects
            clearAllMapObjects();

            const routeA = response.routes[0];
            const coordsA = routeA.overview_path.map(pt => ({
              lat: pt.lat(),
              lng: pt.lng()
            }));

            const polylineA = new window.google.maps.Polyline({
              path: coordsA,
              geodesic: true,
              strokeColor: '#3b82f6', // Bright Blue (Route A)
              strokeOpacity: 0.8,
              strokeWeight: 6,
              map: mapObj
            });
            routePolylineARef.current = polylineA;
            activePolylinesRef.current.push(polylineA);

            let coordsB = [];
            if (response.routes.length > 1) {
              const routeB = response.routes[1];
              coordsB = routeB.overview_path.map(pt => ({
                lat: pt.lat(),
                lng: pt.lng()
              }));
            } else {
              // Fallback: draw a professional parallel route (offset by ~500m) without wiggles
              coordsB = coordsA.map((pt) => ({
                lat: pt.lat + 0.005,
                lng: pt.lng - 0.005
              }));
            }

            const polylineB = new window.google.maps.Polyline({
              path: coordsB,
              geodesic: true,
              strokeColor: '#10b981', // Emerald Green (Route B)
              strokeOpacity: 0.7,
              strokeWeight: 5,
              map: mapObj
            });
            routePolylineBRef.current = polylineB;
            activePolylinesRef.current.push(polylineB);

            // Sync transit points state
            const activePath = activeTransitRoute === 'Route A' ? coordsA : coordsB;
            setTransitPoints(activePath);

            const originGoogleLatLng = response.routes[0].legs[0].start_location;
            const destGoogleLatLng = response.routes[0].legs[0].end_location;

            const mOrigin = new window.google.maps.Marker({
              position: originGoogleLatLng,
              map: mapObj,
              title: `Origin: ${mapOrigin}`
            });
            originMarkerRef.current = mOrigin;
            activeMarkersRef.current.push(mOrigin);

            const mDest = new window.google.maps.Marker({
              position: destGoogleLatLng,
              map: mapObj,
              title: `Destination Mandi: ${mapDestination}`
            });
            destMarkerRef.current = mDest;
            activeMarkersRef.current.push(mDest);

            const mTruck = new window.google.maps.Marker({
              position: originGoogleLatLng,
              map: mapObj,
              title: "Smart Logistics Carrier",
              icon: {
                url: 'https://maps.google.com/mapfiles/kml/shapes/truck.png',
                scaledSize: new window.google.maps.Size(30, 30),
                anchor: new window.google.maps.Point(15, 15)
              }
            });
            truckMarkerRef.current = mTruck;
            activeMarkersRef.current.push(mTruck);

            const bounds = new window.google.maps.LatLngBounds();
            bounds.extend(originGoogleLatLng);
            bounds.extend(destGoogleLatLng);
            mapObj.fitBounds(bounds);
          } else {
            console.warn("Google Maps DirectionsService failed or not authorized, falling back to OSRM. Status:", status);
            await calculateOSRMRoute(mapObj, getCoordsAsync, currentRequestId);
          }
        }
      );
    } catch (err) {
      console.error("Google Maps DirectionsService exception, falling back to OSRM:", err);
      await calculateOSRMRoute(mapObj, getCoordsAsync, currentRequestId);
    }
  };

  // Fallback routing method using free OSRM Routing Engine
  const calculateOSRMRoute = async (mapObj, getCoordsAsync, requestId) => {
    if (requestId !== latestRequestRef.current) return;
    clearAllMapObjects();

    try {
      const originLatLng = await getCoordsAsync(mapOrigin);
      const destLatLng = await getCoordsAsync(mapDestination);

      if (requestId !== latestRequestRef.current) return;

      const originGoogleLatLng = new window.google.maps.LatLng(originLatLng.lat, originLatLng.lng);
      const destGoogleLatLng = new window.google.maps.LatLng(destLatLng.lat, destLatLng.lng);

      // Set Markers
      const mOrigin = new window.google.maps.Marker({
        position: originGoogleLatLng,
        map: mapObj,
        title: `Origin: ${mapOrigin}`
      });
      originMarkerRef.current = mOrigin;
      activeMarkersRef.current.push(mOrigin);

      const mDest = new window.google.maps.Marker({
        position: destGoogleLatLng,
        map: mapObj,
        title: `Destination Mandi: ${mapDestination}`
      });
      destMarkerRef.current = mDest;
      activeMarkersRef.current.push(mDest);

      // Call OSRM Route API for driving direction points
      const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${originLatLng.lng},${originLatLng.lat};${destLatLng.lng},${destLatLng.lat}?overview=full&geometries=geojson&alternatives=true`;
      const res = await fetch(osrmUrl);
      const data = await res.json();

      if (requestId !== latestRequestRef.current) return;

      if (data && data.routes && data.routes.length > 0) {
        // Route A (Primary OSRM Route)
        const routeA = data.routes[0];
        const coordsA = routeA.geometry.coordinates.map(coord => ({
          lat: coord[1],
          lng: coord[0]
        }));

        const polylineA = new window.google.maps.Polyline({
          path: coordsA,
          geodesic: true,
          strokeColor: '#3b82f6', // Bright Blue
          strokeOpacity: 0.8,
          strokeWeight: 6,
          map: mapObj
        });
        routePolylineARef.current = polylineA;
        activePolylinesRef.current.push(polylineA);

        // Route B (Alternative OSRM Route or slightly offset fallback)
        let coordsB = [];
        if (data.routes.length > 1) {
          const routeB = data.routes[1];
          coordsB = routeB.geometry.coordinates.map(coord => ({
            lat: coord[1],
            lng: coord[0]
          }));
        } else {
          // Fallback: offset Route A coords slightly in a professional parallel manner (NO wiggles!)
          coordsB = coordsA.map((pt) => ({
            lat: pt.lat + 0.005,
            lng: pt.lng - 0.005
          }));
        }

        const polylineB = new window.google.maps.Polyline({
          path: coordsB,
          geodesic: true,
          strokeColor: '#10b981', // Emerald Green (Alternative Route)
          strokeOpacity: 0.7,
          strokeWeight: 5,
          map: mapObj
        });
        routePolylineBRef.current = polylineB;
        activePolylinesRef.current.push(polylineB);

        // Sync transit points state
        const activePath = activeTransitRoute === 'Route A' ? coordsA : coordsB;
        setTransitPoints(activePath);

        // Add truck pointer marker
        const mTruck = new window.google.maps.Marker({
          position: originGoogleLatLng,
          map: mapObj,
          title: "Smart Logistics Carrier",
          icon: {
            url: 'https://maps.google.com/mapfiles/kml/shapes/truck.png',
            scaledSize: new window.google.maps.Size(30, 30),
            anchor: new window.google.maps.Point(15, 15)
          }
        });
        truckMarkerRef.current = mTruck;
        activeMarkersRef.current.push(mTruck);

        const bounds = new window.google.maps.LatLngBounds();
        bounds.extend(originGoogleLatLng);
        bounds.extend(destGoogleLatLng);
        mapObj.fitBounds(bounds);
      }
    } catch (error) {
      console.error("OSRM Routing failed:", error);
    }
  };

  // Trigger route rendering and handle map resize/fitBounds
  useEffect(() => {
    if (activeTab === 'driver' && googleMapsLoaded) {
      if (!mapObjRef.current) {
        calculateGoogleMapRoute();
      } else {
        // Trigger a relayout of the map in case container visibility changed
        window.google.maps.event.trigger(mapObjRef.current, 'resize');
        if (originMarkerRef.current && destMarkerRef.current) {
          const bounds = new window.google.maps.LatLngBounds();
          bounds.extend(originMarkerRef.current.getPosition());
          bounds.extend(destMarkerRef.current.getPosition());
          mapObjRef.current.fitBounds(bounds);
        }
      }
    }
  }, [activeTab, googleMapsLoaded]);

  // Recalculate route when origin or destination changes (debounced to avoid typing race conditions)
  useEffect(() => {
    if (!googleMapsLoaded || !mapObjRef.current) return;
    const timer = setTimeout(() => {
      calculateGoogleMapRoute();
    }, 600);
    return () => clearTimeout(timer);
  }, [mapOrigin, mapDestination, googleMapsLoaded]);

  // Adjust active route path when accepted/updated
  useEffect(() => {
    if (routePolylineARef.current && routePolylineBRef.current) {
      const path = activeTransitRoute === 'Route A' 
        ? routePolylineARef.current.getPath().getArray().map(p => ({ lat: p.lat(), lng: p.lng() }))
        : routePolylineBRef.current.getPath().getArray().map(p => ({ lat: p.lat(), lng: p.lng() }));
      
      setTransitPoints(path);
      if (currentTransitIndex >= 0 && truckMarkerRef.current && path[currentTransitIndex]) {
        truckMarkerRef.current.setPosition(path[currentTransitIndex]);
      }
    }
  }, [activeTransitRoute]);

  // Animate the truck moving along the geocoded coordinates
  useEffect(() => {
    if (currentTransitIndex >= 0 && currentTransitIndex < transitPoints.length) {
      const stepInterval = setTimeout(() => {
        const nextIdx = currentTransitIndex + 1;
        setCurrentTransitIndex(nextIdx);

        if (truckMarkerRef.current && transitPoints[nextIdx]) {
          truckMarkerRef.current.setPosition(transitPoints[nextIdx]);
          if (mapObjRef.current) {
            mapObjRef.current.panTo(transitPoints[nextIdx]);
          }
        }

        // Update overall batch shipment progress
        setBatches(prev => prev.map(b => {
          if (b.id === selectedBatchId) {
            const progress = Math.round((nextIdx / transitPoints.length) * 100);
            const status = progress >= 100 ? 'Delivered' : 'In Transit';
            const logs = [...b.telemetryLogs];
            if (progress >= 100 && b.shipmentStatus !== 'Delivered') {
              logs.push('🏁 [GPS System] Shipment arrived at destination Mandi warehouse.');
            }
            return {
              ...b,
              routeProgress: progress,
              shipmentStatus: status,
              telemetryLogs: logs
            };
          }
          return b;
        }));

      }, 400); // 400ms per step
      return () => clearTimeout(stepInterval);
    }
  }, [currentTransitIndex, transitPoints]);

  const generateRandomGroup = (id, currentStatus = "Pending") => {
    const destinations = ["Bengaluru Mandi", "Mysuru Mandi", "Kolar Mandi", "Mandya Mandi", "Tumakuru Mandi"];
    const crops = ["Tomato", "Onion", "Potato", "Coriander", "Apple"];
    return {
      id,
      destination: destinations[Math.floor(Math.random() * destinations.length)],
      cropType: crops[Math.floor(Math.random() * crops.length)],
      farmersCount: Math.floor(Math.random() * 4) + 2, // 2-5
      radius: Math.floor(Math.random() * 16) + 5, // 5-20
      load: parseFloat((Math.random() * 6.5 + 1.5).toFixed(1)), // 1.5-8
      savings: Math.floor(Math.random() * 136 + 15) * 100, // 1500-15000 (step 100)
      status: currentStatus,
      efficiency: Math.floor(Math.random() * 31) + 10, // 10-40%
      co2Saved: Math.floor(Math.random() * 251) + 50 // 50-300 kg
    };
  };

  const handleGroupStatusChange = (id, newStatus) => {
    setCooperativeGroups(prev => 
      prev.map(g => g.id === id ? { ...g, status: newStatus } : g)
    );
    showToast(`Recommendation ${newStatus.toLowerCase()} successfully.`, newStatus === 'Accepted' ? 'success' : 'error');
  };

  // Cooperative transport dynamic simulation loop
  useEffect(() => {
    if (activeTab !== 'batching') return;
    const interval = setInterval(() => {
      setCooperativeGroups(prevGroups => 
        prevGroups.map(group => {
          // If Pending, give a 35% chance to update to a new recommendation to make it dynamic
          if (group.status === "Pending") {
            if (Math.random() < 0.35) {
              return generateRandomGroup(group.id, "Pending");
            }
          } else {
            // If it is Accepted or Declined, give a 15% chance to reset back to Pending with new data
            if (Math.random() < 0.15) {
              return generateRandomGroup(group.id, "Pending");
            }
          }
          return group;
        })
      );
    }, 6000);

    return () => clearInterval(interval);
  }, [activeTab]);

  // AI Inference & Spoilage Prediction Core Engine (Simulated Logic)
  const runAIPrediction = (batch) => {
    const rules = cropIdealThresholds[batch.cropType] || cropIdealThresholds.Tomato;
    
    // Helper to evaluate value's state (0: fresh, 1: stable, 2: warning, 3: critical)
    const getValState = (val, metric, paramRange) => {
      const freshRange = paramRange.fresh[metric];
      const stableRange = paramRange.stable[metric];
      const warningRange = paramRange.warning[metric];
      
      if (val >= freshRange[0] && val <= freshRange[1]) return 0;
      if (val >= stableRange[0] && val <= stableRange[1]) return 1;
      if (val >= warningRange[0] && val <= warningRange[1]) return 2;
      return 3; // Critical
    };

    // Calculate states
    const tState = getValState(batch.temp, 'temp', rules);
    const hState = getValState(batch.humidity, 'humidity', rules);
    const mState = getValState(batch.moisture, 'moisture', rules);

    // Calculate penalties based on states
    let penalty = 0;
    
    // Temp penalty
    if (tState === 1) penalty += 8;
    else if (tState === 2) penalty += 20;
    else if (tState === 3) penalty += 40;

    // Humidity penalty
    if (hState === 1) penalty += 8;
    else if (hState === 2) penalty += 20;
    else if (hState === 3) penalty += 40;

    // Moisture penalty
    if (mState === 1) penalty += 6;
    else if (mState === 2) penalty += 16;
    else if (mState === 3) penalty += 35;

    // Base freshness score
    let freshness = 100 - penalty;

    // Actuators offsets (reduces penalty / improves freshness when active)
    const maxState = Math.max(tState, hState, mState);
    if (batch.coolingActive && maxState > 0) freshness += 15;
    if (batch.ventilationActive && maxState > 0) freshness += 10;
    if (batch.mistActive && maxState > 0) freshness += 10;

    // Keep range bound
    freshness = Math.max(5, Math.min(100, freshness));
    
    // Add transit duration aging modifiers
    let spoilageRisk = 100 - freshness;
    spoilageRisk = Math.round(spoilageRisk + (batch.ageDays * 1.2) + (batch.hoursInTransit * (batch.delayReported ? 2.5 : 0.8)));
    spoilageRisk = Math.max(0, Math.min(100, spoilageRisk));
    freshness = 100 - spoilageRisk;

    // Base shelf life estimate
    let baseShelfLife = batch.cropType === 'Apple' ? 360 : (batch.cropType === 'Potato' ? 240 : (batch.cropType === 'Onion' ? 180 : (batch.cropType === 'Tomato' ? 96 : 48)));
    let remainingShelfLife = Math.max(0, Math.round(baseShelfLife * (freshness / 100)));

    // Est financial loss (Rupees)
    const totalVal = batch.quantity * rules.pricePerKg;
    let financialLoss = Math.round(totalVal * (spoilageRisk / 100));

    // Prescriptive Actionable Recommendation Logic
    let tips = [];
    if (spoilageRisk > 60) {
      tips.push(`🚨 CRITICAL: Spoilage risk is extremely high (${spoilageRisk}%). Arrange immediate dispatch to market within 6 hours.`);
    }

    if (tState >= 2) {
      tips.push(`🌡️ High Temperature (${batch.temp}°C > ${rules.minTemp}-${rules.maxTemp}°C). ${batch.autoMode ? 'Activating automated cold chain cooling.' : 'Manually switch ON the cooling system.'}`);
    }
    if (hState >= 2) {
      if (batch.humidity > rules.maxHum) {
        tips.push(`💨 High humidity detected (${batch.humidity}% > ${rules.maxHum}%). ${batch.autoMode ? 'Exhaust ventilation fans triggered automatically.' : 'Activate exhaust ventilation.'}`);
      } else if (batch.humidity < rules.minHum) {
        tips.push(`💧 Low humidity detected (${batch.humidity}% < ${rules.minHum}%). ${batch.autoMode ? 'Water mist sprays triggered automatically.' : 'Activate water mist sprayer.'}`);
      } else {
        tips.push(`💨 Non-optimal humidity detected (${batch.humidity}%). ${batch.autoMode ? 'Exhaust ventilation fans triggered automatically.' : 'Activate exhaust ventilation.'}`);
      }
    }
    if (mState >= 2) {
      tips.push(`💧 Grain Moisture is high (${batch.moisture}%). Risk of spoilage. Switched cooling system to dry-circulation mode.`);
    }

    if (tips.length === 0) {
      tips.push("✅ Storage environmental metrics are in optimal zones. No corrective action required.");
    }

    return { freshness, spoilageRisk, remainingShelfLife, financialLoss, tips, maxState };
  };

  const { freshness, spoilageRisk, remainingShelfLife, financialLoss, tips } = runAIPrediction(currentBatch);

  // Auto Automation Rules Evaluator
  useEffect(() => {
    const interval = setInterval(() => {
      // Scan all batches and check if we need to auto-trigger relays
      setBatches(prevBatches => 
        prevBatches.map(b => {
          if (!b.autoMode) return b; // Only auto-mode triggers relays

          const thresholds = cropIdealThresholds[b.cropType] || cropIdealThresholds.Tomato;
          let cooling = b.coolingActive;
          let vent = b.ventilationActive;
          let mist = b.mistActive;
          let logs = [...b.telemetryLogs];
          let updated = false;

          // 1. Cooling Auto Control
          if (b.temp > thresholds.maxTemp && !b.coolingActive) {
            cooling = true;
            logs.push(`[Auto-Trigger] Temp ${b.temp}°C > ${thresholds.maxTemp}°C. Relay triggered cooling system ON.`);
            updated = true;
          } else if (b.temp <= thresholds.maxTemp && b.coolingActive) {
            cooling = false;
            logs.push(`[Auto-Trigger] Temp stabilized to ${b.temp}°C. Cooling switched OFF.`);
            updated = true;
          }

          // 2. Ventilation Auto Control (Humidity Excess Defense)
          if (b.humidity > thresholds.maxHum && !b.ventilationActive) {
            vent = true;
            logs.push(`[Auto-Trigger] Humidity ${b.humidity}% > ${thresholds.maxHum}%. Exhaust ventilation fans turned ON.`);
            updated = true;
          } else if (b.humidity <= thresholds.maxHum && b.ventilationActive) {
            vent = false;
            logs.push(`[Auto-Trigger] Humidity normalized to ${b.humidity}%. Ventilation turned OFF.`);
            updated = true;
          }

          // 3. Mist Sprayer Control (Dehydration Defense)
          if (b.humidity < thresholds.minHum && !b.mistActive) {
            mist = true;
            logs.push(`[Auto-Trigger] Humidity dropped to ${b.humidity}%. Water mist sprays activated.`);
            updated = true;
          } else if (b.humidity >= thresholds.minHum && b.mistActive) {
            mist = false;
            logs.push(`[Auto-Trigger] Humidity normalized to ${b.humidity}%. Water mist sprays deactivated.`);
            updated = true;
          }

          // 4. Automatic SOS Escalation
          let sos = b.sosEscalated;
          if (100 - (runAIPrediction(b).freshness) > 80 && !b.sosEscalated) {
            sos = true;
            logs.push(`🚨 [SOS Escalation] CRITICAL Spoilage Risk exceeds 80%. Automated alert sent to Farmer & Transporter Manager!`);
            updated = true;
          }

          if (updated) {
            return {
              ...b,
              coolingActive: cooling,
              ventilationActive: vent,
              mistActive: mist,
              sosEscalated: sos,
              telemetryLogs: logs
            };
          }
          return b;
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Handler for manual slider changes (IoT Simulation)
  const handleSensorChange = (metric, val) => {
    setBatches(prev => 
      prev.map(b => {
        if (b.id === selectedBatchId) {
          const updatedLogs = [...b.telemetryLogs];
          
          // Add telemetry log on large changes
          if (Math.abs(b[metric] - val) > 4) {
            updatedLogs.push(`[IoT Sensor] ${metric.toUpperCase()} changed manually to ${val}${metric === 'temp' ? '°C' : '%'}.`);
          }

          return { ...b, [metric]: val, telemetryLogs: updatedLogs };
        }
        return b;
      })
    );
  };

  // Toggle Actuator Switch Manually
  const handleActuatorToggle = (actuator) => {
    setBatches(prev => 
      prev.map(b => {
        if (b.id === selectedBatchId) {
          const prevVal = b[actuator];
          const updatedLogs = [...b.telemetryLogs];
          updatedLogs.push(`[Manual Overdrive] Operator toggled ${actuator.replace('Active', '')} to ${!prevVal ? 'ON' : 'OFF'}.`);
          return {
            ...b,
            [actuator]: !prevVal,
            autoMode: false, // Turn off auto mode if operator manually overrides
            telemetryLogs: updatedLogs
          };
        }
        return b;
      })
    );
  };

  // Toggle Auto Mode
  const toggleAutoMode = () => {
    setBatches(prev => 
      prev.map(b => {
        if (b.id === selectedBatchId) {
          const nextVal = !b.autoMode;
          const updatedLogs = [...b.telemetryLogs];
          updatedLogs.push(`[System Mode] Switched to ${nextVal ? 'Fully Autonomous' : 'Manual Control'} Mode.`);
          return { ...b, autoMode: nextVal, telemetryLogs: updatedLogs };
        }
        return b;
      })
    );
  };

  // Add a new crop batch
  const handleAddBatch = (e) => {
    e.preventDefault();
    if (!newFarmer || !newQuantity || !newLoc) {
      showToast("Please fill in all crop registration details.", "error");
      return;
    }

    const t = translations[lang];
    const cropPrices = cropIdealThresholds[newCrop];
    const newId = `BATCH-${Math.floor(1000 + Math.random() * 9000)}`;

    const newObj = {
      id: newId,
      farmerName: newFarmer,
      cropType: newCrop,
      quantity: parseFloat(newQuantity),
      harvestDate: newHarvestDate,
      storageLoc: newLoc,
      destMandi: newMandi,
      temp: cropPrices.defaultTemp,
      humidity: cropPrices.defaultHum,
      moisture: cropPrices.defaultMoisture,
      ageDays: 1,
      hoursInTransit: 0,
      coolingActive: false,
      ventilationActive: false,
      mistActive: false,
      autoMode: true,
      routeChosen: "Route A (Direct)",
      routeProgress: 0,
      shipmentStatus: "In Storage",
      transporterScore: 90 + Math.floor(Math.random() * 10),
      delayReported: false,
      alternativeRouteAccepted: false,
      sosEscalated: false,
      telemetryLogs: [
        `Batch ${newId} registered by farmer ${newFarmer}.`,
        `Assigned destination: ${newMandi}.`,
        `Sensors status: Connected. AI predictive model calibrated.`
      ]
    };

    setBatches([newObj, ...batches]);
    setSelectedBatchId(newId);
    setNewFarmer('');
    setNewQuantity('');
    setNewLoc('');
    showToast(`Batch ${newId} registered successfully and assigned QR Code.`, "success");
  };

  // Driver actions
  const triggerDriverAction = (action) => {
    setBatches(prev => 
      prev.map(b => {
        if (b.id === selectedBatchId) {
          const logs = [...b.telemetryLogs];
          let cooling = b.coolingActive;
          let vent = b.ventilationActive;
          let mist = b.mistActive;
          let delay = b.delayReported;
          let routeChosen = b.routeChosen;
          let routeProgress = b.routeProgress;
          let shipmentStatus = b.shipmentStatus;
          let altAccepted = b.alternativeRouteAccepted;

          if (action === 'cooling') {
            cooling = !cooling;
            logs.push(`[Driver Panel] Driver manual switch: Cooling is now ${cooling ? 'ON' : 'OFF'}.`);
          } else if (action === 'ventilation') {
            vent = !vent;
            logs.push(`[Driver Panel] Driver manual switch: Ventilation is now ${vent ? 'ON' : 'OFF'}.`);
          } else if (action === 'mist') {
            mist = !mist;
            logs.push(`[Driver Panel] Driver manual switch: Mist spray is now ${mist ? 'ON' : 'OFF'}.`);
          } else if (action === 'delay') {
            delay = !delay;
            logs.push(`[Driver Panel] Driver reported ${delay ? 'Heavy Traffic Delay' : 'Delay cleared'}. AI recalculating transport spoilage risk.`);
          } else if (action === 'recalculate_route') {
            altAccepted = true;
            routeChosen = "Route B (Alternative - Heat Defending)";
            logs.push(`[Driver Panel] Alternative cooler route ACCEPTED. Automatic Google Maps rerouting successful.`);
            setActiveTransitRoute('Route B');
          } else if (action === 'start_transit') {
            shipmentStatus = "In Transit";
            routeProgress = 0;
            logs.push(`[Driver Panel] Shipment dispatched. GPS tracking initialized. Est. Travel time: 4.5 hours.`);
            setCurrentTransitIndex(0);
          } else if (action === 'sos') {
            logs.push(`🚨 [SOS BUTTON] Driver activated panic system. Location sent to logistics dispatch.`);
          }

          return {
            ...b,
            coolingActive: cooling,
            ventilationActive: vent,
            mistActive: mist,
            delayReported: delay,
            routeChosen,
            routeProgress,
            shipmentStatus,
            alternativeRouteAccepted: altAccepted,
            telemetryLogs: logs
          };
        }
        return b;
      })
    );
  };

  const handleMandiSwitch = (mandiName) => {
    setBatches(prev =>
      prev.map(b => {
        if (b.id === selectedBatchId) {
          const logs = [...b.telemetryLogs];
          logs.push(`[Smart Decision] Mandi switched from ${b.destMandi} to ${mandiName} based on profit advice.`);
          return {
            ...b,
            destMandi: mandiName,
            telemetryLogs: logs
          };
        }
        return b;
      })
    );
    showToast(`Mandi destination updated to ${mandiName} successfully.`, "success");
  };

  // Chatbot send message handler
  const handleChatbotSend = async (textToSend = chatInput) => {
    if (!textToSend.trim()) return;

    // 1. User Message
    const userMsg = {
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatbotMessages(prev => [...prev, userMsg]);
    setChatInput("");
    setIsTyping(true);

    try {
      const geminiKey = import.meta.env.VITE_GEMINI_API_KEY;
      const promptText = `You are AgriBot AI, a smart agricultural storage and logistics assistant. Respond to this query: "${textToSend}". Provide helpful guidance regarding storage, logistics, temperature rules, humidity requirements, and freshness preservation. Keep your answer brief, concise, and structured.`;
      let responseText = "";

      try {
        const geminiResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": geminiKey
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: promptText
                  }
                ]
              }
            ]
          })
        });

        if (!geminiResponse.ok) {
          throw new Error(`Gemini API returned status ${geminiResponse.status}`);
        }

        const geminiData = await geminiResponse.json();
        if (geminiData && geminiData.candidates && geminiData.candidates[0] && geminiData.candidates[0].content && geminiData.candidates[0].content.parts && geminiData.candidates[0].content.parts[0]) {
          responseText = geminiData.candidates[0].content.parts[0].text;
        } else {
          throw new Error("Invalid response format from Gemini API");
        }
      } catch (geminiErr) {
        console.error("Gemini API failed, falling back to Tavily:", geminiErr);
        const tavilyKey = import.meta.env.VITE_TAVILY_API_KEY;
        
        const tavilyResponse = await fetch("https://api.tavily.com/search", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            api_key: tavilyKey,
            query: `agricultural info: ${textToSend}`,
            search_depth: "basic",
            include_answer: true
          })
        });

        if (!tavilyResponse.ok) {
          throw new Error(`Tavily API returned status ${tavilyResponse.status}`);
        }

        const tavilyData = await tavilyResponse.json();
        if (tavilyData && tavilyData.answer) {
          responseText = tavilyData.answer;
        } else if (tavilyData && tavilyData.results && tavilyData.results.length > 0) {
          responseText = `${tavilyData.results[0].content}\n\n*Source:* ${tavilyData.results[0].title} (${tavilyData.results[0].url})`;
        } else {
          throw new Error("Invalid response format from Tavily API");
        }
      }

      const botMsg = {
        sender: 'bot',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        userQuestion: textToSend
      };
      setChatbotMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error("AI service calls failed, using local fallback:", err);
      let responseText = "";
      const query = textToSend.toLowerCase();

      if (query.includes("apple")) {
        responseText = "🍎 **Apple Cold Storage Rules:**\n- **Optimal (Safe):** 0–8°C, 85–96% Humidity, 8–14% Moisture.\n- **Warning Zone:** 9–15°C, 75–84% Humidity, 15–18% Moisture.\n- **Critical Spoilage:** >22°C, <60% Humidity, >22% Moisture.\n*AI Recommendation:* Pre-cool apples before shipping. Keep away from ethylene-sensitive leafy greens.";
      } else if (query.includes("potato")) {
        responseText = "🥔 **Potato Cold Storage Rules:**\n- **Optimal (Safe):** 4–14°C, 80–95% Humidity, 10–16% Moisture.\n- **Warning Zone:** 15–20°C, 70–79% Humidity, 17–20% Moisture.\n- **Critical Spoilage:** >28°C, <55% Humidity, >24% Moisture.\n*AI Recommendation:* Keep in dark storage to avoid solanine greening. Ensure moderate air circulation.";
      } else if (query.includes("tomato")) {
        responseText = "🍅 **Tomato Cold Storage Rules:**\n- **Optimal (Safe):** 8–20°C, 78–92% Humidity, 8–14% Moisture.\n- **Warning Zone:** 21–26°C, 65–77% Humidity, 15–18% Moisture.\n- **Critical Spoilage:** >34°C, <50% Humidity, >22% Moisture.\n*AI Recommendation:* Tomatoes suffer chill damage below 8°C. Store at ambient cool temperatures.";
      } else if (query.includes("onion")) {
        responseText = "🧅 **Onion Cold Storage Rules:**\n- **Optimal (Safe):** 0–10°C, 55–78% Humidity, 8–14% Moisture.\n- **Warning Zone:** 11–18°C, 79–85% Humidity, 13–15% Moisture.\n- **Critical Spoilage:** >18°C, >85% Humidity, >15% Moisture.\n*AI Recommendation:* Onions require low relative humidity to prevent mold and early rooting. Keep well-ventilated.";
      } else if (query.includes("coriander")) {
        responseText = "🌿 **Coriander Cold Storage Rules:**\n- **Optimal (Safe):** 0–10°C, 85–96% Humidity, 10–16% Moisture.\n- **Warning Zone:** 11–16°C, 70–84% Humidity, 17–19% Moisture.\n- **Critical Spoilage:** >24°C, <55% Humidity, >22% Moisture.\n*AI Recommendation:* Coriander is highly perishable. misting or wet hydro-cooling is critical during transport.";
      } else {
        responseText = "🌱 **AgriFlow AI Assistant:**\nI can help you check cold-chain thresholds or logistics rules. Please ask about Apples 🍎, Potatoes 🥔, Tomatoes 🍅, Onions 🧅, or Coriander 🌿.";
      }

      const botMsg = {
        sender: 'bot',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        userQuestion: textToSend
      };
      setChatbotMessages(prev => [...prev, botMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  // Helper to check if a chatbot message is savable to KB
  const isMsgKbSavable = (msg) => {
    if (!msg || msg.sender !== 'bot' || !msg.userQuestion) return false;
    const text = msg.text.toLowerCase();
    
    // Exclude fallback / generic guidance messages
    if (text.includes("could not retrieve") || text.includes("please ask about apples")) return false;
    
    // Exclude generic greetings or short answers
    if (text.trim().length < 20) return false;
    
    // Require that the text contains some relevant parameter or metric terms
    const hasMetrics = text.includes("temp") || text.includes("°c") || text.includes("humidity") || text.includes("moisture") || text.includes("price") || text.includes("mandi") || text.includes("rules") || text.includes("storage") || text.includes("warning") || text.includes("sprouting") || text.includes("mold") || text.includes("fresh");
    
    return hasMetrics;
  };

  // Save AI response to Knowledge Base curator
  const handleSaveToKb = (msg) => {
    if (!msg || !msg.text) return;
    
    const question = msg.userQuestion || "Agricultural Advisory Q&A";
    
    if (kbItems.some(item => item.answer === msg.text)) {
      showToast("This entry is already saved in the Knowledge Base.", "error");
      return;
    }

    const newItem = {
      id: `kb-${Date.now()}`,
      question: question.length > 60 ? question.substring(0, 60) + '...' : question,
      answer: msg.text,
      category: question.toLowerCase().includes('apple') ? 'Apple' :
                question.toLowerCase().includes('potato') ? 'Potato' :
                question.toLowerCase().includes('tomato') ? 'Tomato' :
                question.toLowerCase().includes('onion') ? 'Onion' :
                question.toLowerCase().includes('coriander') ? 'Coriander' : 'General'
    };

    setKbItems(prev => [newItem, ...prev]);
    showToast("Saved successfully to the Knowledge Base list!", "success");
  };

  // Delete Q&A item from KB list
  const handleDeleteKbItem = (id) => {
    setKbItems(prev => prev.filter(item => item.id !== id));
  };

  // Add custom manual Q&A to KB
  const handleSaveCustomKb = (e) => {
    e.preventDefault();
    if (!customKbQ.trim() || !customKbA.trim()) {
      showToast("Please fill in both question and answer fields.", "error");
      return;
    }

    const newItem = {
      id: `kb-${Date.now()}`,
      question: customKbQ,
      answer: customKbA,
      category: 'Manual'
    };

    setKbItems(prev => [newItem, ...prev]);
    setCustomKbQ('');
    setCustomKbA('');
    setShowAddCustomForm(false);
    showToast("Custom Q&A entry added successfully!", "success");
  };

  // Generate QR Code content string
  const getQRContent = (batch) => {
    const predictions = runAIPrediction(batch);
    return JSON.stringify({
      id: batch.id,
      farmer: batch.farmerName,
      crop: batch.cropType,
      qty: batch.quantity,
      harvest: batch.harvestDate,
      freshness: `${predictions.freshness}%`,
      spoilageRisk: `${predictions.spoilageRisk}%`,
      route: batch.routeChosen,
      transporterScore: `${batch.transporterScore}/100`,
      status: batch.shipmentStatus
    }, null, 2);
  };

  // Profit calculations logic
  const calculateMandiEconomics = (batch) => {
    const thresholds = cropIdealThresholds[batch.cropType] || cropIdealThresholds.Tomato;
    
    // Distances
    const mandiDistances = {
      "Bengaluru Mandi": 110,
      "Mysuru Mandi": 50,
      "Hubballi Mandi": 290
    };
    
    // Mandi Price modifiers
    const mandiBasePrices = {
      "Bengaluru Mandi": thresholds.pricePerKg * 1.15, // Higher demand
      "Mysuru Mandi": thresholds.pricePerKg * 1.0,
      "Hubballi Mandi": thresholds.pricePerKg * 0.9
    };

    const targetDist = mandiDistances[batch.destMandi] || 80;
    const baseMandiPrice = mandiBasePrices[batch.destMandi] || thresholds.pricePerKg;

    // Trans Cost
    const baseTransCost = targetDist * thresholds.transitCostPerKm;

    // Calculations: Today
    // quality discount
    let qualityDiscountToday = 1.0;
    if (freshness < 80) qualityDiscountToday = 0.85;
    if (freshness < 60) qualityDiscountToday = 0.60;
    if (freshness < 40) qualityDiscountToday = 0.30;
    const priceToday = baseMandiPrice;
    const profitToday = Math.round((batch.quantity * priceToday * qualityDiscountToday) - baseTransCost);

    // Calculations: Wait 2 Days (48 Hours)
    // Simulated price hike of 20% due to shortage
    const priceWait = baseMandiPrice * 1.22;
    // but freshness decays. Tomato decays faster, Apple slower, etc.
    const decayRate = batch.cropType === 'Tomato' ? 25 : (batch.cropType === 'Coriander' ? 45 : (batch.cropType === 'Onion' ? 12 : 5));
    const freshnessWait = Math.max(0, freshness - decayRate);
    let qualityDiscountWait = 1.0;
    if (freshnessWait < 80) qualityDiscountWait = 0.85;
    if (freshnessWait < 60) qualityDiscountWait = 0.60;
    if (freshnessWait < 40) qualityDiscountWait = 0.30;
    if (freshnessWait < 20) qualityDiscountWait = 0.10;
    const profitWait = Math.round((batch.quantity * priceWait * qualityDiscountWait) - baseTransCost);

    return {
      priceToday: Math.round(priceToday),
      priceWait: Math.round(priceWait),
      profitToday,
      profitWait,
      recommendation: profitToday >= profitWait ? "Sell Today" : "Wait 2 Days",
      reason: profitToday >= profitWait 
        ? `Freshness decay (${freshness}% → ${Math.max(0, freshness - decayRate)}%) outweighs the price increase.` 
        : `Expected 22% mandi price rise outweighs the minor shelf-life decay.`
    };
  };

  // SVG coordinates calculations helper
  const getCityCoords = (address) => {
    const clean = address.toLowerCase().replace(/,/g, '').trim();
    for (const [city, coords] of Object.entries(cityCoordinates)) {
      if (clean.includes(city)) return coords;
    }
    if (clean.includes('dest') || clean.includes('mandi') || clean.includes('bengaluru') || clean.includes('bangalore')) {
      return { lat: 12.9716, lng: 77.5946 };
    }
    if (clean.includes('chennai')) {
      return { lat: 13.0827, lng: 80.2707 };
    }
    if (clean.includes('mysore') || clean.includes('mysuru')) {
      return { lat: 12.2958, lng: 76.6394 };
    }
    return { lat: 13.1368, lng: 78.1292 }; // default Kolar
  };

  const getPixelPosition = (lat, lng) => {
    const minLat = 11.5;
    const maxLat = 14.5;
    const minLng = 75.5;
    const maxLng = 81.0;
    const y = ((maxLat - lat) / (maxLat - minLat)) * 100;
    const x = ((lng - minLng) / (maxLng - minLng)) * 100;
    return {
      x: Math.max(8, Math.min(92, x)),
      y: Math.max(8, Math.min(92, y))
    };
  };

  const originCoords = getCityCoords(mapOrigin);
  const destCoords = getCityCoords(mapDestination);
  const originPos = getPixelPosition(originCoords.lat, originCoords.lng);
  const destPos = getPixelPosition(destCoords.lat, destCoords.lng);

  const dx = destPos.x - originPos.x;
  const dy = destPos.y - originPos.y;
  
  // Curve A ( NH-75 Direct )
  const cxA = originPos.x + dx / 2 - dy * 0.15;
  const cyA = originPos.y + dy / 2 + dx * 0.15;
  const pathDA = `M ${originPos.x}%,${originPos.y}% Q ${cxA}%,${cyA}% ${destPos.x}%,${destPos.y}%`;

  // Curve B ( SH-96 Outer - Canopy Route )
  const cxB = originPos.x + dx / 2 + dy * 0.25;
  const cyB = originPos.y + dy / 2 - dx * 0.25;
  const pathDB = `M ${originPos.x}%,${originPos.y}% Q ${cxB}%,${cyB}% ${destPos.x}%,${destPos.y}%`;

  const getTruckSvgPos = (progress) => {
    const t = progress / 100;
    const p0 = originPos;
    const p2 = destPos;
    const cx = activeTransitRoute === 'Route A' ? cxA : cxB;
    const cy = activeTransitRoute === 'Route A' ? cyA : cyB;
    const x = (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * cx + t * t * p2.x;
    const y = (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * cy + t * t * p2.y;
    return { x, y };
  };

  const truckSvgPos = getTruckSvgPos(currentBatch.routeProgress);

  const economics = calculateMandiEconomics(currentBatch);
  const t = translations[lang];

  const handleScanQRCode = () => {
    setIsScanning(true);
    setScannedBatch(null);
    setTimeout(() => {
      setIsScanning(false);
      const predictions = runAIPrediction(currentBatch);
      setScannedBatch({
        ...currentBatch,
        freshness: predictions.freshness,
        spoilageRisk: predictions.spoilageRisk,
        remainingShelfLife: predictions.remainingShelfLife,
        financialLoss: predictions.financialLoss
      });
    }, 1200);
  };

  return (
    <div className="app-container">
      {/* Dynamic Non-Blocking Notification Toast */}
      {notification && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          background: 'rgba(30, 41, 59, 0.9)',
          backdropFilter: 'blur(8px)',
          borderLeft: `4px solid ${notification.type === 'success' ? '#10b981' : '#ef4444'}`,
          borderTop: '1px solid rgba(255,255,255,0.08)',
          borderRight: '1px solid rgba(255,255,255,0.08)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          padding: '12px 20px',
          borderRadius: '8px',
          color: '#fff',
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.4)',
          zIndex: 9999,
          fontSize: '0.88rem',
          display: 'flex',
          alignItems: 'center',
          gap: 10
        }}>
          <span style={{ fontSize: '1.1rem' }}>{notification.type === 'success' ? '✨' : '⚠️'}</span>
          <span>{notification.message}</span>
        </div>
      )}
      {/* Header Panel */}
      <header className="flex-between">
        <div className="flex-center gap-15">
          <div className="flex-center" style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--primary-glow)', border: '1px solid var(--primary)' }}>
            <Activity className="glow-text-green" style={{ color: 'var(--primary)' }} size={24} />
          </div>
          <div style={{ textAlign: 'left' }}>
            <h1 style={{ fontSize: '1.4rem', margin: 0, fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: 6 }}>
              {t.title} <span style={{ fontSize: '0.75rem', background: 'var(--secondary)', color: 'white', padding: '2px 8px', borderRadius: 999 }}>v2.0 PRO</span>
            </h1>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>{t.subtitle}</p>
          </div>
        </div>

        {/* Telemetry Status Bar */}
        <div className="flex-center gap-20">
          <div className="glass-panel flex-center gap-10" style={{ padding: '6px 14px', borderRadius: 20, fontSize: '0.8rem', border: '1px solid var(--border-color)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span className="dot-pulse"></span>
              <span style={{ color: 'var(--primary)', fontWeight: 600 }}>IoT: ONLINE</span>
            </span>
            <span style={{ borderLeft: '1px solid var(--border-color)', height: 12 }}></span>
            <span style={{ color: 'var(--text-secondary)' }}>
              Actuators: <strong style={{ color: '#fff' }}>{ (currentBatch.coolingActive ? 1 : 0) + (currentBatch.ventilationActive ? 1 : 0) + (currentBatch.mistActive ? 1 : 0) } Active</strong>
            </span>
            {spoilageRisk > 60 && (
              <>
                <span style={{ borderLeft: '1px solid var(--border-color)', height: 12 }}></span>
                <span style={{ color: 'var(--danger)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <AlertTriangle size={14} /> ALERT
                </span>
              </>
            )}
          </div>

          {/* Multilingual Selector */}
          <div className="flex-center gap-10">
            <Globe size={18} style={{ color: 'var(--text-secondary)' }} />
            <select 
              value={lang} 
              onChange={(e) => setLang(e.target.value)}
              className="form-select"
              style={{ width: '120px', padding: '4px 8px', fontSize: '0.85rem', background: 'var(--bg-card)' }}
            >
              <option value="en">English</option>
              <option value="kn">ಕನ್ನಡ (Kannada)</option>
              <option value="hi">हिन्दी (Hindi)</option>
              <option value="ta">தமிழ் (Tamil)</option>
            </select>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main>
        {/* Navigation Tabs */}
        <div className="tabs-container">
          <button className={`tab-btn ${activeTab === 'farmer' ? 'active' : ''}`} onClick={() => setActiveTab('farmer')}>
            👨‍🌾 {t.farmerPortal}
          </button>
          <button className={`tab-btn ${activeTab === 'driver' ? 'active' : ''}`} onClick={() => setActiveTab('driver')}>
            🚚 {t.driverPanel}
          </button>
          <button className={`tab-btn ${activeTab === 'automation' ? 'active' : ''}`} onClick={() => setActiveTab('automation')}>
            ⚙️ {t.controlRoom}
          </button>
          <button className={`tab-btn ${activeTab === 'batching' ? 'active' : ''}`} onClick={() => setActiveTab('batching')}>
            📦 {t.batching}
          </button>
          <button className={`tab-btn ${activeTab === 'buyer' ? 'active' : ''}`} onClick={() => setActiveTab('buyer')}>
            🔍 {t.traceability}
          </button>
        </div>

        {/* Selected Batch Selector */}
        <div className="glass-panel" style={{ padding: '12px 20px', marginBottom: 25, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 15 }}>
          <div className="flex-center gap-10">
            <Layers size={18} style={{ color: 'var(--primary)' }} />
            <span style={{ fontWeight: 600 }}>Active Monitored Batch:</span>
            <select 
              value={selectedBatchId} 
              onChange={(e) => setSelectedBatchId(e.target.value)}
              className="form-select"
              style={{ width: '220px', padding: '6px 12px', background: 'var(--bg-input)' }}
            >
              {batches.map(b => (
                <option key={b.id} value={b.id}>
                  {b.id} ({b.cropType} - {b.farmerName})
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <span className={`badge ${currentBatch.shipmentStatus === 'Delivered' ? 'badge-success' : currentBatch.shipmentStatus === 'In Transit' ? 'badge-info' : 'badge-warning'}`}>
              Status: {currentBatch.shipmentStatus}
            </span>
            <span className="badge badge-info">
              Transporter Score: {currentBatch.transporterScore}/100
            </span>
          </div>
        </div>

        {/* Tabs Render */}

        {/* Tab 1: Farmer Portal */}
        <div style={{ display: activeTab === 'farmer' ? 'flex' : 'none', flexDirection: 'column', gap: 25 }}>
            <div className="grid-2">
              {/* Left Column: Register New Crop */}
              <div className="card card-glowing-green">
                <div className="flex-between" style={{ marginBottom: 15, borderBottom: '1px solid var(--border-color)', paddingBottom: 10 }}>
                  <h2 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Plus size={18} style={{ color: 'var(--primary)' }} /> {t.registerCrop}
                  </h2>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Mandi Direct Integration</span>
                </div>
                
                <form onSubmit={handleAddBatch}>
                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">{t.cropType}</label>
                      <select value={newCrop} onChange={(e) => setNewCrop(e.target.value)} className="form-select">
                        <option value="Tomato">Tomato (ಹಣ್ಣು ಟೊಮ್ಯಾಟೋ)</option>
                        <option value="Onion">Onion (ಈರುಳ್ಳಿ)</option>
                        <option value="Coriander">Coriander (ಕೊತ್ತಂಬರಿ ಸೊಪ್ಪು)</option>
                        <option value="Potato">Potato (ಆಲೂಗಡ್ಡೆ)</option>
                        <option value="Apple">Apple (ಸೇಬು)</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Farmer Name</label>
                      <input 
                        type="text" 
                        value={newFarmer} 
                        onChange={(e) => setNewFarmer(e.target.value)} 
                        className="form-input" 
                        placeholder="e.g. Ramesh Gowda" 
                      />
                    </div>
                  </div>

                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">{t.quantity}</label>
                      <input 
                        type="number" 
                        value={newQuantity} 
                        onChange={(e) => setNewQuantity(e.target.value)} 
                        className="form-input" 
                        placeholder="e.g. 500" 
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">{t.storageLoc}</label>
                      <input 
                        type="text" 
                        value={newLoc} 
                        onChange={(e) => setNewLoc(e.target.value)} 
                        className="form-input" 
                        placeholder="e.g. Cold room 4, Kolar" 
                      />
                    </div>
                  </div>

                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">{t.destMandi}</label>
                      <select value={newMandi} onChange={(e) => setNewMandi(e.target.value)} className="form-select">
                        <option value="Bengaluru Mandi">Bengaluru Mandi (Highest Demand)</option>
                        <option value="Mysuru Mandi">Mysuru Mandi (Nearest)</option>
                        <option value="Hubballi Mandi">Hubballi Mandi (Northern Zone)</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Harvest Date</label>
                      <input 
                        type="date" 
                        value={newHarvestDate} 
                        onChange={(e) => setNewHarvestDate(e.target.value)} 
                        className="form-input" 
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 10 }}>
                    <CheckCircle2 size={16} /> Register & Generate QR Code
                  </button>
                </form>
              </div>

              {/* Right Column: IoT Sensor Simulation & Manual Override */}
              <div className="card">
                <div className="flex-between" style={{ marginBottom: 15, borderBottom: '1px solid var(--border-color)', paddingBottom: 10 }}>
                  <h2 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Sliders size={18} style={{ color: 'var(--accent)' }} /> {t.sensorSim}
                  </h2>
                  <span className="badge badge-warning">Interactive Sim</span>
                </div>
                
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 20 }}>
                  Drag the sliders below to simulate changing physical warehouse/truck conditions. The AI prediction engine will dynamically re-evaluate spoilage risk.
                </p>

                <div className="form-group" style={{ marginBottom: 20 }}>
                  <div className="flex-between">
                    <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Thermometer size={16} style={{ color: 'var(--danger)' }} /> {t.temp}
                    </label>
                    <span style={{ fontWeight: 700, color: currentBatch.temp > (cropIdealThresholds[currentBatch.cropType]?.maxTemp || 15) ? 'var(--danger)' : 'var(--primary)' }}>
                      {currentBatch.temp}°C
                    </span>
                  </div>
                  <input 
                    type="range" 
                    min="-5" 
                    max="45" 
                    value={currentBatch.temp} 
                    onChange={(e) => handleSensorChange('temp', parseInt(e.target.value))} 
                    className="range-slider" 
                  />
                  <div className="flex-between" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <span>Ideal: {cropIdealThresholds[currentBatch.cropType]?.minTemp}°C - {cropIdealThresholds[currentBatch.cropType]?.maxTemp}°C</span>
                    <span>Max: 45°C</span>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: 20 }}>
                  <div className="flex-between">
                    <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Droplets size={16} style={{ color: 'var(--secondary)' }} /> {t.humidity}
                    </label>
                    <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                      {currentBatch.humidity}%
                    </span>
                  </div>
                  <input 
                    type="range" 
                    min="20" 
                    max="100" 
                    value={currentBatch.humidity} 
                    onChange={(e) => handleSensorChange('humidity', parseInt(e.target.value))} 
                    className="range-slider" 
                  />
                  <div className="flex-between" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <span>Ideal: {cropIdealThresholds[currentBatch.cropType]?.minHum}% - {cropIdealThresholds[currentBatch.cropType]?.maxHum}%</span>
                    <span>Max: 100%</span>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: 10 }}>
                  <div className="flex-between">
                    <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Gauge size={16} style={{ color: 'var(--primary)' }} /> {t.moisture}
                    </label>
                    <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                      {currentBatch.moisture}%
                    </span>
                  </div>
                  <input 
                    type="range" 
                    min="5" 
                    max="30" 
                    value={currentBatch.moisture} 
                    onChange={(e) => handleSensorChange('moisture', parseInt(e.target.value))} 
                    className="range-slider" 
                  />
                  <div className="flex-between" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <span>Safe moisture: &lt; 14%</span>
                    <span>Max: 30%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Results & Analytics Row */}
            <div className="grid-3">
              {/* Freshness Score */}
              <div className="card flex-center" style={{ flexDirection: 'column', padding: '30px 20px', textAlign: 'center', position: 'relative' }}>
                <div style={{ position: 'relative', width: 100, height: 100 }} className="flex-center">
                  {/* Circle Progress */}
                  <svg style={{ transform: 'rotate(-90deg)', width: 100, height: 100 }}>
                    <circle cx="50" cy="50" r="40" stroke="var(--border-color)" strokeWidth="8" fill="transparent" />
                    <circle cx="50" cy="50" r="40" stroke={freshness >= 76 ? 'var(--primary)' : freshness >= 51 ? 'var(--accent)' : freshness >= 26 ? '#f97316' : 'var(--danger)'} strokeWidth="8" fill="transparent" 
                      strokeDasharray={251.2}
                      strokeDashoffset={251.2 - (251.2 * freshness) / 100}
                    />
                  </svg>
                  <span style={{ position: 'absolute', fontSize: '1.4rem', fontWeight: 800 }}>{freshness}%</span>
                </div>
                <h3 style={{ marginTop: 15, fontSize: '1.05rem', color: 'var(--text-secondary)' }}>{t.freshness}</h3>
                <span className={`badge ${freshness >= 76 ? 'badge-success' : freshness >= 51 ? 'badge-warning' : freshness >= 26 ? 'badge-orange' : 'badge-danger'}`} style={{ marginTop: 8 }}>
                  {freshness >= 76 ? 'Optimal (Fresh)' : freshness >= 51 ? 'Warning (Moderate)' : freshness >= 26 ? 'High Risk' : 'Critical Spoilage'}
                </span>
              </div>

              {/* Spoilage Risk Gauge */}
              <div className="card flex-center" style={{ flexDirection: 'column', padding: '30px 20px', textAlign: 'center' }}>
                <div style={{ position: 'relative', width: 100, height: 100 }} className="flex-center">
                  <svg style={{ transform: 'rotate(-90deg)', width: 100, height: 100 }}>
                    <circle cx="50" cy="50" r="40" stroke="var(--border-color)" strokeWidth="8" fill="transparent" />
                    <circle cx="50" cy="50" r="40" stroke={spoilageRisk <= 25 ? 'var(--primary)' : spoilageRisk <= 50 ? 'var(--accent)' : spoilageRisk <= 75 ? '#f97316' : 'var(--danger)'} strokeWidth="8" fill="transparent" 
                      strokeDasharray={251.2}
                      strokeDashoffset={251.2 - (251.2 * spoilageRisk) / 100}
                    />
                  </svg>
                  <span style={{ position: 'absolute', fontSize: '1.4rem', fontWeight: 800 }}>{spoilageRisk}%</span>
                </div>
                <h3 style={{ marginTop: 15, fontSize: '1.05rem', color: 'var(--text-secondary)' }}>{t.spoilageRisk}</h3>
                <span className={`badge ${spoilageRisk <= 25 ? 'badge-success' : spoilageRisk <= 50 ? 'badge-warning' : spoilageRisk <= 75 ? 'badge-orange' : 'badge-danger'}`} style={{ marginTop: 8 }}>
                  {spoilageRisk <= 25 ? 'Fresh (Safe)' : spoilageRisk <= 50 ? 'Moderate (Warning)' : spoilageRisk <= 75 ? 'High Risk' : 'Critical Spoilage'}
                </span>
              </div>

              {/* Shelf Life & Loss */}
              <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 20 }}>
                <div>
                  <h3 style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: 5 }}>{t.shelfLife}</h3>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: remainingShelfLife < 24 ? 'var(--danger)' : 'var(--primary)' }}>
                    {remainingShelfLife} Hours
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Estimated based on current environmental exposure</p>
                </div>
                
                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 15, marginTop: 15 }}>
                  <h3 style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: 5 }}>{t.financialLoss}</h3>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: financialLoss > 0 ? 'var(--danger)' : 'var(--primary)', display: 'flex', alignItems: 'center' }}>
                    <IndianRupee size={20} style={{ marginRight: 4 }} /> {financialLoss.toLocaleString('en-IN')}
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Loss if sold at current freshness grade</p>
                </div>
              </div>
            </div>

            {/* Prescriptive Suggestions & Mandi Intelligence */}
            <div className="grid-2">
              {/* Prescriptive AI Box */}
              <div className="card card-glowing-danger">
                <h2 style={{ fontSize: '1.2rem', marginBottom: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Cpu size={18} style={{ color: 'var(--danger)' }} /> {t.actionTips}
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {tips.map((tip, idx) => (
                    <div key={idx} className="glass-panel" style={{ padding: '12px 16px', background: 'rgba(239, 68, 68, 0.04)', borderLeft: '3px solid var(--danger)', fontSize: '0.88rem' }}>
                      {tip}
                    </div>
                  ))}
                </div>
              </div>

              {/* Mandi Profit-Aware Optimization Advisor */}
              <div className="card card-glowing-blue">
                <div className="flex-between" style={{ marginBottom: 15 }}>
                  <h2 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <TrendingUp size={18} style={{ color: 'var(--secondary)' }} /> {t.mandiAdvisor}
                  </h2>
                  <span className="badge badge-info">AI Profit Engine</span>
                </div>
                
                <div className="grid-2" style={{ marginBottom: 15 }}>
                  <div className="mandi-card" style={{ textAlign: 'center' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{t.sellNow} (Freshness: {freshness}%)</span>
                    <h3 style={{ fontSize: '1.4rem', color: 'var(--primary)', margin: '4px 0' }}>₹{economics.profitToday.toLocaleString('en-IN')}</h3>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Price: ₹{economics.priceToday}/kg</p>
                  </div>
                  <div className="mandi-card" style={{ textAlign: 'center' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{t.waitSell} (+22% Mandi Price Hike)</span>
                    <h3 style={{ fontSize: '1.4rem', color: 'var(--accent)', margin: '4px 0' }}>₹{economics.profitWait.toLocaleString('en-IN')}</h3>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Price: ₹{economics.priceWait}/kg</p>
                  </div>
                </div>

                <div className="glass-panel" style={{ padding: '12px 16px', background: 'rgba(59, 130, 246, 0.05)', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 6, color: economics.recommendation === 'Sell Today' ? 'var(--primary)' : 'var(--accent)' }}>
                    💡 {t.recMandi}: {economics.recommendation === 'Sell Today' ? t.sellNow : t.waitSell}
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                    <strong>Reason:</strong> {economics.reason}
                  </p>
                </div>
              </div>
            </div>

            {/* Curatable Knowledge Base section in Farmer Portal */}
            <div className="card" style={{ marginTop: 25, display: 'flex', flexDirection: 'column' }}>
              <div className="flex-between" style={{ marginBottom: 15, borderBottom: '1px solid var(--border-color)', paddingBottom: 12 }}>
                <h2 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: 8, margin: 0 }}>
                  <BookOpen size={20} style={{ color: 'var(--primary)' }} /> Curatable Knowledge Base (Agricultural Best Practices)
                </h2>
                <button 
                  onClick={() => setShowAddCustomForm(!showAddCustomForm)} 
                  className="btn btn-primary btn-sm"
                  style={{ fontSize: '0.78rem', padding: '6px 12px' }}
                >
                  {showAddCustomForm ? 'Cancel' : '+ Add custom Q&A'}
                </button>
              </div>

              {/* Add Custom Q&A Form */}
              {showAddCustomForm && (
                <form onSubmit={handleSaveCustomKb} className="glass-panel" style={{ padding: 15, marginBottom: 15, border: '1px solid var(--primary)' }}>
                  <h3 style={{ fontSize: '0.9rem', marginBottom: 10, color: 'var(--primary)' }}>Add Custom Q&A Entry</h3>
                  <div style={{ marginBottom: 10 }}>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>Question</label>
                    <input 
                      type="text" 
                      value={customKbQ} 
                      onChange={(e) => setCustomKbQ(e.target.value)} 
                      placeholder="e.g. Best transport temp for Coriander?"
                      className="form-control"
                      style={{ width: '100%', height: '32px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: 4, padding: '0 10px', fontSize: '0.8rem' }}
                    />
                  </div>
                  <div style={{ marginBottom: 12 }}>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>Answer Recommendation</label>
                    <textarea 
                      value={customKbA} 
                      onChange={(e) => setCustomKbA(e.target.value)} 
                      placeholder="Type optimal parameter recommendations here..."
                      className="form-control"
                      style={{ width: '100%', minHeight: '60px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: 4, padding: '8px 10px', fontSize: '0.8rem', resize: 'vertical' }}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-sm" style={{ width: '100%' }}>
                    Save Q&A Card
                  </button>
                </form>
              )}

              {/* KB Card Search */}
              <div style={{ marginBottom: 15 }}>
                <input 
                  type="text" 
                  value={searchQuery} 
                  onChange={(e) => setSearchQuery(e.target.value)} 
                  placeholder="🔍 Search saved Q&A cards..."
                  className="form-control"
                  style={{ width: '100%', height: '36px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: 4, padding: '0 12px', fontSize: '0.82rem' }}
                />
              </div>

              {/* KB Saved Items Grid */}
              <div className="grid-3" style={{ gap: 15 }}>
                {kbItems.filter(item => 
                  item.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                  item.answer.toLowerCase().includes(searchQuery.toLowerCase())
                ).length === 0 ? (
                  <div className="flex-center" style={{ gridColumn: 'span 3', flexDirection: 'column', padding: '40px 0', opacity: 0.5 }}>
                    <BookOpen size={32} style={{ marginBottom: 10 }} />
                    <span style={{ fontSize: '0.85rem' }}>No Knowledge Base cards found.</span>
                  </div>
                ) : (
                  kbItems.filter(item => 
                    item.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                    item.answer.toLowerCase().includes(searchQuery.toLowerCase())
                  ).map((item) => (
                    <div 
                      key={item.id} 
                      className="glass-panel" 
                      style={{ 
                        padding: '12px 15px', 
                        borderLeft: '3px solid var(--primary)', 
                        background: 'rgba(255,255,255,0.01)',
                        position: 'relative'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                        <span className="badge badge-info" style={{ fontSize: '0.65rem', marginBottom: 4 }}>{item.category}</span>
                        <button 
                          onClick={() => handleDeleteKbItem(item.id)} 
                          style={{ 
                            background: 'transparent', 
                            border: 'none', 
                            color: 'var(--danger)', 
                            cursor: 'pointer',
                            padding: '2px 6px',
                            fontSize: '0.8rem',
                            fontWeight: 'bold'
                          }}
                          title="Delete Q&A Card"
                        >
                          &times;
                        </button>
                      </div>
                      <h4 style={{ margin: '4px 0 6px 0', fontSize: '0.88rem', fontWeight: 600, color: '#fff' }}>{item.question}</h4>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4', whiteSpace: 'pre-line' }}>{item.answer}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

        {/* Tab 2: Driver / Logistics Panel */}
        <div style={{ display: activeTab === 'driver' ? 'flex' : 'none', flexDirection: 'column', gap: 25 }}>
            <div className="grid-2">
              {/* Left Column: GPS Map Simulation */}
              <div className="card">
                <div className="flex-between" style={{ marginBottom: 15 }}>
                  <h2 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Map size={18} style={{ color: 'var(--secondary)' }} /> GPS Transport Route Tracking
                  </h2>
                  <span className={`badge ${currentBatch.shipmentStatus === 'In Storage' ? 'badge-warning' : 'badge-success'}`}>
                    {currentBatch.shipmentStatus === 'In Storage' ? 'Ready for Dispatch' : 'LIVE'}
                  </span>
                </div>

                {/* Route Inputs */}
                <div style={{ display: 'flex', gap: 10, marginBottom: 15, flexWrap: 'wrap' }}>
                  <div style={{ flex: 1, minWidth: '150px' }}>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>Origin (Fixed to Kolar)</label>
                    <input 
                      type="text" 
                      value={mapOrigin} 
                      onChange={(e) => setMapOrigin(e.target.value)} 
                      placeholder="Origin Location"
                      className="form-control"
                      style={{ fontSize: '0.8rem', padding: '6px 10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: 4, width: '100%' }}
                    />
                  </div>
                  <div style={{ flex: 1, minWidth: '150px' }}>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>Destination</label>
                    <input 
                      type="text" 
                      value={mapDestination} 
                      onChange={(e) => setMapDestination(e.target.value)} 
                      placeholder="Destination Mandi / City"
                      className="form-control"
                      style={{ fontSize: '0.8rem', padding: '6px 10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: 4, width: '100%' }}
                    />
                  </div>
                  <button 
                    onClick={calculateGoogleMapRoute} 
                    className="btn btn-primary"
                    style={{ alignSelf: 'flex-end', height: '34px', fontSize: '0.8rem', padding: '0 15px' }}
                  >
                    Plan Route
                  </button>
                </div>

                {/* Map Graphics Container */}
                <div className="map-container" style={{ position: 'relative', height: '320px', background: '#0b0f19', borderRadius: 8, border: '1px solid var(--border-color)', overflow: 'hidden' }}>
                  {!googleMapsLoaded && !googleMapsError && (
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--text-secondary)', zIndex: 5 }}>
                      <RefreshCw size={24} className="spin" style={{ marginRight: 8 }} /> Loading Live Google Maps API...
                    </div>
                  )}
                  {googleMapsError ? (
                    // Fallback map graphics
                    <>
                      <div className="map-grid"></div>
                      <svg style={{ position: 'absolute', width: '100%', height: '100%' }}>
                        <defs>
                          <filter id="glow-route" x="-20%" y="-20%" width="140%" height="140%">
                            <feGaussianBlur stdDeviation="4" result="blur" />
                            <feComposite in="SourceGraphic" in2="blur" operator="over" />
                          </filter>
                        </defs>
                        {/* Route A - NH-75 Direct */}
                        <path 
                          d={pathDA} 
                          fill="transparent" 
                          stroke={activeTransitRoute === 'Route A' ? "#3b82f6" : "rgba(255,255,255,0.15)"} 
                          strokeWidth="5" 
                          filter={activeTransitRoute === 'Route A' ? "url(#glow-route)" : "none"}
                          strokeDasharray={activeTransitRoute === 'Route A' ? "none" : "5,5"} 
                        />
                        
                        {/* Route B - Alternative */}
                        <path 
                          d={pathDB} 
                          fill="transparent" 
                          stroke={activeTransitRoute === 'Route B' ? "#10b981" : "rgba(255,255,255,0.15)"} 
                          strokeWidth="5" 
                          filter={activeTransitRoute === 'Route B' ? "url(#glow-route)" : "none"}
                          strokeDasharray={activeTransitRoute === 'Route B' ? "none" : "5,5"} 
                        />
                      </svg>

                      {/* Route A Info Badge */}
                      <div style={{
                        position: 'absolute',
                        left: `${0.25 * originPos.x + 0.5 * cxA + 0.25 * destPos.x}%`,
                        top: `${0.25 * originPos.y + 0.5 * cyA + 0.25 * destPos.y}%`,
                        transform: 'translate(-50%, -50%)',
                        background: 'rgba(15, 23, 42, 0.95)',
                        border: `1px solid ${activeTransitRoute === 'Route A' ? '#3b82f6' : 'rgba(255,255,255,0.1)'}`,
                        borderRadius: 6,
                        padding: '3px 8px',
                        fontSize: '0.68rem',
                        color: activeTransitRoute === 'Route A' ? '#fff' : 'rgba(255,255,255,0.4)',
                        zIndex: 5,
                        pointerEvents: 'none',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
                        whiteSpace: 'nowrap'
                      }}>
                        Route A (9 hr 28 min)
                      </div>

                      {/* Route B Info Badge */}
                      <div style={{
                        position: 'absolute',
                        left: `${0.25 * originPos.x + 0.5 * cxB + 0.25 * destPos.x}%`,
                        top: `${0.25 * originPos.y + 0.5 * cyB + 0.25 * destPos.y}%`,
                        transform: 'translate(-50%, -50%)',
                        background: 'rgba(15, 23, 42, 0.95)',
                        border: `1px solid ${activeTransitRoute === 'Route B' ? '#10b981' : 'rgba(255,255,255,0.1)'}`,
                        borderRadius: 6,
                        padding: '3px 8px',
                        fontSize: '0.68rem',
                        color: activeTransitRoute === 'Route B' ? '#fff' : 'rgba(255,255,255,0.4)',
                        zIndex: 5,
                        pointerEvents: 'none',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
                        whiteSpace: 'nowrap'
                      }}>
                        Route B (8 hr 57 min)
                      </div>

                      {/* Origin PIN */}
                      <div style={{ 
                        position: 'absolute', 
                        left: `${originPos.x}%`, 
                        top: `${originPos.y}%`, 
                        transform: 'translate(-50%, -100%)',
                        textAlign: 'center',
                        zIndex: 6 
                      }}>
                        <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
                          <MapPin size={22} style={{ color: '#ef4444', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }} />
                          <span style={{ fontSize: '0.62rem', background: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', padding: '1px 5px', borderRadius: 4, color: '#fff', whiteSpace: 'nowrap', marginTop: 2 }}>
                            {mapOrigin.split(',')[0]}
                          </span>
                        </div>
                      </div>

                      {/* Mandi Destination PIN */}
                      <div style={{ 
                        position: 'absolute', 
                        left: `${destPos.x}%`, 
                        top: `${destPos.y}%`, 
                        transform: 'translate(-50%, -100%)',
                        textAlign: 'center',
                        zIndex: 6 
                      }}>
                        <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
                          <MapPin size={22} style={{ color: '#3b82f6', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }} />
                          <span style={{ fontSize: '0.62rem', background: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', padding: '1px 5px', borderRadius: 4, color: '#fff', whiteSpace: 'nowrap', marginTop: 2 }}>
                            {mapDestination.split(',')[0]}
                          </span>
                        </div>
                      </div>

                      {/* Truck Pointer */}
                      {currentBatch.shipmentStatus === 'In Transit' && (
                        <div style={{ 
                          position: 'absolute', 
                          left: `${truckSvgPos.x}%`,
                          top: `${truckSvgPos.y}%`,
                          transform: 'translate(-50%, -50%)',
                          transition: 'all 0.4s ease',
                          zIndex: 10
                        }}>
                          <div className="pulsing-alert-ring" style={{ background: '#3b82f6', borderRadius: '50%', padding: 6, boxShadow: '0 0 10px rgba(59, 130, 246, 0.5)' }}>
                            <Truck size={15} style={{ color: '#fff' }} />
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div ref={mapRef} style={{ width: '100%', height: '100%', borderRadius: 8 }} />
                  )}
                </div>

                <div className="flex-between" style={{ marginTop: 15 }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <strong>Selected Route:</strong> {activeTransitRoute === 'Route A' ? 'Route A (NH-75 Direct)' : 'Route B (SH-96 Outer - Canopy Route)'}
                  </div>
                  {currentBatch.shipmentStatus !== 'In Transit' && currentBatch.shipmentStatus !== 'Delivered' ? (
                    <button onClick={() => triggerDriverAction('start_transit')} className="btn btn-secondary btn-sm">
                      <Truck size={14} /> Dispatch Shipment
                    </button>
                  ) : currentBatch.shipmentStatus === 'In Transit' ? (
                    <span style={{ fontSize: '0.8rem', color: 'var(--secondary)', fontWeight: 600 }}>🚚 In Transit ({currentBatch.routeProgress}%)</span>
                  ) : (
                    <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>🏁 Delivered to {mapDestination}</span>
                  )}
                </div>
              </div>

              {/* Right Column: Route Optimization Engine */}
              <div className="card card-glowing-blue">
                <h2 style={{ fontSize: '1.2rem', marginBottom: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Navigation size={18} style={{ color: 'var(--secondary)' }} /> {t.routeOpt}
                </h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 15 }}>
                  AI compares thermal maps, traffic delay variables, and weather reports to select routes that minimize produce spoilage risk during transit.
                </p>

                {/* Route Cards */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div className={`mandi-card ${currentBatch.routeChosen.includes("Route A") ? 'selected' : ''}`} style={{ opacity: currentBatch.routeChosen.includes("Route A") ? 1 : 0.65 }}>
                    <div className="flex-between">
                      <span style={{ fontWeight: 600 }}>Route A (NH-75 Direct)</span>
                      <span className="badge badge-danger">High Heat Warning</span>
                    </div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                      Duration: <strong>4.2 hours</strong> | Avg Temp: <strong>26°C</strong> | Traffic delay: <strong>32% risk</strong>
                    </p>
                    <p style={{ fontSize: '0.78rem', color: 'var(--danger)', marginTop: 4 }}>
                      ⚠️ Predicted Tomato Spoilage risk increase: <strong>+18%</strong> due to heat exposure.
                    </p>
                  </div>

                  <div className={`mandi-card ${currentBatch.routeChosen.includes("Route B") ? 'selected' : ''}`} style={{ opacity: currentBatch.routeChosen.includes("Route B") ? 1 : 0.65 }}>
                    <div className="flex-between">
                      <span style={{ fontWeight: 600 }}>Route B (SH-96 Outer - Canopy Route)</span>
                      <span className="badge badge-success">AI Recommended</span>
                    </div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                      Duration: <strong>4.8 hours</strong> | Avg Temp: <strong>19°C</strong> | Traffic delay: <strong>5% risk</strong>
                    </p>
                    <p style={{ fontSize: '0.78rem', color: 'var(--primary)', marginTop: 4 }}>
                      🌱 Cool route preserves shelf-life. Freshness retention score: <strong>92%</strong>.
                    </p>
                  </div>
                </div>

                {!currentBatch.alternativeRouteAccepted && (
                  <div className="glass-panel" style={{ padding: 12, marginTop: 15, background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                    <div style={{ fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span>💡 <strong>AI advises switching to Route B.</strong> Save ₹4,200 of potential crop spoilage.</span>
                      <button onClick={() => triggerDriverAction('recalculate_route')} className="btn btn-primary" style={{ padding: '6px 10px', fontSize: '0.75rem' }}>
                        Accept Route B
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Row: Driver Action Console */}
            <div className="card">
              <h2 style={{ fontSize: '1.2rem', marginBottom: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Cpu size={18} style={{ color: 'var(--primary)' }} /> Driver Smart Control Actions Panel
              </h2>
              
              <div className="grid-4">
                <button 
                  onClick={() => triggerDriverAction('cooling')} 
                  className={`btn ${currentBatch.coolingActive ? 'btn-primary' : 'btn-outline'}`}
                  style={{ height: '54px' }}
                >
                  <Thermometer size={16} /> Cooling: {currentBatch.coolingActive ? 'ACTIVE (ON)' : 'STANDBY (OFF)'}
                </button>

                <button 
                  onClick={() => triggerDriverAction('ventilation')} 
                  className={`btn ${currentBatch.ventilationActive ? 'btn-primary' : 'btn-outline'}`}
                  style={{ height: '54px' }}
                >
                  <Fan size={16} /> Ventilation: {currentBatch.ventilationActive ? 'ACTIVE (ON)' : 'STANDBY (OFF)'}
                </button>

                <button 
                  onClick={() => triggerDriverAction('mist')} 
                  className={`btn ${currentBatch.mistActive ? 'btn-primary' : 'btn-outline'}`}
                  style={{ height: '54px' }}
                >
                  <Droplets size={16} /> Mist Spray: {currentBatch.mistActive ? 'ACTIVE (ON)' : 'STANDBY (OFF)'}
                </button>

                <button 
                  onClick={() => triggerDriverAction('delay')} 
                  className={`btn ${currentBatch.delayReported ? 'btn-danger' : 'btn-outline'}`}
                  style={{ height: '54px' }}
                >
                  <AlertTriangle size={16} /> {currentBatch.delayReported ? 'Reported Delay' : 'Report Traffic Delay'}
                </button>
              </div>

              <div style={{ display: 'flex', gap: 15, marginTop: 15, justifyContent: 'flex-end' }}>
                <button onClick={() => triggerDriverAction('recalculate_route')} className="btn btn-outline" style={{ borderStyle: 'dashed' }}>
                  <RefreshCw size={14} /> Recalculate Route
                </button>
                <button onClick={() => triggerDriverAction('sos')} className="btn btn-danger">
                  🚨 SOS Panic Alarm
                </button>
              </div>
            </div>
          </div>

        {/* Tab 3: Autonomous Control Room */}
        <div style={{ display: activeTab === 'automation' ? 'flex' : 'none', flexDirection: 'column', gap: 25 }}>
            <div className="grid-3">
              {/* Cooling Actuator Card */}
              <div className={`card ${currentBatch.coolingActive ? 'card-glowing-green' : ''}`}>
                <div className="flex-between" style={{ marginBottom: 15 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ padding: 6, borderRadius: '50%', background: currentBatch.coolingActive ? 'var(--primary-glow)' : 'var(--bg-input)' }}>
                      <Thermometer size={18} style={{ color: currentBatch.coolingActive ? 'var(--primary)' : 'var(--text-muted)' }} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1rem', margin: 0 }}>{t.coolingSys} Relay</h3>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Compressor and Fan</p>
                    </div>
                  </div>
                  <span className={`badge ${currentBatch.coolingActive ? 'badge-success' : 'badge-warning'}`}>
                    {currentBatch.coolingActive ? t.active : t.inactive}
                  </span>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 15 }}>
                  Actuator is mapped to <strong>GPIO-PIN-17</strong> on ESP32 node. Controlled by AI temperature threshold rules.
                </div>
                <div className="flex-between">
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Status: Active 12V 4A Relay</span>
                  <button onClick={() => handleActuatorToggle('coolingActive')} className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                    Manual Toggle
                  </button>
                </div>
              </div>

              {/* Ventilation Actuator Card */}
              <div className={`card ${currentBatch.ventilationActive ? 'card-glowing-green' : ''}`}>
                <div className="flex-between" style={{ marginBottom: 15 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ padding: 6, borderRadius: '50%', background: currentBatch.ventilationActive ? 'var(--primary-glow)' : 'var(--bg-input)' }}>
                      <Wind size={18} style={{ color: currentBatch.ventilationActive ? 'var(--primary)' : 'var(--text-muted)' }} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1rem', margin: 0 }}>{t.ventSys} Relay</h3>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Air Extraction Unit</p>
                    </div>
                  </div>
                  <span className={`badge ${currentBatch.ventilationActive ? 'badge-success' : 'badge-warning'}`}>
                    {currentBatch.ventilationActive ? t.active : t.inactive}
                  </span>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 15 }}>
                  Actuator mapped to <strong>GPIO-PIN-18</strong>. Prevents moisture condensation on dry-stored batches like Onion.
                </div>
                <div className="flex-between">
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Status: Active 5V DC Exhaust Relay</span>
                  <button onClick={() => handleActuatorToggle('ventilationActive')} className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                    Manual Toggle
                  </button>
                </div>
              </div>

              {/* Water Mist Actuator Card */}
              <div className={`card ${currentBatch.mistActive ? 'card-glowing-green' : ''}`}>
                <div className="flex-between" style={{ marginBottom: 15 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ padding: 6, borderRadius: '50%', background: currentBatch.mistActive ? 'var(--primary-glow)' : 'var(--bg-input)' }}>
                      <Droplets size={18} style={{ color: currentBatch.mistActive ? 'var(--primary)' : 'var(--text-muted)' }} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1rem', margin: 0 }}>{t.waterMist} Relay</h3>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Pressure Solenoid Valve</p>
                    </div>
                  </div>
                  <span className={`badge ${currentBatch.mistActive ? 'badge-success' : 'badge-warning'}`}>
                    {currentBatch.mistActive ? t.active : t.inactive}
                  </span>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 15 }}>
                  Actuator mapped to <strong>GPIO-PIN-19</strong>. Automates mist spray schedules to avoid dry wiling.
                </div>
                <div className="flex-between">
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Status: Solenoid Relay Valve</span>
                  <button onClick={() => handleActuatorToggle('mistActive')} className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                    Manual Toggle
                  </button>
                </div>
              </div>
            </div>

            {/* Automation Rules Configuration & Firebase Telemetry Logs */}
            <div className="grid-2">
              {/* Automation Rules Configuration */}
              <div className="card">
                <div className="flex-between" style={{ marginBottom: 15, borderBottom: '1px solid var(--border-color)', paddingBottom: 10 }}>
                  <h2 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Cpu size={18} style={{ color: 'var(--primary)' }} /> Actuator Automation Rules (AI Rules Engine)
                  </h2>
                  
                  {/* Auto Mode Switch */}
                  <div className="switch-container" onClick={toggleAutoMode}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{t.autoMode}</span>
                    <div className={`switch-track ${currentBatch.autoMode ? 'active' : ''}`}>
                      <div className="switch-thumb"></div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
                  <div className="glass-panel" style={{ padding: 12 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--primary)' }}>Rule 1: Temperature Triggered Cooling</div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                      IF <code>sensor.temp</code> &gt; <code>crop.maxTemp</code> ({cropIdealThresholds[currentBatch.cropType]?.maxTemp}°C), THEN set <code>actuator.cooling</code> = <strong>ON</strong>.
                    </p>
                  </div>

                  <div className="glass-panel" style={{ padding: 12 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--primary)' }}>Rule 2: Humidity Excess Defense (Ventilation)</div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                      IF <code>sensor.humidity</code> &gt; <code>crop.maxHum</code> ({cropIdealThresholds[currentBatch.cropType]?.maxHum}%), THEN set <code>actuator.ventilation</code> = <strong>ON</strong>.
                    </p>
                  </div>

                  <div className="glass-panel" style={{ padding: 12 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--primary)' }}>Rule 3: Dehydration Defense (Mist Sprayer)</div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                      IF <code>sensor.humidity</code> &lt; <code>crop.minHum</code> ({cropIdealThresholds[currentBatch.cropType]?.minHum}%), THEN set <code>actuator.mist</code> = <strong>ON</strong>.
                    </p>
                  </div>

                  <div className="glass-panel" style={{ padding: 12 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--danger)' }}>Rule 4: Automatic SOS Escalation</div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                      IF <code>ai.spoilageRisk</code> &gt; 80% AND <code>driver.response</code> == <strong>null</strong>, THEN dispatch SOS SMS & Whatsapp Alert to management.
                    </p>
                  </div>
                </div>
              </div>

              {/* Real-time Firebase Database Logs */}
              <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '425px' }}>
                <div className="flex-between" style={{ marginBottom: 15, borderBottom: '1px solid var(--border-color)', paddingBottom: 10 }}>
                  <h2 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Activity size={18} style={{ color: 'var(--primary)' }} /> Live Firebase DB Actuator & Telemetry Logs
                  </h2>
                  <span className="badge badge-success">Live Syncing</span>
                </div>

                <div 
                  ref={logContainerRef}
                  style={{ 
                    flex: 1, 
                    background: 'var(--bg-input)', 
                    border: '1px solid var(--border-color)', 
                    borderRadius: 'var(--radius-sm)', 
                    padding: 12, 
                    fontFamily: 'monospace', 
                    fontSize: '0.78rem', 
                    overflowY: 'auto',
                    textAlign: 'left',
                    color: '#67e8f9'
                  }}
                >
                  {currentBatch.telemetryLogs.map((log, idx) => (
                    <div key={idx} style={{ marginBottom: 6, borderBottom: '1px dashed rgba(255,255,255,0.03)', paddingBottom: 4 }}>
                      <span style={{ color: 'var(--text-muted)' }}>[{new Date().toLocaleTimeString()}]</span> {log}
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                  <button 
                    onClick={() => {
                      setBatches(prev => prev.map(b => b.id === selectedBatchId ? { ...b, telemetryLogs: [`[Console Cleared] Logs initialized.`] } : b));
                    }} 
                    className="btn btn-outline btn-sm"
                    style={{ width: '100%', padding: '6px 0' }}
                  >
                    Clear Console Logs
                  </button>
                </div>
              </div>
            </div>
          </div>

        {/* Tab 4: Cooperative Batching */}
        <div style={{ display: activeTab === 'batching' ? 'flex' : 'none', flexDirection: 'column', gap: 25 }}>
          <div className="card card-glowing-blue">
            <div className="flex-between" style={{ marginBottom: 15 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Layers size={18} style={{ color: 'var(--secondary)' }} />
                <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Cooperative Transport Recommendation</h2>
              </div>
              <span className="badge badge-info">Prototype Mode</span>
            </div>
            
            <p style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--primary)', margin: '0 0 8px 0', textAlign: 'left' }}>
              “AI-powered logistics optimization for reducing transport cost and spoilage risk.”
            </p>
            
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 20, textAlign: 'left' }}>
              Nearby farmers heading to the same mandi may choose cooperative transport to reduce logistics cost and delivery delays.
            </p>

            {/* Group Recommendation Cards */}
            <div className="grid-3" style={{ marginBottom: 25 }}>
              {cooperativeGroups.map((group) => (
                <div key={group.id} className="glass-panel" style={{ padding: 18, borderLeft: `4px solid ${group.status === 'Accepted' ? 'var(--primary)' : group.status === 'Declined' ? 'var(--danger)' : 'var(--secondary)'}`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '320px', textAlign: 'left' }}>
                  <div>
                    <div className="flex-between" style={{ marginBottom: 12 }}>
                      <span style={{ fontWeight: 'bold', fontSize: '0.92rem', color: '#fff' }}>Suggested Transport Group</span>
                      <span className={`badge ${group.status === 'Accepted' ? 'badge-success' : group.status === 'Declined' ? 'badge-danger' : 'badge-warning'}`}>
                        {group.status === 'Pending' ? 'Recommendation Pending' : group.status}
                      </span>
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <div>Crop Type: <strong style={{ color: '#fff' }}>{group.cropType}</strong></div>
                      <div>Destination: <strong style={{ color: '#fff' }}>{group.destination}</strong></div>
                      <div>Nearby Farmers: <strong style={{ color: '#fff' }}>{group.farmersCount} Farmers Detected within {group.radius} km radius</strong></div>
                      <div>Total Combined Load: <strong style={{ color: '#fff' }}>{group.load} Tons</strong></div>
                      <div>Estimated Savings: <strong style={{ color: 'var(--primary)', fontSize: '0.95rem' }}>₹{group.savings.toLocaleString('en-IN')}</strong></div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 15 }}>
                    {group.status === 'Pending' ? (
                      <>
                        <button 
                          onClick={() => handleGroupStatusChange(group.id, 'Accepted')} 
                          className="btn btn-primary btn-sm"
                          style={{ width: '100%', fontSize: '0.8rem', padding: '8px 12px' }}
                        >
                          Request Cooperative Transport
                        </button>
                        <button 
                          onClick={() => handleGroupStatusChange(group.id, 'Declined')} 
                          className="btn btn-outline btn-sm"
                          style={{ width: '100%', fontSize: '0.8rem', padding: '8px 12px' }}
                        >
                          Continue Individual Shipment
                        </button>
                      </>
                    ) : (
                      <div style={{ textAlign: 'center', padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: 4, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        {group.status === 'Accepted' ? '✓ Request Sent (Cooperative)' : '✗ Continuing Individually'}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Layout for AI Recommendation Panel and Note Section */}
            <div className="grid-2" style={{ gap: 20, marginBottom: 25 }}>
              {/* AI Recommendation Logic Panel */}
              <div className="glass-panel" style={{ padding: 20, border: '1px solid rgba(59, 130, 246, 0.2)', background: 'rgba(15, 23, 42, 0.4)', textAlign: 'left' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 'bold', color: '#fff', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Cpu size={16} style={{ color: 'var(--secondary)' }} /> Why this recommendation?
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ color: 'var(--primary)' }}>✔</span> Same mandi destination</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ color: 'var(--primary)' }}>✔</span> Within 15 km radius</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ color: 'var(--primary)' }}>✔</span> Similar dispatch schedule</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ color: 'var(--primary)' }}>✔</span> Compatible crop transport</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ color: 'var(--primary)' }}>✔</span> Vehicle capacity optimized</div>
                </div>
              </div>

              {/* Note Section */}
              <div className="glass-panel" style={{ padding: 20, border: '1px solid rgba(245, 158, 11, 0.2)', background: 'rgba(15, 23, 42, 0.4)', textAlign: 'left' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 'bold', color: 'var(--accent)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Info size={16} style={{ color: 'var(--accent)' }} /> Important Note
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
                  “Cooperative transport is optional. Crop ownership remains separate using QR-tagged batches. Farmers can accept or decline recommendations.”
                </p>
              </div>
            </div>

            {/* Simulated Savings Analysis */}
            <div style={{ marginBottom: 25 }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#fff', marginBottom: 15, textAlign: 'left' }}>Simulated Savings Analysis</h3>
              <div className="grid-3" style={{ background: 'var(--bg-input)', padding: 20, borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <div style={{ textAlign: 'center' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Fuel Savings</span>
                  <h3 style={{ fontSize: '1.8rem', color: 'var(--primary)', marginTop: 4 }}>₹{cooperativeGroups.reduce((acc, curr) => acc + curr.savings, 0).toLocaleString('en-IN')}</h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Shared vehicle logistics rate</p>
                </div>
                <div style={{ textAlign: 'center', borderLeft: '1px solid var(--border-color)', borderRight: '1px solid var(--border-color)' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Logistics Efficiency</span>
                  <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary)', marginTop: 4 }}>
                    {cooperativeGroups.length > 0 ? Math.round(cooperativeGroups.reduce((acc, curr) => acc + curr.efficiency, 0) / cooperativeGroups.length) : 0}%
                  </h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Fewer empty return trips</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>CO₂ Reduction</span>
                  <h3 style={{ fontSize: '1.8rem', color: 'var(--accent)', marginTop: 4 }}>{cooperativeGroups.reduce((acc, curr) => acc + curr.co2Saved, 0)} kg</h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Eco-Friendly Cooperative Transport</p>
                </div>
              </div>
            </div>

            {/* Bottom section: Simulation Status */}
            <div className="glass-panel" style={{ padding: 15, borderTop: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.01)', textAlign: 'left' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>Simulation Status</span>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0 }}>
                “This module demonstrates how AI can recommend cooperative logistics to reduce agricultural transport costs and spoilage risk.”
              </p>
            </div>
          </div>
        </div>

        {/* Tab 5: QR Traceability System */}
        <div style={{ display: activeTab === 'buyer' ? 'flex' : 'none', flexDirection: 'column', gap: 25 }}>
            <style>{`
              @keyframes scan-laser {
                0% { top: 0%; }
                50% { top: 100%; }
                100% { top: 0%; }
              }
            `}</style>
            <div className="grid-2">
              {/* Left Column: QR Code Display */}
              <div className="card flex-center" style={{ flexDirection: 'column', padding: '30px 20px', textAlign: 'center' }}>
                <h2 style={{ fontSize: '1.2rem', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <QrCode size={18} style={{ color: 'var(--primary)' }} /> QR-Based Crop Traceability Code
                </h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 20 }}>
                  This unique QR is printed on the physical crop shipping crate. Mandi buyers or retail agents scan this code to inspect full logistics verification logs.
                </p>

                {/* QR Simulation Box */}
                <div className="qr-display-box" style={{ marginBottom: 20, position: 'relative', overflow: 'hidden', padding: 10, borderRadius: 8, background: '#111827', border: '1px solid var(--border-color)', width: 180, height: 180 }} className="flex-center">
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(getQRContent(currentBatch))}`}
                    alt="Traceability QR Code"
                    style={{ width: 160, height: 160, display: 'block', opacity: isScanning ? 0.25 : 1, transition: 'opacity 0.3s' }}
                  />
                  {isScanning && (
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(11, 15, 25, 0.75)'
                    }}>
                      <div className="dot-pulse" style={{ marginBottom: 10 }}></div>
                      <div style={{ fontSize: '0.85rem', color: '#10b981', fontWeight: 'bold', letterSpacing: '0.05em' }}>DECODING PAYLOAD...</div>
                      {/* Laser Line */}
                      <div style={{
                        position: 'absolute',
                        left: 0,
                        width: '100%',
                        height: '3px',
                        background: '#10b981',
                        boxShadow: '0 0 10px #10b981',
                        animation: 'scan-laser 1.2s infinite ease-in-out'
                      }}></div>
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%', alignItems: 'center' }}>
                  <button 
                    onClick={handleScanQRCode} 
                    className="btn btn-primary"
                    disabled={isScanning}
                    style={{ width: '220px', height: '40px', fontWeight: 600 }}
                  >
                    <QrCode size={16} /> {isScanning ? 'Scanning...' : 'Scan Crate QR Code'}
                  </button>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Batch Reference:</strong> <code>{currentBatch.id}</code>
                  </div>
                </div>
              </div>

              {/* Right Column: Scanned Journey History */}
              <div className="card card-glowing-green" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h2 style={{ fontSize: '1.2rem', marginBottom: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Shield size={18} style={{ color: 'var(--primary)' }} /> Scanned Farm-to-Market Ledger
                  </h2>

                  {scannedBatch ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <div className="step-card active">
                        <span className="step-number">1</span>
                        <div style={{ fontWeight: 'bold', fontSize: '0.88rem' }}>Farm Registration & Origin</div>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                          Registered by <strong>{scannedBatch.farmerName}</strong> on {scannedBatch.harvestDate}. Harvested from {scannedBatch.storageLoc}.
                        </p>
                      </div>

                      <div className="step-card active">
                        <span className="step-number">2</span>
                        <div style={{ fontWeight: 'bold', fontSize: '0.88rem' }}>Storage Environmental Log</div>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                          Avg storage temp: <strong>{scannedBatch.temp}°C</strong>. Avg humidity: <strong>{scannedBatch.humidity}%</strong>. Spoilage risk at dispatch: <strong>{scannedBatch.spoilageRisk}%</strong>.
                        </p>
                      </div>

                      <div className={`step-card ${scannedBatch.shipmentStatus !== 'In Storage' ? 'active' : ''}`}>
                        <span className="step-number">3</span>
                        <div style={{ fontWeight: 'bold', fontSize: '0.88rem' }}>Transit & Route Audit</div>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                          Transport Route: <strong>{scannedBatch.routeChosen}</strong>. Delay reported: <strong>{scannedBatch.delayReported ? "YES" : "NO"}</strong>.
                        </p>
                      </div>

                      <div className={`step-card ${scannedBatch.shipmentStatus === 'Delivered' ? 'active' : ''}`}>
                        <span className="step-number">4</span>
                        <div style={{ fontWeight: 'bold', fontSize: '0.88rem' }}>Mandi Quality Verification</div>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                          Expected selling grade: <strong>{scannedBatch.freshness > 75 ? 'Grade A (Premium)' : scannedBatch.freshness > 50 ? 'Grade B (Standard)' : 'Grade C (Low Value)'}</strong>. Freshness Rating: <strong>{scannedBatch.freshness}%</strong>.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex-center" style={{ flexDirection: 'column', padding: '50px 20px', textAlign: 'center', minHeight: '260px' }}>
                      <QrCode size={40} style={{ color: 'var(--text-muted)', marginBottom: 15, opacity: 0.4 }} />
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', maxWidth: '320px', margin: 0 }}>
                        Crate QR Code not scanned yet. Click <strong>Scan Crate QR Code</strong> on the left panel to trigger the sensor scanner and view decoded results.
                      </p>
                    </div>
                  )}
                </div>

                {scannedBatch && (
                  <div style={{ borderTop: '1px solid var(--border-color)', marginTop: 15, paddingTop: 15 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Transporter Trust Score:
                      </span>
                      <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>
                        {scannedBatch.transporterScore}/100 (Decoded Ledger)
                      </span>
                    </div>
                    {/* Decoded raw JSON print */}
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 4, textTransform: 'uppercase', fontWeight: 600 }}>Raw Scanned Blockchain JSON Payload</div>
                      <pre style={{
                        background: 'var(--bg-input)',
                        padding: 10,
                        borderRadius: 6,
                        border: '1px solid var(--border-color)',
                        fontSize: '0.7rem',
                        fontFamily: 'monospace',
                        color: 'var(--primary)',
                        maxHeight: '100px',
                        overflowY: 'auto',
                        margin: 0
                      }}>
                        {getQRContent(scannedBatch)}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

      {/* Floating AgriBot AI Chat Widget */}
      <div style={{ position: 'fixed', bottom: 30, right: 30, zIndex: 9999 }}>
        {/* Pulse button */}
        <button 
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="flex-center"
          style={{
            width: 56,
            height: 56,
            borderRadius: '50%',
            background: 'var(--secondary)',
            border: 'none',
            boxShadow: '0 4px 25px rgba(16, 185, 129, 0.45)',
            cursor: 'pointer',
            color: '#fff',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            position: 'relative'
          }}
          title="AgriBot AI Assistant"
        >
          <MessageSquare size={24} style={{ color: '#fff' }} />
          <span style={{ position: 'absolute', top: 2, right: 2, width: 12, height: 12, borderRadius: '50%', background: '#10b981', border: '2px solid #0f172a', animation: 'pulse 2s infinite' }}></span>
        </button>

        {isChatOpen && (
          <div 
            className="glass-panel"
            style={{
              position: 'absolute',
              bottom: 70,
              right: 0,
              width: 360,
              height: 520,
              borderRadius: 16,
              border: '1px solid var(--border-color)',
              boxShadow: '0 12px 40px rgba(0,0,0,0.6)',
              background: 'rgba(15, 23, 42, 0.98)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              animation: 'slide-up 0.25s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
          >
            {/* Header */}
            <div 
              className="flex-between" 
              style={{ 
                padding: '14px 18px', 
                background: 'rgba(255,255,255,0.03)', 
                borderBottom: '1px solid var(--border-color)' 
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MessageSquare size={18} style={{ color: 'var(--secondary)' }} />
                <span style={{ fontWeight: 700, fontSize: '0.92rem', color: '#fff' }}>AgriBot AI Assistant</span>
                <span className="badge badge-success" style={{ fontSize: '0.65rem', padding: '2px 6px' }}>Online</span>
              </div>
              <button 
                onClick={() => setIsChatOpen(false)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1.3rem', padding: 0 }}
              >
                &times;
              </button>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: 15, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {chatbotMessages.map((msg, index) => (
                <div 
                  key={index}
                  style={{
                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '85%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start'
                  }}
                >
                  <div 
                    style={{
                      background: msg.sender === 'user' ? 'var(--primary)' : '#1e293b',
                      color: '#fff',
                      padding: '10px 14px',
                      borderRadius: msg.sender === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                      fontSize: '0.85rem',
                      lineHeight: '1.4',
                      border: msg.sender === 'user' ? 'none' : '1px solid var(--border-color)',
                      whiteSpace: 'pre-line'
                    }}
                  >
                    {msg.text}
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4, fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    <span>{msg.timestamp}</span>
                    {isMsgKbSavable(msg) && (
                      <button 
                        onClick={() => handleSaveToKb(msg)}
                        style={{ background: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer', padding: 0, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 2 }}
                      >
                        📥 Save to KB
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div style={{ alignSelf: 'flex-start', display: 'flex', gap: 6, padding: '8px 12px', background: '#1e293b', borderRadius: 8, border: '1px solid var(--border-color)' }}>
                  <span className="dot-pulse" style={{ width: 6, height: 6 }}></span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>AI searching web...</span>
                </div>
              )}
            </div>

            {/* Suggested Quick Queries */}
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', padding: '6px 12px', background: 'rgba(0,0,0,0.2)', overflowX: 'auto', whiteSpace: 'nowrap' }}>
              <button onClick={() => handleChatbotSend("Tomato market prices today")} className="btn btn-outline btn-sm" style={{ padding: '2px 6px', fontSize: '0.7rem', borderRadius: 12 }}>🍅 Prices</button>
              <button onClick={() => handleChatbotSend("Best storage temp for Apple")} className="btn btn-outline btn-sm" style={{ padding: '2px 6px', fontSize: '0.7rem', borderRadius: 12 }}>🍎 Apple</button>
              <button onClick={() => handleChatbotSend("How to prevent potato sprouting")} className="btn btn-outline btn-sm" style={{ padding: '2px 6px', fontSize: '0.7rem', borderRadius: 12 }}>🥔 Potato</button>
              <button onClick={() => handleChatbotSend("Coriander moisture control")} className="btn btn-outline btn-sm" style={{ padding: '2px 6px', fontSize: '0.7rem', borderRadius: 12 }}>🌿 Coriander</button>
            </div>

            {/* Form Input */}
            <form 
              onSubmit={(e) => { e.preventDefault(); handleChatbotSend(); }}
              style={{ display: 'flex', gap: 8, padding: 12, borderTop: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.02)' }}
            >
              <input 
                type="text" 
                value={chatInput} 
                onChange={(e) => setChatInput(e.target.value)} 
                placeholder="Ask anything (prices, weather, storage)..."
                className="form-control"
                style={{ flex: 1, height: '36px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: 4, padding: '0 10px', fontSize: '0.8rem' }}
              />
              <button type="submit" className="btn btn-primary" style={{ height: '36px', padding: '0 12px', fontSize: '0.8rem' }}>
                Send
              </button>
            </form>
          </div>
        )}
      </div>
    </main>

      {/* Footer Panel */}
      <footer>
        <p>© 2025–26 AgriFlow 360 v2.0</p>
      </footer>
    </div>
  );
}
