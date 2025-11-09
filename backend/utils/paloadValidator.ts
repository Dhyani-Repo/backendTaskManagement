import type { NextFunction, Request, Response } from "express"
export const PayloadValidator = (schema:any) => {
    return function(req:Request,res:Response,next:NextFunction) {
        try{
            const { value, error } = schema.validate(req.body)
            if(error){
                res.status(400).json({
                message:"Payload validation Failed",
                error
            })
            }
            console.log(value)
            next()
        }catch(e:any) {
            console.error("Error Occured : ", e)
            
        }
    }
}