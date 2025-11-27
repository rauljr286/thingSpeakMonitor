const CHANNEL_ID = "3174230";
const READ_API = "XVXQHLPJW2PCMM15";

const URL = `https://api.thingspeak.com/channels/${CHANNEL_ID}/feeds.json?api_key=${READ_API}&results=50`;

// Gauges
let tempGauge = new JustGage({
  id: "tempGauge",
  value: 0,
  min: 0,
  max: 50,
  title: "Temp (°C)"
});

let humGauge = new JustGage({
  id: "humGauge",
  value: 0,
  min: 0,
  max: 100,
  title: "Humidity (%)"
});

fetch(URL)
  .then(res => res.json())
  .then(data => {
    const temps = data.feeds.map(x => parseFloat(x.field1));
    const hums = data.feeds.map(x => parseFloat(x.field2));
    const time = data.feeds.map(x => x.created_at);

    const latestTemp = temps[temps.length - 1];
    const latestHum = hums[hums.length - 1];

    // Update Gauges
    tempGauge.refresh(latestTemp);
    humGauge.refresh(latestHum);

    // Line Charts
    createTempChart(time, temps);
    createHumChart(time, hums);
  });

// Temperature Line Chart
function createTempChart(labels, temps) {
  new Chart(document.getElementById("tempChart"), {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: "Temperature (°C)",
        data: temps,
        borderWidth: 2,
        borderColor: "red"
      }]
    }
  });
}

// Humidity Line Chart
function createHumChart(labels, hums) {
  new Chart(document.getElementById("humChart"), {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: "Humidity (%)",
        data: hums,
        borderWidth: 2,
        borderColor: "blue"
      }]
    }
  });
}
