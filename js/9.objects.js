const cricketPlayer = {
    0: "first elem",
    "name": "Mahendra Singh Dhoni",
    isCaptain: false,
    age: 44,
    technique: undefined,
    internationalCap: null,
    lastFiveScore: [0, 1, 10, 20, 0],
    address: {
        city: "Ranchi",
        country: "India"
    },
    bat: function() {
        console.log('out');
    }
}

// access 
cricketPlayer.name; // "Mahendra Singh Dhoni"
// cricketPlayer.0;  NOT POSSIBLE
cricketPlayer[0];
// OR
cricketPlayer["0"]
cricketPlayer["age"]; // 44

const key = "internationalCap";
cricketPlayer[key]; // null

cricketPlayer.key; // .key is NOT equal to const key's value => undefined

// modification
cricketPlayer.name = "MSD";
cricketPlayer["name"] = "Mahi";
cricketPlayer[key] = 7;

cricketPlayer.key = 8; // creates a new key called 'key' with value 8

// new key:value pairs
cricketPlayer.catches = 800;
cricketPlayer["wickets"] = 0;
cricketPlayer.address.street = "abc street";

cricketPlayer.bottle; // undefined
cricketPlayer.technique; // undefined

cricketPlayer.hasOwnProperty("technique"); // true
cricketPlayer.hasOwnProperty("bottle"); // false

"bottle" in cricketPlayer; // false
"technique" in cricketPlayer; // true

Object.hasOwn(cricketPlayer, "bottle"); // false
Object.hasOwn(cricketPlayer, "technique"); // true

Object.keys(cricketPlayer); // [key1, key2, key3...]
Object.values(cricketPlayer); // [value1, value2, value3...]

// destructuring
const computer = {
    make: "lenovo",
    ram: "16gb",
    processor: "i7"
};

const { processor, ram, make } = computer;
const { make: company, ...everythingElse } = computer;
const { address: { city: cityName } } = cricketPlayer;

const computerClone = {...computer};


// shortcuts & dynamic things
const bottleName = "thermosteel";

const keyToInsert = "TV";
const valueToInsert = "falcon";


const personalThings = {
    // bottleName: bottleName, // bottleName: "thermosteel"
    bottleName, // bottleName: "thermosteel"
    // keyToInsert: valueToInsert // keyToInsert: "falcon"
    [keyToInsert]: valueToInsert // TV: "falcon"
}

cricketPlayer.bat();

6;