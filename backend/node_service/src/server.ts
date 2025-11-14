import  dotenv from "dotenv"
import app from "./app"

dotenv.config()

// ---- Start Server ----
const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`✅ Server running on port .....................................${port}`));