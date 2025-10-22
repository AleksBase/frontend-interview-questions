// =================
const fetchRetry = async (url, retryCount = 5) => {
    try {
        const data = await fetch(url);
        return await data.json();
    } catch (err) {
        retryCount--;

        if (retryCount === 0) {
            console.log('Ошибка получения данных');
        } else {
            fetchRetry(url, retryCount);
        }
    }
};

fetchRetry('/', 10);
