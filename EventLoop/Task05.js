setTimeout(() => console.log('setTimeout1'), 0);

new Promise((resolve, reject) => {
    console.log('Promise1');
    resolve();
    console.log('Promise2');
}).then(() => console.log('Promise3'));

Promise.resolve().then(() => setTimeout(() => console.log('setTimeout2'), 0));

Promise.resolve().then(() => console.log('Promise4'));

setTimeout(() => console.log('setTimeout3'), 0);

console.log('final');
