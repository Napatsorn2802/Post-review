const res = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ username: 'nat2', password: '1234' }),
});

const text = await res.text();
console.log('status', res.status);
console.log(text);
