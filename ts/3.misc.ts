interface Product {
    name: string;
    price: number;
}

interface ProductMethods {
    name: string;
    save: () => void;
    update: () => void;
    delete: (id: number) => number;
}

type TProduct = Product | ProductMethods
// ATLEAST ONE type SHOULD BE SATISFIED
const product: TProduct = {
    save: () => { },
    name: "abcd",
    update() { },
    delete(id: number) {
        return 5;
    },
    price: 20,
}

type Status = "OUT OF STOCK" | "IN STOCK" | "DONT KNOW" | 10;

const productStatus: Status = "OUT OF STOCK";

// intersections
type IntersectionProduct = Product & ProductMethods // | { color: string };

const chair: IntersectionProduct = {
    delete(id) {
        return 10
    },
    save() {

    },
    update() {

    },
    name: "",
    price: 20,
    // color: ""
}

// discriminated union
type Action = {
    overs: number,
    message: string;
} | {
    overs: 40,
    data: number[],
}

const action: Action = {
    overs: 50,
    // data: [1, 2, 3],
    message: ""
}

class Dummy {
    // correct way
    a(n1: string): void 
    a(n1: number): string 
    a(n1: number | string) {
        if (typeof n1 === "number") return n1.toString();
    }
}