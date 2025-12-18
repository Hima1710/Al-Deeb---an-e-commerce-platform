const fetch = require('node-fetch');

async function seed() {
  try {
    const response = await fetch('http://localhost:4000/api/seed', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Error seeding:', error);
  }
}

seed();
