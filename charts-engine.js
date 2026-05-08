/* ═══════════════════════════════════════
   CHARTS & DATA ENGINE
   Handles LocalStorage and Chart.js rendering
═══════════════════════════════════════ */

let uithaChartInstance = null;

// Save current calculated UITHA state to LocalStorage
function saveDailyRecord() {
  const spo2 = document.getElementById('cSpo2D').textContent;
  const hrv = document.getElementById('cHrvD').textContent.replace(' ms', '');
  const cri = document.getElementById('cCRI').textContent;
  const uitha = document.getElementById('cUITHA').textContent.replace('%', '');
  const zonaText = document.getElementById('cZONA').textContent;
  const zonaCode = zonaText.includes('VERDE') ? 'Verde' : zonaText.includes('AMARILLO') ? 'Amarillo' : 'Rojo';
  
  const today = new Date();
  const dateStr = today.toISOString().split('T')[0]; // YYYY-MM-DD
  
  const record = {
    date: dateStr,
    spo2: parseFloat(spo2),
    hrv: parseFloat(hrv),
    cri: parseFloat(cri),
    uitha: parseFloat(uitha),
    zona: zonaCode
  };

  // Get existing records
  let history = JSON.parse(localStorage.getItem('codiceHistory')) || [];
  
  // Check if today already exists, if so overwrite
  const existingIndex = history.findIndex(r => r.date === dateStr);
  if (existingIndex >= 0) {
    history[existingIndex] = record;
  } else {
    history.push(record);
  }
  
  // Save to localStorage
  localStorage.setItem('codiceHistory', JSON.stringify(history));

  // Show success message
  const msg = document.getElementById('saveMsg');
  msg.style.display = 'block';
  setTimeout(() => { msg.style.display = 'none'; }, 3000);

  // Update chart if it's currently rendered
  renderCharts();
}

function clearHistory() {
  if (confirm("¿Estás seguro de borrar todo tu historial biométrico? Esta acción no se puede deshacer.")) {
    localStorage.removeItem('codiceHistory');
    renderCharts();
  }
}

function renderCharts() {
  const history = JSON.parse(localStorage.getItem('codiceHistory')) || [];
  
  // Sort by date just in case
  history.sort((a, b) => new Date(a.date) - new Date(b.date));

  // Keep only last 14 days for the chart
  const recentHistory = history.slice(-14);

  const dates = recentHistory.map(r => r.date.substring(5)); // Show MM-DD
  const uithaData = recentHistory.map(r => r.uitha);
  const hrvData = recentHistory.map(r => r.hrv);

  // Populate Table
  const tbody = document.getElementById('historyBody');
  if (tbody) {
    if (history.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">No hay registros guardados.</td></tr>';
    } else {
      tbody.innerHTML = history.slice().reverse().map(r => {
        let zColor = r.zona === 'Verde' ? 'var(--green-pale)' : r.zona === 'Amarillo' ? '#e0a040' : '#e05848';
        return `<tr>
          <td>${r.date}</td>
          <td>${r.spo2}%</td>
          <td>${r.hrv}</td>
          <td>${r.cri}</td>
          <td style="color:var(--gold-light); font-weight:bold;">${r.uitha}%</td>
          <td style="color:${zColor}; font-weight:bold;">${r.zona}</td>
        </tr>`;
      }).join('');
    }
  }

  // Render Chart
  const ctx = document.getElementById('uithaChart');
  if (!ctx) return;

  if (uithaChartInstance) {
    uithaChartInstance.destroy();
  }

  uithaChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: dates.length > 0 ? dates : ['Sin Datos'],
      datasets: [
        {
          label: 'UITHA (%)',
          data: uithaData.length > 0 ? uithaData : [0],
          borderColor: '#d4af37',
          backgroundColor: 'rgba(212, 175, 55, 0.1)',
          borderWidth: 3,
          pointBackgroundColor: '#d4af37',
          pointBorderColor: '#fff',
          pointRadius: 5,
          tension: 0.4,
          fill: true,
          yAxisID: 'y'
        },
        {
          label: 'HRV (ms)',
          data: hrvData.length > 0 ? hrvData : [0],
          borderColor: '#7db896',
          backgroundColor: 'transparent',
          borderWidth: 2,
          borderDash: [5, 5],
          pointBackgroundColor: '#7db896',
          pointRadius: 4,
          tension: 0.4,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false,
      },
      plugins: {
        legend: {
          labels: {
            color: '#a0b0cc',
            font: { family: "'Space Mono', monospace", size: 10 }
          }
        },
        tooltip: {
          backgroundColor: 'rgba(10, 15, 25, 0.9)',
          titleColor: '#d4af37',
          bodyColor: '#fff',
          borderColor: 'rgba(212, 175, 55, 0.3)',
          borderWidth: 1,
          padding: 12,
          font: { family: "'Space Mono', monospace" }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          ticks: { color: '#88a0b4', font: { family: "'Space Mono', monospace", size: 10 } }
        },
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          ticks: { color: '#d4af37', font: { family: "'Space Mono', monospace", size: 10 } },
          title: { display: true, text: 'UITHA (%)', color: '#d4af37', font: { size: 10 } }
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          grid: { drawOnChartArea: false },
          ticks: { color: '#7db896', font: { family: "'Space Mono', monospace", size: 10 } },
          title: { display: true, text: 'HRV (ms)', color: '#7db896', font: { size: 10 } }
        }
      }
    }
  });
}

// Ensure charts are rendered when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  renderCharts();
});
