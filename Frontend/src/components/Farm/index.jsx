import React, { useState, useEffect } from 'react';
import { 
  Droplets, Thermometer, Sun, CloudRain, 
  Power, PowerOff, Activity, AlertCircle 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from "../Sidebar";
import './index.css';

const MyFarm = () => {
  const [data, setData] = useState({
    soilMoisture: 0,
    temperature: 0,
    humidity: 0,
    lightIntensity: 0,
    rainfall: 0,
    irrigation: "OFF",
    reason: "Initializing sensors..."
  });

  // Real-time sensor data polling
  useEffect(() => {
    const fetchData = () => {
      fetch("http://localhost:5000/api/sensor-data")
        .then(res => res.json())
        .then(setData)
        .catch(err => console.error("Sensor fetch error:", err));
    };

    fetchData(); // Initial fetch
    const interval = setInterval(fetchData, 3000); // Poll every 3 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-container farm-bg">
      <Sidebar />
      <div className="home-content">
        <header className="farm-header">
          <div>
            <h1 className="main-heading">Farm Monitoring</h1>
            <p className="sub-text">Real-time telemetry from your automated irrigation system.</p>
          </div>
          <div className="live-status">
            <span className="pulse-icon"></span>
            Live Updates
          </div>
        </header>

        {/* Primary Status Card (Irrigation Control) */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="irrigation-hero-card"
        >
          <div className="irrigation-info">
            <div className="status-label">System Status</div>
            <h2>
              Irrigation: 
              <span className={data.irrigation === "ON" ? "text-on" : "text-off"}>
                 {data.irrigation}
              </span>
            </h2>
            <p className="reason-text">
              <AlertCircle size={16} /> {data.reason}
            </p>
          </div>
          <div className="irrigation-visual">
            {data.irrigation === "ON" ? (
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }}>
                <Power size={60} color="#10b981" />
              </motion.div>
            ) : (
              <PowerOff size={60} color="#94a3b8" />
            )}
          </div>
        </motion.div>

        {/* Sensor Data Grid */}
        <div className="sensor-grid">
          <StatCard 
            icon={<Droplets size={24} />} 
            label="Soil Moisture" 
            value={`${data.soilMoisture}%`} 
            color="blue" 
          />
          <StatCard 
            icon={<Thermometer size={24} />} 
            label="Ambient Temp" 
            value={`${data.temperature}°C`} 
            color="orange" 
          />
          <StatCard 
            icon={<Activity size={24} />} 
            label="Humidity" 
            value={`${data.humidity}%`} 
            color="green" 
          />
          <StatCard 
            icon={<Sun size={24} />} 
            label="Light Intensity" 
            value={data.lightIntensity} 
            color="yellow" 
          />
          <StatCard 
            icon={<CloudRain size={24} />} 
            label="Rainfall" 
            value={`${data.rainfall} mm`} 
            color="indigo" 
          />
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, color }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className={`sensor-card ${color}`}
  >
    <div className="icon-box">{icon}</div>
    <div className="sensor-details">
      <span>{label}</span>
      <h3>{value}</h3>
    </div>
  </motion.div>
);

export default MyFarm;