import type { Request, Response } from "express";
import { UserService } from "../service/user.service.ts";
import { hashPassword } from "../utils/hasher.ts";
import type { RequestWithUser } from "../utils/request.ts";
import { error } from "console";

export class UserController {
    private userService : UserService
    constructor(){
        this.userService = new UserService()
    }
    getUserById = async(req:RequestWithUser,res:Response):Promise<any> => {
        try{
            // let id = req.params.id as string
            if(!req.user) return res.status(404).json({message:"the access token is does not contain valid user"})
            const id = String(req.user.id)
            const userData = await this.userService.getUserById(id)
            if(!userData){res.status(404).json({message:"No Record Found !"})}
            res.json(userData)
        }catch(e:any){
            console.error(e)
            throw new Error(e)
        }
    }

    signUp = async(req:Request,res:Response):Promise<any> => {
        try{
            const hashedPass = await hashPassword(req.body.password)
            req.body.password = hashedPass
            const userData = await this.userService.createUser(req.body)
            if(!userData){return res.status(409).json({message:"User Already Existed !"})}
            return res.status(201).json(userData)
        }catch(e:any){
            console.error(`this is the erro while creating user : ${JSON.stringify(e)}`)
            if(e?.error.code === "P2002"){
                res.status(409).json({
                message:`unable to signin !`,
                error:e
            })
            }
            res.status(500).json({
                message:`unable to signin !`,
                error:e
            })
        }
    }
    login = async(req:Request,res:Response):Promise<any> => {
        try{
            const userData = await this.userService.login(req.body)
            if(!userData.success) {
                console.log(`printing user data for login ${JSON.stringify(userData)}`)
                return res.status(401).json({message:userData.message})
            }else{
                res.cookie("accessToken",userData?.tokens?.accessToken)
                res.cookie("refreshToken",userData?.tokens?.refreshToken)
                return res.status(200).json(userData)
            }
            
        }catch(e:any){
            console.error(e)
            res.status(500).json({
                status:false,
                error:e
            })
        }
    }

    deleteUser = async(req:Request,res:Response):Promise<any> => {
        try{
            const id = req.params.id
            const userData = await this.userService.deleteUser(id)
            res.json(userData)
        }catch(e:any){
            console.error(e)
            if(e.code === "P2025") res.status(404)
            res.json({
                message:"User Not Deleted!",
                error:e
            })
        }
    }

    deleteAllUser = async(req:Request,res:Response):Promise<any> => {
        try{
            
            const userData = await this.userService.deleteUser(null,true)
            if(!userData){res.status(409).json({message:"No Record Found !"})}
            res.json(userData)
        }catch(e:any){
            console.error(e)
            throw new Error(e)
        }
    }

    updateUser = async(req:Request,res:Response):Promise<any> => {
        try{
            const { id } = req.params;
            const hashedPass = req.body.password ? await hashPassword(req.body.password) : null
            req.body.password = hashedPass
            const userData = await this.userService.updateUser(req.body,id as string)
            if(!userData){res.status(404).json({message:"No Record Found !"})}
            res.json(userData)
        }catch(e:any){
            console.error(e)
            res.json({
                message:"User Not Updated!"
            })
        }
    }
    getAllUsers = async(req:Request,res:Response):Promise<any> => {
        try{
            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 10;
            const skip = (page - 1) * limit;
            const usersData = await this.userService.getAllUserData(page,limit,skip)   
            res.status(200).json({
                data:{...usersData}
            })  
        }catch(e:any){
            console.error(`error occured while getting all user data ${e}`)
            res.json({
                message:"Unable to Get Users Data !",
                error:e
            })
        }
    }
}