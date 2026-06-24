class Employee {
    constructor(name,age,role){
        this.name = name;
        this.age = age;
        this.role = role;
    }
    display(){
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
    designation() {
        console.log("designation Details:", this.role);
    }
}
class Developer extends Employee{
    work(){
        console.log("Developer is working");
    }
}
class Tester extends Employee{
    work(){
    console.log("Tester is testing");
}
}
let emp1 = new Developer("Ravi",23,"Java Developer");
emp1.display();
emp1.designation();
emp1.work();
let emp2= new Tester("Raju",24,"QA Tester");
emp2.display();
emp2.designation();
emp2.work();

class Animal {
    eat() {
        console.log("eating");
    }
}
class Dog extends Animal {
    bark() {
        console.log("barking");
    }
}
class cat extends Animal {
    meow() {
        console.log("Meowing");
    }
}
class puppy extends Dog {
    weep() {
        console.log("Weeping");
    }
}
let d = new Dog();
let c = new cat();
let p = new puppy();
d.eat();
d.bark();
c.meow();
p.eat();
p.bark();
p.weep();

//multiple Inheritance 
class Parent{
    constructor(name) {
        this.name = name;
    }
    marry() {
        console.log("marry at 30");
    }
}
class Child extends Parent{
    constructor(name,age) {
        super(name);
        this.age = age;
    }
    marry() {
        super.marry();
        console.log("Marry at 32");
    }
}
let child = new Child("Ravi",23);
console.log(child.name);
console.log(child.age);
child.marry();
