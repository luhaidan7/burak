import {Request, Response} from "express";
import {T} from "../libs/types/common";
import MemberService from "../models/member.service";
import{ LoginInput, MemberInput } from "../libs/types/member";
import { MemberType } from "../libs/enums/member.enum";
import Errors from "../libs/types/Errors";

const restaurantController: T = {}
restaurantController.goHome = (req: Request, res: Response) => {
    try {
        console.log('goHome');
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

restaurantController.processLogin = async (req: Request, res: Response) => {
    try {
        console.log("processLogin");
        console.log("body:", req.body);
        const input: LoginInput = req.body;

        const memberService = new MemberService();
        const result = await memberService.processLogin(input);

        res.send(result);
    } catch (err) { //shuni pasidan
        console.log('Error, processLogin', err);
        if (err instanceof Errors) res.status(err.code).json(err);
        else res.status(500).json({ code: 500, message: "Something went wrong!" });
       res.send(err);
       
    }
};

restaurantController.processSignup = async (req: Request, res: Response) => {
    try {
        console.log("processSignup");
        

        const newMember: MemberInput = req.body;
        newMember.memberType = MemberType.RESTAURANT;

        const memberService = new MemberService();
        const result = await memberService.processSignup(newMember);
        
        res.send(result);
    } catch (err) {
        console.log('Error, processSignup', err);
        res.send(err);
    }
};

export default restaurantController;