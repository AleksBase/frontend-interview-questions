const object = {
    firstName: 'Bill',
    lastName: 'Ivanov',

    sayLastName: () => {
        console.log(this.lastName);
    },

    sayName() {
        console.log(this.firstName);
    },
};

object.sayLastName(); // undefined
object.sayName(); // Bill
