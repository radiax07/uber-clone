const app = require('./src/app.js')
const http = require('http')
const connectDB = require('./src/db/db.js')
require('dotenv').config()

const server = http.createServer(app)

connectDB()

server.listen(process.env.PORT, () => {
    console.log(`Server is running on http://localhost:${process.env.PORT}`)
})