import Router from "../../router/router";

const router = Router("/products");

router.get("/stool", (req, res, next) => {
    res.send("prodcuts/stool was gettable")
}, { isProtected: false, permit: "ALL" })