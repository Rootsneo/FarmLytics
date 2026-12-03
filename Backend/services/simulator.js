let soilMoisture = 30;

function generateSensorData() {
  soilMoisture -= Math.random() * 2;

  let rainfall = Math.random() < 0.2 ? Math.random() * 20 : 0;

  if (rainfall > 0) {
    soilMoisture += rainfall * 0.5;
  }

  soilMoisture = Math.max(0, Math.min(100, soilMoisture));

  return {
    soilMoisture: parseFloat(soilMoisture.toFixed(2)),
    temperature: parseFloat((25 + Math.random() * 10).toFixed(2)),
    humidity: parseFloat((50 + Math.random() * 30).toFixed(2)),
    lightIntensity: Math.floor(Math.random() * 1000),
    rainfall: parseFloat(rainfall.toFixed(2)),
    timestamp: new Date()
  };
}

module.exports = generateSensorData;