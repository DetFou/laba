'use strict';

const source = 'https://raw.githubusercontent.com/RFUNN/JSON_Data/main/climate.json';
const defaultCityId = 1;
const months = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];
const shortMonths = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];

const citySelect = document.getElementById('city');
const status = document.getElementById('status');
const results = document.getElementById('results');
const locationTitle = document.getElementById('location');
const tableBody = document.getElementById('temperatures');
const canvas = document.getElementById('temperature');
let chart;

function showCity(city) {
  const values = city.monthlyAvg;
  const rows = values.map(({ high, low }, index) => {
    const row = document.createElement('tr');
    const month = document.createElement('th');
    month.scope = 'row';
    month.textContent = months[index];
    row.append(month);
    row.insertCell().textContent = high;
    row.insertCell().textContent = low;
    return row;
  });

  locationTitle.textContent = `${city.city}, ${city.country}`;
  tableBody.replaceChildren(...rows);
  results.hidden = false;

  if (chart) {
    chart.data.datasets[0].data = values.map(month => month.high);
    chart.data.datasets[1].data = values.map(month => month.low);
    chart.update();
    return;
  }

  chart = new Chart(canvas, {
    type: 'line',
    data: {
      labels: shortMonths,
      datasets: [
        {
          label: 'Максимальная',
          data: values.map(month => month.high),
          borderColor: '#b92d32',
          backgroundColor: '#b92d32',
        },
        {
          label: 'Минимальная',
          data: values.map(month => month.low),
          borderColor: '#215aba',
          backgroundColor: '#215aba',
        },
      ],
    },
    options: {
      animation: false,
      color: '#000',
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      scales: { y: { title: { display: true, text: 'Температура, °C' } } },
      plugins: {
        tooltip: {
          backgroundColor: '#f5f5f5',
          titleColor: '#000',
          bodyColor: '#000',
          callbacks: { title: items => months[items[0].dataIndex] },
        },
      },
    },
  });
}

async function loadCities() {
  try {
    const response = await fetch(source);
    if (!response.ok) {
      throw new Error(`GitHub вернул HTTP ${response.status}`);
    }

    const cities = await response.json();
    const defaultCity = cities.find(city => city.id === defaultCityId);
    if (!defaultCity) {
      throw new Error(`Город с ID ${defaultCityId} отсутствует в данных`);
    }

    for (const city of cities) {
      citySelect.add(new Option(`${city.id} — ${city.city}`, city.id));
    }
    citySelect.value = String(defaultCityId);
    showCity(defaultCity);
    citySelect.addEventListener('change', () => {
      showCity(cities.find(city => city.id === Number(citySelect.value)));
    });
    citySelect.disabled = false;
    status.hidden = true;
  } catch (error) {
    results.hidden = true;
    status.textContent = 'Не удалось загрузить данные или построить график. Проверьте подключение и обновите страницу.';
    console.error(error);
  }
}

loadCities();
