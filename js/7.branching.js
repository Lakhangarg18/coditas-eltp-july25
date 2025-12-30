const customersAge = 29;
const thirdFloorThreshold = 25;
const secondFloorThreshold = 21;

if(customersAge >= thirdFloorThreshold) {
    console.log("go to 3rd floor");
} else if (customersAge >= secondFloorThreshold) {
    console.log("go to 2nd floor");
} else {
    console.log("go to 1st floor");
}

// ternary operators
const floorMessage = customersAge >= thirdFloorThreshold ? "go to 3rd floor" : 
                    customersAge >= secondFloorThreshold ? "go to 2nd floor" :
                    "go to 1st floor";

console.log(floorMessage);

const opponentPokeType = "fire";

switch(opponentPokeType) {
    case "GRASS":
    case "grass":
        console.log('I choose you Chairzarrddddd');
        break;
    case "flying":
        console.log("I chooose youuuu Pikachuuuuuu");
        break;
    case "fire":
        console.log("I choooseee you sqquiiirttlleeeeee");
        break;
    default:
        console.log("chall hatt");
}
