import { getUsers } from './api.js';
import { filterUsersByCity, sortUsersByName, displayUserInfo } from './utils.js';

async function init() {
  const resultDiv = document.getElementById('result');

  try {
    console.log('Завантаження даних...');
    const users = await getUsers();
    console.log('Отримано користувачів:', users.length);

    // Фільтрація за містом South Elvis
    const filtered = filterUsersByCity(users, 'South Elvis');
    console.log('Після фільтрації:', filtered.length);

    const sorted = sortUsersByName(filtered);
    console.log('Відсортований результат:', sorted);

    if (sorted.length === 0) {
      resultDiv.innerHTML = '<p>Користувачів з таким містом не знайдено.</p>';
      return;
    }

    let html = '';
    sorted.forEach(user => {
      html += `
        <div class="user">
          <strong>${user.name}</strong><br>
          Username: ${user.username}<br>
          Email: ${user.email}<br>
          Місто: ${user.address.city}
        </div>
      `;
      console.log(displayUserInfo(user));
    });

    html += `<p class="count">Знайдено користувачів: ${sorted.length}</p>`;
    resultDiv.innerHTML = html;

  } catch (error) {
    resultDiv.innerHTML = `<p class="error">Помилка: ${error.message}</p>`;
  }
}

init();
