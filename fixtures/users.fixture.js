import { test as base } from '@playwright/test'
import { getAuthContext } from '../core/context/auth-context'
import { UsersAPIClient } from '../core/api/users-api'

const user = {
  email: 'admin@practicesoftwaretesting.com',
  password: 'welcome01'
}

export const test = base.extend({
    usersClient: async({}, use) => {
        const authContext = await getAuthContext(user)
        const usersClient = new UsersAPIClient(authContext)
        await use(usersClient)
    }
})