import { test, expect } from '@playwright/test'

export class UsersAPIClient {
    constructor(context){
        this.context = context
    }

    async getUsers(){
        return await test.step('Retrieve all users', async()=>{
            return await this.context.get('users')
        })
    }

    async registerUser(user){
        return await test.step('Store new user', async()=> {
            return await this.context.post('users/register', {
                data: user
            })
        })
    }
    
    async loginUser(user){
        return await test.step('Login user', async()=> {
            return await this.context.post('users/login', {
                data: user
            })
        })
    }

    async forgotPassword(data){
        return await test.step('Request a new password', async()=> {
            return await this.context.post('users/forgot-password', {
                data: data
            })
        })
    }

    async changePassword(data){
        return await test.step('Change password', async()=> {
            return await this.context.post('users/change-password', {
                data: data
            })
        })
    }

    async getMe(){
        return await test.step('Retrieve current user', async()=> {
            return await this.context.get('users/me')
        })
    }
    
    async logout(){
        return await test.step('Logout - invalidate token', async()=> {
            return await this.context.get('users/logout')
        })
    }

    async refreshToken(){
        return await test.step('Refresh token', async()=> {
            return await this.context.get('users/refresh')
        })
    }

    async getUserById(userId){
        return await test.step(`Retrieve specific user`, async()=> {
            return await this.context.get(`users/${userId}`)
        })
    }

    async updateUser(userId, data){
        return  await test.step(`Update specific user`, async()=> {
            return await this.context.put(`users/${userId}`, {
                data: data
            })
        })
    }

    async deleteUser(userId){
        return await test.step(`Delete specific user`, async()=> {
            return await this.context.delete(`users/${userId}`)
        })
    }

    async partiallyUpdateUser(userId, data){
        return  await test.step(`Partially update specific user`, async()=> {
            return await this.context.patch(`users/${userId}`, {
                data: data
            })
        })
    }

    async searchUser(){
        return await test.step('Search user', async()=> {
            return await this.context.get('users/search')
        })
    }

}