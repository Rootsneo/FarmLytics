const generateSensorData = require("../services/simulator");
const getDecision = require("../services/decision");

let latestData = {};

setInterval(() => {
  const data = generateSensorData();
  const decision = getDecision(data);

  latestData = { ...data, ...decision };
}, 5000);

exports.getSensorData = (req, res) => {
  res.json(latestData);
};