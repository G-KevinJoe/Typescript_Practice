class Car {
    brand: string;

    constructor(brand: string) {
        this.brand = brand;
    }

    display() {
        console.log("Car Brand:", this.brand);
    }
}

let car1 = new Car("Toyota");
car1.display();