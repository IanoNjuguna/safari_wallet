import express, { Application } from "express";
import cors from "cors";

const middlewares = (app: Application): Application => {
    app.use(cors());
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    
    return app;
};

export default middlewares;
