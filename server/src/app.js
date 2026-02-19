import express from "express"
import cors from "cors"
import { loadTeroeDB, saveResolt } from "./controllers/loadC.js"


const app = express()
app.use(express.json())
app.use(cors())


app.get("/loadDB", loadTeroeDB)
app.post("/saveTestResult", saveResolt)




app.listen(3000, () => {
    console.log("server is running on http://localhost:3000")
})