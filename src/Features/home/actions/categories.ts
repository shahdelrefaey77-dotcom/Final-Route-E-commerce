import axios, { AxiosRequestConfig } from "axios";

export async function getAllProducts() {
try{
    const options:AxiosRequestConfig={
    url: `https://ecommerce.routemisr.com/api/v1/categories`,
    method: "GET"

} ;
const  response =await axios.request(options);
return response;
}catch(error){

throw error;

}
}
