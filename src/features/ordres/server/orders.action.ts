'use server'
import { redirect } from "next/navigation";
import axios, { AxiosRequestConfig } from "axios";
import { OrderResponse } from "../types/types.order";
import { verifyToken } from "../../auth/server/auth.action";


export async function getUserOrders(): Promise<OrderResponse[]> {
    const { isAuthenticated, userInfo } = await verifyToken();

    if (!isAuthenticated || !userInfo) {
        redirect("/login")
    }

    const user_id = userInfo.id;

    try {
        const option: AxiosRequestConfig = {
            url: `https://ecommerce.routemisr.com/api/v1/orders/user/${user_id}`,
            method: "GET",

        }
        const { data } = await axios.request(option);
        return data;
    }
    catch (error) {
        console.log(error);
        throw error;
    }
}