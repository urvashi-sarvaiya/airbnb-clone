const express = require("express");
const app = express();
const cookieParser = require("cookie-parser")
const session = require("express-session");
const flash = require('connect-flash');
const path = require("path");

app.use(session({
    secret: "mysupersecretcode",   
    resave: false,                
    saveUninitialized: true         
}));
app.use(flash());

app.set("view engine" , "ejs");
app.set("views", path.join(__dirname,"views"));

app.get("/register" ,(req,res) =>
{
    let {name = "anonymus"} = req.query;
    req.session.name = name;
    if(name === "anonymus")
    {
        req.flash("error" , "user registation is not done ");
    }
    else
    {
        req.flash("success" , "user register successfully");
    }
    
    
    res.redirect("/hello")
})

app.get("/hello",(req,res) =>
{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.render("show.ejs" , {name : req.session.name });
})

// app.get("/test" , (req,res) =>
// {
//     res.send("test successful!");
// })

// app.get("/reqcount" ,(req,res) =>{
//     if(req.session.count )
//     {
//        req.session.count++; 
//     }
//     else
//     {
//         req.session.count = 1;
//     }
    
//     res.send(`you send request ${req.session.count} times !`)
// })



// app.use(cookieParser("secretcode"));

// app.get("/getsignedcookie" , (req,res) =>
// {
//     res.cookie("made-in" , "india" , {signed:true});
//     res.send("get sign cookie");
// })
// app.use("/verify" , (req,res)=>
// {
//     console.log(req.signedCookies)
//     res.send("verify");
// })

// app.get("/getcookies" , (req,res) =>
// {
//     res.cookie("greet" ,"hello");
//     res.cookie("name" ,"veduuu");
//     res.send("send you some cookie")
// })

// app.get("/greet" ,(req,res) =>
// {
//     let {name = "anonymus"} = req.cookies;
//     res.send(`hello , ${name}`);
// })


// app.get("/" ,(req,res) => 
// {
//     console.dir(req.cookies);
//     res.send("i am root");
// });

app.listen(3000,(req,res) =>
{
    console.log("server is working");
})