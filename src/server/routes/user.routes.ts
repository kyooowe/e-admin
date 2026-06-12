/* eslint-disable @typescript-eslint/no-explicit-any */
import { Hono } from 'hono'
import { usersService } from '../drizzle/users.service'

export const userRouter = new Hono();

userRouter.get('/', async (c: any) => {
    const { id } = c.req.json();
    const users = await usersService.getUserById(id)
    return c.json(users)
})

userRouter.post('/auth', async (c: any) => {
    const body = await c.req.json();
    const users = await usersService.getUserByEmailAndPassword(body)
    return c.json(users)
})

// eslint-disable-next-line @typescript-eslint/no-explicit-any
userRouter.post('/', async (c: any) => {
    const body = await c.req.json()
    const user = await usersService.createUser(body)
    return c.json(user)
})