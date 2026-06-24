class Animal {
    makeSound() {
        console.log("Animal makes sound");
    }
}
class Cat extends Animal{
    makeSound() {
        console.log("Meow");
    }
}
class Dog extends Animal{
    makeSound() {
        console.log("Barks");
    }       
}
let a = new Animal();
let c = new Cat();
let d = new Dog();
a.makeSound();
c.makeSound();
d.makeSound();  