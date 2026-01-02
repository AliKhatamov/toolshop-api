import { test } from "../fixtures/users.fixture"
import { expectStatusCode } from '../utils/assertions'
// import { test, expect} from '@playwright/test'
// import { getDefaultAPIContext } from '../core/context/defarult-context'
// import { getAuthContext } from '../core/context/auth-context'
// import { UsersAPIClient } from '../core/api/users-api'

const user = {
  email: 'admin@practicesoftwaretesting.com',
  password: 'welcome01'
}

// test('Testing api', async()=> {
//   const authContext = await getAuthContext(user)
//   const usersAPI = new UsersAPIClient(authContext)
//   const response = await usersAPI.getMe()
//   const json = await response.json()
//   console.log(json)
// })

test('Testing api with fixtures', async({ usersClient })=> {
  const response  = await usersClient.getUsers()
  await expectStatusCode({ actual: response.status(), expected: 200, api: 'get All users' })
})