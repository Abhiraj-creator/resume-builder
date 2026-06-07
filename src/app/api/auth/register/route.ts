import { ConnectToDb } from "@/libs/database";
import { GenerateToken } from "@/libs/jwt";
import UserModel from "@/models/user.model";
import { ApiResponse } from "@/types/Api.types";
import { RegisterBody } from "@/types/user.types";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        await ConnectToDb();

        const body: RegisterBody = await req.json()
        const { name, email, password, mobile } = body

        if (!name || !email || !password) {
            return NextResponse.json<ApiResponse<null>>({
                message: 'all fields are required',
                success: false,
            }, {
                status: 409
            });
        }

        const IsExisted = await UserModel.findOne({ email })

        if (IsExisted) {
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                message: 'user already exist ',
            }, {
                status: 409
            })
        }
        const user = await UserModel.create({
            name,
            email,
            password,
            mobile
        })

        const token = GenerateToken({ userid: user._id })

        const response = NextResponse.json<ApiResponse<object>>({
            success: true,
            message: 'user registered successfully',
            data:{
                user:{
                    _id:user._id,
                    name:user.name,
                    email:user.email
                }
            }
        })

        response.cookies.set('token', token, {
            httpOnly: true,
            sameSite: 'lax',
            maxAge: 60 * 60 * 1000
        })

        return response
    } catch (error) {
        console.log('catch block');
        
        return NextResponse.json<ApiResponse<null>>({
            success: false,
            message: 'something went wrong',
            error: { error }
        })
    }
}