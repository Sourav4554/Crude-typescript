import app from "./app.js";
import dotenvConfig from "./config/dotenv.config.js";
import { connectDB } from "./config/db.config.js";



connectDB()

app.listen(dotenvConfig.PORT,()=>{
    console.log(`server running on http://localhost:${dotenvConfig.PORT}`)
})