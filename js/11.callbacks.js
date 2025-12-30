// function passed as an argument is a callback

const greetAdmin = () => "heyaaa, admin";
const greetIntern = () => "hellooooo, intern";

const greetPerson = (greeterFn) => {
    const message = greeterFn();
    console.log(message);
}

greetPerson(greetAdmin);
greetPerson(greetIntern);
greetPerson(() => "hi");

const arr = [1, 2, 3, 4, 5];

const customMap = (arr, modifierFn) => {
    const modifiedArr = [];
    
    for(let index = 0; index < arr.length; index++) {
        const element = arr[index];
        const modifiedElement = modifierFn(element, index, arr);
        modifiedArr.push(modifiedElement);
    }

    return modifiedArr;
}

customMap(arr, elem => elem ** 2);

const customFilter = (arr, filterFn) => {
    const filteredArr = [];
    
    for(let index = 0; index < arr.length; index++) {
        if(filterFn(arr[index])) filteredArr.push(arr[index]);
    }

    return filteredArr;
}

customFilter(arr, elem => elem % 2);


const customSome = (arr, predicate) => {
    for(let index = 0; index < arr.length; index++) {
        if(predicate(arr[i])) return true;
    }

    return false;
}

const customEvery = (arr, predicate) => {
    for(let index = 0; index < arr.length; index++) {
        if(!predicate(arr[i])) return false;
    }

    return true;
}

customEvery([1, 2, 3, 4], elem => elem % 1 === 0);

const customReduce = (arr, reducerFn, initialValue = undefined) => {
    if(!arr.length) return;

    initialValue = initialValue ?? arr[0]; // correct this line
    let startingIndex = initialValue !== undefined ? 0 : 1; // correct this line

    for(index = startingIndex; index < arr.length; index++) {
        initialValue = reducerFn(initialValue, arr[index]);
    }

    return initialValue;
}

const persons = [
    { name: "Aniruddha", age: 27, salary: 3000 },
    { name: "Sayali", age: 26, salary: 31000 },
    { name: "Tejas", age: 29, salary: 2000 },
    { name: "Rajendra", age: 7, salary: 1000 },
]
persons.map((person, index, arr) => person.name); // ["Aniruddha", "Sayali", "Tejas", "Rajendra"]
persons.filter(person => person.age > 17); // all except Rajendra
persons.reduce((salary, p) => p.salary + salary, 0) / persons.length; // 37000 / 4 = 9250


const products = [
    { name: "TV", price: 50000, color: 'BLACK', category: { name: 'electronic', priority: 'High' } },
    { name: "Chair", price: 5000, color: 'BLUE', category: { name: 'furniture', priority: 'Low' } },
    { name: "Mobile", price: 65000, color: 'PURPLE', category: { name: 'electronic', priority: 'High' } },
    { name: "TV", price: 35000, color: 'BLUE', category: { name: 'electronic', priority: 'Low' } },
]

const colors = {
    BLACK: 1,
    PURPLE: 1,
    BLUE: 2
}


const colorMap = products.reduce((accumulatedObj, eachProduct) => {
    // iteration = 3
    // accumulatedObj = { BLACK: 1, BLUE: 2, PURPLE: 1 }
    // eachProduct =  { name: "TV", price: 35000, color: 'BLUE', category: { name: 'electronic', priority: 'Low' } },
    // eachProduct.color = BLUE
    if(accumulatedObj[eachProduct.color]) {
        accumulatedObj[eachProduct.color]++;
    } else {
        accumulatedObj[eachProduct.color] = 1;
    }

    return accumulatedObj;
}, {});


const affordableElectronics = products.filter(
    product => product.category.name === 'electronic' && 
               product.price < 50000
);