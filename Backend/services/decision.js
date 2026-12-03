function getDecision(data) {
  let irrigation = "OFF";
  let reason = "";

  if (data.rainfall > 5) {
    irrigation = "OFF";
    reason = "Rain detected";
  } 
  else if (data.soilMoisture < 30) {
    irrigation = "ON";
    reason = "Low soil moisture";
  } 
  else if (data.temperature > 32 && data.humidity < 50) {
    irrigation = "ON";
    reason = "Hot and dry conditions";
  }

  return { irrigation, reason };
}

module.exports = getDecision;