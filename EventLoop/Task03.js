console.log(1);

setTimeout(function timeout() {
    console.log('Таймаут1');
}, 0);

new Promise(function (resolve, reject) {
    console.log('Промис');
    setTimeout(() => {
        console.log(777);
        resolve();
    }, 0);
})
    .then(() => {
        console.log('результат1');
    })
    .then(() => {
        console.log('результат2');
    });

console.log(4);

setTimeout(() => {
    console.log('Таймаут2');
}, 0);
