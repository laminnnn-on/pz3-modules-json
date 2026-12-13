export async function getUsers() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');

    if (!response.ok) {
      throw new Error(`Помилка HTTP: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof TypeError) {
      console.error('Мережева помилка:', error.message);
    } else if (error instanceof SyntaxError) {
      console.error('Помилка парсингу JSON:', error.message);
    } else {
      console.error('Інша помилка:', error.message);
    }
    throw error;
  }
}
