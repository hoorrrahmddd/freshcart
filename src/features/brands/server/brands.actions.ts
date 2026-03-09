'use server'
import axios, { AxiosRequestConfig } from "axios";
import { BrandResponse } from "../types/brand.types";
import { ProductsResponse } from "../../Products/types/product.type";

export async function getBrands(): Promise<BrandResponse> {
  try {
    const options: AxiosRequestConfig = {
      url: "https://ecommerce.routemisr.com/api/v1/brands",
      method: "GET",
    };
    const { data } = await axios.request(options);
    return data;
  } catch (error: any) {
    console.log(error.response?.data || error.message);
    throw error;
  }
}

export async function getBrandProducts(id: string): Promise<ProductsResponse> {
  try {
    const options: AxiosRequestConfig = {
      url: `https://ecommerce.routemisr.com/api/v1/products?brand=${id}`,
      method: "GET",
    };
    const { data } = await axios.request(options);
    return data;
  } catch (error: any) {
    console.log(error.response?.data || error.message);
    throw error;
  }
}

export async function getBrandById(id: string) {
  try {
    const options: AxiosRequestConfig = {
      url: `https://ecommerce.routemisr.com/api/v1/brands/${id}`,
      method: "GET",
    };
    const { data } = await axios.request(options);
    return data;
  } catch (error: any) {
    console.log(error.response?.data || error.message);
    throw error;
  }
}