'use server'

import { cookies } from "next/headers"
import axios, { AxiosRequestConfig } from "axios";
import { ShippingAddressValues } from "../schema/checkout.schema";

export async function createCashOrder(cartId: string, shippingAddress: ShippingAddressValues) {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value || null;
    if (!token) {
        throw new Error("Authentication Required")
    }
    try {
        const options: AxiosRequestConfig = {
            url: `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "token": token
            },
            data: {

                shippingAddress
            }
        }
        const { data } = await axios.request(options);
        return data;
    } catch (error) {
        throw error;
    }
}

export async function createOnlineOrder(cartId: string, shippingAddress: ShippingAddressValues) {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value || null;
    if (!token) {
        throw new Error("Authentication Required")
    }
    try {
        const options: AxiosRequestConfig = {
            url: `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000/orders`,
            method: "POST",
            headers: {
                token
            },
            data: {

                shippingAddress
            }
        }
        const { data } = await axios.request(options);
        return data;
    } catch (error) {
        throw error;
    }
}
