// constructor function
function Building(nameOfBuilding) {
    // is NOT a property of the object that is being created
    const name = 'Nyati'
    this.nameOfBuilding = nameOfBuilding;

    this.sell = function() {
        console.log('paiissaaaaaa laya');
    }
}

const building = new Building('Gaia');


const Chair = function() {
    this.material = 'steel';
    this.break = () => {
        console.log('brokenn')
    }
}

const chair = new Chair();

function Bottle() {
    this.company = 'milton';

    this.sip = () => {
        console.log(this); // current/calling object
        console.log(`${this.company} - glug glug glug`);
    }

    this.fill = function() {
        console.log(this);
    }
}

const bottle = new Bottle();

const anotherBottle = {

}

// does NOT give the correct 'prototype' information
const Person = (name, age) => {
    "use strict";
    var fullName = 'abcd'
    return {
        type: "Person",
        fullName: name.toUpperCase(), // name: name
        age,   // age: age
        sleep: function() {
            console.log(`${this.fullName} is catching up on the zzzz`)
        },
        eat: () => {
            // this points to the enclosing scope
            console.log(this); // window object
            console.log(`${this.fullName} is eating`)
        }
    }
}
const person = Person("Aniruddha", 27);
person.eat();
this; // global object => window | globalThis

const man = { name: "Lakhan" };
this.man


class Employee {
    #name;

    constructor(name, age, designation) {
        this.#name = name;
        this.age = age;
        this.designation = designation
    }

    work() {
        console.log(`${this.name} is working`)
        this.#eat();
    }

    #eat() {
        console.log('abcd');
    }

    static company;
    
    get name() {
        return this.#name;
    }

    set name(value) {
        this.#name = value;
    }
}

class Game {
    #matrix;
    #row;
    #col;
    constructor() {
        this.#matrix = [
            ['*', 0, 0, 0, 0],
            [ 1, 1, 1, 0, 0],
            [ 0, 0, 1, 0, 0],
            [ 0, 0, 1, 1, 1],
            [ 0, 0, 0, 0, 1],
        ];

        this.#row = 0;
        this.#col = 0;
    }

    #printBoard() {
        for(let row of this.#matrix) {
            console.log(row.toString());
        }

        console.log('-----------------------')
    }

    play(directions) {
        // 'drrddrrd'
        const directionMap = {
            'l': this.#moveLeft.bind(this),
            'r': this.#moveRight.bind(this),
            'u': this.#moveUp.bind(this),
            'd': this.#moveDown.bind(this)
        }
        for(let direction of directions) {
            directionMap[direction]();
            this.#printBoard();
        }

        if(
            this.#row === this.#matrix.length - 1 &&
            this.#col === this.#matrix.length - 1 
        ) {
            console.log('YOU WINN!!!');
        } else {
            console.log('YOU LOSE!!!');
        }
    }



    #moveUp() {
        if(
            this.#row === 0 ||
            this.#matrix[this.#row - 1][this.#col] === 0
        ) return console.log("Invalid Move");

        this.#matrix[this.#row][this.#col] = '1';
        this.#matrix[this.#row - 1][this.#col] = '*';
        this.#row -= 1;
    }

    #moveDown() {
        if(
            this.#row === this.#matrix.length - 1 ||
            this.#matrix[this.#row + 1][this.#col] === 0
        ) return console.log("Invalid Move");

        this.#matrix[this.#row][this.#col] = '1';
        this.#matrix[this.#row + 1][this.#col] = '*';
        this.#row += 1;
    }

    #moveLeft() {
        if(
            this.#col === 0 ||
            this.#matrix[this.#row][this.#col - 1] === 0
        ) return console.log("Invalid Move");

        this.#matrix[this.#row][this.#col] = '1';
        this.#matrix[this.#row][this.#col - 1] = '*';
        this.#col -= 1;
    }

    #moveRight() {
        if(
            this.#col === this.#matrix.length - 1 ||
            this.#matrix[this.#row][this.#col + 1] === 0
        ) return console.log("Invalid Move");

        this.#matrix[this.#row][this.#col] = '1';
        this.#matrix[this.#row][this.#col + 1] = '*';
        this.#col += 1;
    }
}

const firstPlay = new Game();
firstPlay.play('drrddrrd');
