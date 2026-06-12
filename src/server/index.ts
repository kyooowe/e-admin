import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import { cors } from 'hono/cors'
import { userRouter } from './routes/user.routes';

const app = new Hono()

app.use(
    '*',
    cors({
        origin: '*',
        credentials: true,
    })
)

app.route("/api/user", userRouter);

serve({
    fetch: app.fetch,
    port: 3001,
    hostname: '0.0.0.0',
})

console.log('Hono server running on http://localhost:3001 🚀🚀')