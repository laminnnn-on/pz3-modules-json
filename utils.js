export function filterUsersByCity(users, city) {
  return users.filter(user => user.address.city === city);
}

export function sortUsersByName(users) {
  return [...users].sort((a, b) => a.name.localeCompare(b.name));
}

export function displayUserInfo(user) {
  return `Ім'я: ${user.name} | Username: ${user.username} | Email: ${user.email} | Місто: ${user.address.city}`;
}
