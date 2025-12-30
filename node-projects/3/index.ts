import express from "express";

const app = express();
// MIDDLEWARES
// function that has access to 3 params
// req, res, next

// next is a function that tells express to call the next registered middleware

// register a middleware with .use method on app
// GLOBAL MIDDLEWARE
app.use((req, res, next) => {
    console.log("1st middleware");
    next();
    res.send("SOME RESPONSE");
});

app.use((req, res, next) => {
    console.log("in the second middleware")
    res.send("SOME RESPONSE 2");
});

app.listen(
    3000,
    () => console.log('SERVER STARTED ON PORT 3000')
);