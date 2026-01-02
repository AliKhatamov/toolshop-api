import { expect, request } from "@playwright/test";
import { getDefaultAPIContext } from "./defarult-context";

const getToken = async(user)=>{
    const tokenAPI = await getDefaultAPIContext()
    const response = await tokenAPI.post('users/login', {
        data: {
            email: user.email,
            password: user.password
        }
    })
    const json = await response.json()
    expect(response.status()).toBe(200)
    const token = json.access_token
    return token
}

export const getAuthContext = async (user) => {
    let extraHTTPHeaders = {
        accept: '*/*',
        'Content-Type': 'application/json'
    }
    let token
    if(!user){
        throw Error('Provide "login" or "password"')
    } else {
        token = await getToken(user)
    }

    extraHTTPHeaders = { ...extraHTTPHeaders, Authorization: `Bearer ${token}` }
    return await request.newContext({
        extraHTTPHeaders
    })
}