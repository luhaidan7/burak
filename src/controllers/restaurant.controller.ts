import {Request, Response} from "express";
import {T} from "../libs/types/common";
import MemberService from "../models/member.service";

const restaurantController: T = {}
restaurantController.goHome = (req: Request, res: Response) => {
    try {
        console.log('goHome');
        // Logic
        // Service model
        // ...
        res.end("Home Page");
    } catch (err) {
        console.log('Error, goHome', err);
    }
};

restaurantController.getLogin = (req: Request, res: Response) => {
    try {
        console.log('getLogin');
        res.end("Login Page");
    } catch (err) {
        console.log('Error, Login page', err);
    }
};

restaurantController.getSignup = (req: Request, res: Response) => {
    try {
        console.log('getSignup');
        res.end("Signup Page");
    } catch (err) {
        console.log('Error, getSignup', err);
    }
};

export default restaurantController;