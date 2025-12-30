let data;
const userPromise = fetch("https://jsonplaceholder.typicode.com/users");

console.log(userPromise);

const handleData = (data) => {

}

userPromise.then((response) => {
    return response.json()
}).then(data_ => {
    data = data_;
    console.log(data)
    handleData(data)
    return data[0];
}).then(a => {
    console.log(a); // UNDEFINED
}).catch(e => {
    console.log(e);
}).finally(() => {
    console.log('done');
});

console.log(data);

