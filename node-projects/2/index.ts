import express from "express";

// express is a function
const app = express();

// use
// registers a middleware
// middleware is a function, which has access
// to three parameters
// 1. req => object of the Request
// 2. res => object of the Response
// 3. next => a function reference
// middleware (callback) is called by 'express' for us
// GLOBAL MIDDLEWARE
app.use((req, res, next) => {
    console.log("request recieved")
    // req => contains all the details of the incoming req
    // res => res is a helper obj, that helps us to send the response
    // next => is a function
    res.send("hellooooooooooooooooooooo")
});

// listen
app.listen(
    3000,
    () => console.log('SERVER STARTED ON PORT 3000')
);
// http://localhost:3000