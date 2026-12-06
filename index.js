import express from "express";
import "dotenv/config";


const app= express();

app.get("/api/v1/about", (req,res) => {
    res.status(200).json({
        status: "ok",
        name: "EventPay",
        description: "This is an event management application.Thank you!!!",
    });
});

app.get("/api/v1/health", (req, res) => {
    res.status(200).json ({
        status: "ok",
        message:  `Server is running`,
        date: ` Date: ${new Date().toLocaleDateString() }-${new Date().toLocaleTimeString() }`,
    });
});

const PORT = process.env.PORT|| 4000;


app.listen(PORT,()=>{
    console.log(`App is running on http://localhost:${PORT}`);
});