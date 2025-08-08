import { Hono } from 'hono'
import { CONSTANTS } from './lib/constants.js'

const app = new Hono()

app.get('/', (c) => {
  console.log(CONSTANTS)
  return c.text('Hello from the Hono API!')
})

export default app
