import { test, expect } from '@playwright/test'

export const expectToEqual = async({ actual, expected, description })=> {
    await test.step(`Checking that "${description}" is equal to "${expected}"`, async()=>{
        expect(actual).toEqual(expected)
    })
}

export const expectStatusCode = async({ actual, expected, api })=> {
    await test.step(`Checking that response status ocde for API  "${api}" equal to "${expected}"`, async()=> {
        await expectToEqual({ actual, expected, description: 'Response status code' })
    })
}