const mqtt = require('mqtt');

const mqttUrl = process.env.MQTT_URL || 'mqtt://mqtt:1883';
const client = mqtt.connect(mqttUrl);

function publish(topic, payload) {
  const message = JSON.stringify(payload);
  client.publish(topic, message);
}

module.exports = { publish };
