// AbortController
const controller = new AbortController();
const signal = controller.signal;

async function fetchData(url) {
    try {
        const response = await fetch(url, {signal});
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        console.log(data);
    } catch (error) {
        if (error.name === 'AbortError') {
            console.log('Запрос был прерван');
        } else {
            console.error('Произошла ошибка:', error);
        }
    }
}

fetchData('https://jsonplaceholder.typicode.com/posts').then(console.log).catch(console.log);

setTimeout(() => {
    controller.abort();
}, 2000);
