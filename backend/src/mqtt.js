const mqtt = require('mqtt');

const mqttUrl = process.env.MQTT_URL || 'mqtt://mqtt:1883';
const client = mqtt.connect(mqttUrl);
const sseClients = new Set();
const topics = ['shipments/created', 'shipments/updated'];
const topicToEvent = {
  'shipments/created': 'shipment_created',
  'shipments/updated': 'shipment_updated',
};

function publish(topic, payload) {
  const message = JSON.stringify(payload);
  client.publish(topic, message);
}

function addSseClient(res) {
  sseClients.add(res);
}

function removeSseClient(res) {
  sseClients.delete(res);
}

function broadcast(event, payload) {
  const data = JSON.stringify(payload);
  for (const res of sseClients) {
    if (res.writableEnded) {
      sseClients.delete(res);
      continue;
    }
    res.write(`event: ${event}\n`);
    res.write(`data: ${data}\n\n`);
  }
}

client.on('connect', () => {
  client.subscribe(topics, (err) => {
    if (err) {
      console.error('MQTT subscribe error:', err);
    }
  });
});

client.on('message', (topic, message) => {
  const event = topicToEvent[topic];
  if (!event) {
    return;
  }

  let payload;
  try {
    payload = JSON.parse(message.toString());
  } catch (err) {
    payload = { raw: message.toString() };
  }

  broadcast(event, payload);
});

module.exports = { publish, client, addSseClient, removeSseClient };
