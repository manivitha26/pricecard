document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  if (window.lucide) { lucide.createIcons(); }

  // Initial Bin Dataset with Coordinates
  let binsData = [
    { id: "BIN-101", zone: "Downtown Core", fill: 94, lat: 40.7135, lng: -74.0080, lastUpdated: "Just now" },
    { id: "BIN-102", zone: "Downtown Core", fill: 42, lat: 40.7100, lng: -74.0020, lastUpdated: "3 mins ago" },
    { id: "BIN-103", zone: "North Sector", fill: 76, lat: 40.7250, lng: -74.0050, lastUpdated: "1 min ago" },
    { id: "BIN-104", zone: "Industrial Park", fill: 91, lat: 40.7180, lng: -74.0120, lastUpdated: "Just now" },
    { id: "BIN-105", zone: "Industrial Park", fill: 28, lat: 40.7020, lng: -74.0150, lastUpdated: "8 mins ago" },
    { id: "BIN-106", zone: "North Sector", fill: 84, lat: 40.7050, lng: -73.9980, lastUpdated: "2 mins ago" }
  ];

  // Initialize Leaflet Map
  const map = L.map('map', { zoomControl: false }).setView([40.7128, -74.0060], 13);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    maxZoom: 19,
    attribution: '&copy; CARTO'
  }).addTo(map);

  let mapMarkers = [];
  let routePolyline = null;

  function updateMap() {
    mapMarkers.forEach(marker => map.removeLayer(marker));
    if (routePolyline) map.removeLayer(routePolyline);
    mapMarkers = [];

    const criticalCoords = [];

    binsData.forEach(bin => {
      const color = bin.fill >= 90 ? '#ef4444' : bin.fill >= 70 ? '#f59e0b' : '#10b981';
      
      const marker = L.circleMarker([bin.lat, bin.lng], {
        radius: 8,
        fillColor: color,
        color: '#080c14',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.9
      }).addTo(map).bindPopup(`
        <div style="padding: 4px;">
          <strong style="color: #fff; font-size: 13px;">${bin.id}</strong><br/>
          <span style="color: #94a3b8; font-size: 11px;">${bin.zone}</span><br/>
          <span style="color: ${color}; font-weight: bold; font-size: 12px;">Fill Level: ${bin.fill}%</span>
        </div>
      `);

      mapMarkers.push(marker);

      if (bin.fill >= 90) {
        criticalCoords.push([bin.lat, bin.lng]);
      }
    });

    // Draw collection path between critical bins
    if (criticalCoords.length > 1) {
      routePolyline = L.polyline(criticalCoords, {
        color: '#06b6d4',
        weight: 3,
        opacity: 0.8,
        dashArray: '6, 8'
      }).addTo(map);
    }
  }

  // Setup Chart.js
  Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
  Chart.defaults.color = '#64748b';

  const barCtx = document.getElementById('barChart').getContext('2d');
  const barChart = new Chart(barCtx, {
    type: 'bar',
    data: {
      labels: ['Downtown Core', 'North Sector', 'Industrial Park'],
      datasets: [{
        label: 'Avg Fill Level (%)',
        data: [68, 80, 60],
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 200);
          gradient.addColorStop(0, '#10b981');
          gradient.addColorStop(1, '#059669');
          return gradient;
        },
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { min: 0, max: 100, grid: { color: 'rgba(51, 65, 85, 0.3)' }, ticks: { color: '#64748b' } },
        x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
      }
    }
  });

  const doughnutCtx = document.getElementById('doughnutChart').getContext('2d');
  new Chart(doughnutCtx, {
    type: 'doughnut',
    data: {
      labels: ['Organic', 'Plastic', 'Paper', 'Glass & Metal'],
      datasets: [{
        data: [40, 25, 20, 15],
        backgroundColor: ['#10b981', '#06b6d4', '#f59e0b', '#8b5cf6'],
        borderWidth: 4,
        borderColor: '#0f1422'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%',
      plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8', font: { size: 11 } } } }
    }
  });

  // Table and KPI Render Engine
  const tableBody = document.getElementById('binTableBody');
  const statusFilter = document.getElementById('statusFilter');
  const kpiCritical = document.getElementById('kpi-critical');
  const kpiTotal = document.getElementById('kpi-total');
  const kpiAvg = document.getElementById('kpi-avg');

  function renderDashboard() {
    const filter = statusFilter.value;
    tableBody.innerHTML = '';
    let criticalCount = 0;
    let totalFill = 0;

    binsData.forEach(bin => {
      totalFill += bin.fill;
      let status = 'NORMAL';
      let statusBadge = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      let progressColor = 'bg-gradient-to-r from-emerald-500 to-teal-400';

      if (bin.fill >= 90) {
        status = 'CRITICAL';
        statusBadge = 'bg-red-500/10 text-red-400 border-red-500/20';
        progressColor = 'bg-gradient-to-r from-red-500 to-rose-400';
        criticalCount++;
      } else if (bin.fill >= 70) {
        status = 'WARNING';
        statusBadge = 'bg-amber-500/10 text-amber-400 border-amber-500/20';
        progressColor = 'bg-gradient-to-r from-amber-500 to-yellow-400';
      }

      if (filter !== 'ALL' && filter !== status) return;

      const row = `
        <tr class="hover:bg-slate-800/30 transition-colors">
          <td class="p-3.5 font-semibold text-white flex items-center gap-2">
            <span class="w-1.5 h-1.5 rounded-full ${bin.fill >= 90 ? 'bg-red-400' : 'bg-emerald-400'}"></span>
            ${bin.id}
          </td>
          <td class="p-3.5 text-slate-300 font-medium">${bin.zone}</td>
          <td class="p-3.5">
            <div class="flex items-center gap-3">
              <span class="w-9 font-bold text-slate-200">${bin.fill}%</span>
              <div class="w-28 bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                <div class="h-full fill-bar-transition ${progressColor}" style="width: ${bin.fill}%"></div>
              </div>
            </div>
          </td>
          <td class="p-3.5">
            <span class="px-2.5 py-1 rounded-full text-[10px] font-bold border tracking-wider ${statusBadge}">${status}</span>
          </td>
          <td class="p-3.5 text-slate-400 text-xs">${bin.lastUpdated}</td>
        </tr>
      `;
      tableBody.innerHTML += row;
    });

    // Update KPI UI
    kpiCritical.innerText = criticalCount;
    kpiTotal.innerText = binsData.length;
    kpiAvg.innerText = Math.round(totalFill / binsData.length) + '%';
  }

  // Real-Time Sensor Pulse Simulation
  function triggerPulse() {
    binsData.forEach(bin => {
      const delta = Math.floor(Math.random() * 16) - 5;
      bin.fill = Math.min(100, Math.max(0, bin.fill + delta));
      bin.lastUpdated = "Just now";
    });

    // Update Sector Averages in Chart
    const sectorTotals = { "Downtown Core": [], "North Sector": [], "Industrial Park": [] };
    binsData.forEach(b => sectorTotals[b.zone] && sectorTotals[b.zone].push(b.fill));
    
    barChart.data.datasets[0].data = [
      Math.round(sectorTotals["Downtown Core"].reduce((a,b)=>a+b,0)/sectorTotals["Downtown Core"].length),
      Math.round(sectorTotals["North Sector"].reduce((a,b)=>a+b,0)/sectorTotals["North Sector"].length),
      Math.round(sectorTotals["Industrial Park"].reduce((a,b)=>a+b,0)/sectorTotals["Industrial Park"].length)
    ];
    barChart.update();

    renderDashboard();
    updateMap();
  }

  // Export Table Data to CSV
  document.getElementById('export-btn').addEventListener('click', () => {
    let csvContent = "data:text/csv;charset=utf-8,Bin ID,Zone,Fill Level (%),Last Ping\n";
    binsData.forEach(b => {
      csvContent += `${b.id},${b.zone},${b.fill},${b.lastUpdated}\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `waste_management_telemetry_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

  // Listeners
  document.getElementById('sim-btn').addEventListener('click', triggerPulse);
  statusFilter.addEventListener('change', renderDashboard);

  // Auto-pulse sensors every 5 seconds
  setInterval(triggerPulse, 5000);

  // Initial Load
  renderDashboard();
  updateMap();
});