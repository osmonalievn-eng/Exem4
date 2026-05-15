const url = 'https://jsonplaceholder.typicode.com/todos/1';

fetch(url)
  .then(response => {
    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`);
    }
    
    return response.json();
  })
  .then(data => {
    console.log('Успешно выполнено:', data);
  })
  .catch(error => {
    console.error('ОШИБКА. Причина ошибки:', error.message);
  });