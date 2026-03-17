abstract class Animal {
    abstract makeSound(): void;
}

class Dog extends Animal {
    makeSound() {
        console.log("Dog barks");
    }
}

let dog = new Dog();
dog.makeSound();