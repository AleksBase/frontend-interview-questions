for (var i = 0; i < 10; i++) {
    setTimeout(function () {
        console.log(i);
    });
}

for (var i = 0; i < 10; i++) {
    (function (j) {
        setTimeout(function () {
            console.log(j);
        });
    })(i);
}

for (var i = 0; i < 10; i++) {
    setTimeout(
        function (num) {
            console.log(num);
        },
        100,
        i,
    );
}

for (var i = 0; i < 10; i++) {
    setTimeout((i) => console.log(i), 0, i);
}
