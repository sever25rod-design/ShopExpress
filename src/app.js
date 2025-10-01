import e from "express";
import cors from "cors";
import morgan from "morgan";
const PORT = 8080;

export const app = e()
app.use(cors())
app.use(e.json())
app.use(morgan('dev'))
app.get('/', (req, res) => {
    return res.status(200).json({message: 'Server start'})
})
app.listen(8080, () => {
    console.log(`сервер запущен  по адресу http://localhost:8080/`);
})