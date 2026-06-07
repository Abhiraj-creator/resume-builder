export interface USER{
    _id:string,
    name:string,
    email:string,
    password:string,
    mobile:string,
    createdAt?:Date,
    updatedAt?:Date
}
export interface JWTpayload{
    userid:string,
    email?:string
}
export interface RegisterBody{
    name:string,
    email:string,
    password:string,
    mobile:string
}
export interface LoginBody{
    email:string,
    password:string
}