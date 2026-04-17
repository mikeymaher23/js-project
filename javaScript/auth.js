function login() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  if (!username || !password) {
    alert('Please fill in all fields');
    return;
  }

  const users = JSON.parse(localStorage.getItem('users')) || [];
  const user = users.find(u => u.username === username && u.password === password);

  if (user) {
    localStorage.setItem('loggedIn', 'true');
    localStorage.setItem('username', username);
    localStorage.setItem('firstName', user.firstName || '');
    localStorage.setItem('lastName', user.lastName || '');
    try {
      window.location.href = 'index.html';
    } catch (e) {
      console.error('Login redirection failed:', e);
    }
  } else {
    alert('Invalid username or password');
  }
}

function register() {
  const firstName = document.getElementById('firstName').value;
  const lastName = document.getElementById('lastName').value;
  const username = document.getElementById('username').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  if (!firstName || !lastName || !username || !email || !password) {
    alert('Please fill in all fields');
    return;
  }

  const users = JSON.parse(localStorage.getItem('users')) || [];
  if (users.find(u => u.username === username)) {
    alert('Username already exists');
    return;
  }

  users.push({ firstName, lastName, username, email, password });
  localStorage.setItem('users', JSON.stringify(users));
  localStorage.setItem('loggedIn', 'true');
  localStorage.setItem('username', username);
  localStorage.setItem('firstName', firstName);
  localStorage.setItem('lastName', lastName);
  try {
    window.location.href = 'index.html';
  } catch (e) {
    console.error('Registration redirection failed:', e);
  }
}