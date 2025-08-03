const express = require('express')
const app = express()
const port = 3000
require('./db/mongoose')
const taskRouter = require('./routes/taskRoutes')

// Middleware
app.use(express.json())

    // Routes

    app.use(taskRouter)

app.listen(port, () => {
  console.log(`http://localhost:${port}`)
})
