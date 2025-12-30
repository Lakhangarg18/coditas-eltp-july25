console.log("before setTimeout");

setTimeout(() => {
    console.log("after timeout done");
}, 3000);

console.log("after setTimeout");

const getUsersAPI = (successFn, failureFn) => {
    const duration = (Math.random() * 7000) + 3000;
    setTimeout(() => {
        const random = Math.random();
        if (random > 0.5) {
            successFn([{ name: 'A' }, { name: 'B' }]);
        } else {
            failureFn({ message: "ERROR" })
        }


    }, duration);

}

getUsersAPI(
    users => console.log(users),
    error => console.log(error.message)
)

const getProductsAPI = (successFn, failureFn) => {
    setTimeout(() => {
        if (Math.random() > 0.5)
            return successFn([{ name: 'A' }, { name: 'B' }]);
        failureFn({ message: "ERROR" })
    }, (Math.random() * 7000) + 3000);
}

const getCategoriesAPI = (successFn, failureFn) => {
    setTimeout(() => {
        if (Math.random() > 0.5)
            return successFn([{ name: 'A' }, { name: 'B' }]);
        failureFn({ message: "ERROR" })
    }, (Math.random() * 7000) + 3000);
}


// CALLBACK HELL
getUsersAPI(
    users => {
        getCategoriesAPI(
            categories => {
                getProductsAPI(
                    products => {
                        console.log(users);
                        console.log(categories);
                        console.log(products);
                    },
                    error => {
                        getProductsAPI(
                            products => {
                                console.log(users);
                                console.log(categories);
                                console.log(products);
                            },
                            error => getProductsAPI(
                                products => {
                                    console.log(users);
                                    console.log(categories);
                                    console.log(products);
                                },
                                error => console.log(error.message)
                            )
                        )
                    }
                )
            },
            error => console.log(error.message)
        )
    },
    (error) => console.log(error.message)
);

const getUsersAPIPromise = () => {
    return new Promise((resolve, reject) => {
        const duration = (Math.random() * 7000) + 3000;
        setTimeout(() => {
            const random = Math.random();
            if (random > 0.5) {
                resolve([{ name: 'A' }, { name: 'B' }]);
            } else {
                reject({ message: "ERROR" })
            }
        }, duration);
    })
}

const getCategoryAPIPromise = () => {
    return new Promise((resolve, reject) => {
        const duration = (Math.random() * 7000) + 3000;
        setTimeout(() => {
            const random = Math.random();
            if (random > 0.5) {
                resolve([{ name: 'A' }, { name: 'B' }]);
            } else {
                reject({ message: "ERROR" })
            }
        }, duration);
    })
}

const getProductsAPIPromise = () => {
    const promiseObj = new Promise((resolve, reject) => {
        const duration = (Math.random() * 7000) + 3000;
        setTimeout(() => {
            const random = Math.random();
            if (random > 0.5) {
                resolve([{ name: 'A' }, { name: 'B' }]);
            } else {
                reject({ message: "ERROR" })
            }
        }, duration);
    });

    return promiseObj;
}

const userPromise = getUsersAPIPromise();

userPromise
    .then()
    .then(categories => {
        return getProductsAPIPromise()
    })
    .then(products => {

    })
    .catch(error => console.log(error.message))
    .finally(() => console.log("DONNEEEEE"));

//  async await

fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => {
        return response.json()
    })
    .then(data => {
        console.log(data);
    });


const getUsersAPIAsync = async () => {
    try {
        // wait for fetch to 'resolve' and store the 'result' in response
        const response = fetch('https://jsonplaceholder.typicode.com/users');
        console.log(response);
        const res = await response;
        console.log(response);
        const jsonPromise = res.json();
        console.log(jsonPromise);
        const data = await jsonPromise;
        console.log(jsonPromise);
        console.log(data);
    } catch (e) {
        // if ANY of the promises in the try block 'reject'
        // the error will be caught in the catch block 
        // i.e 'e'
        console.log(e);
    } finally {
        console.log('users fetched');
    }
}

getUsersAPIAsync()
console.log("FUNCTION ENDED")
console.log();


