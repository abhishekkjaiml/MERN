import express from 'express';
import "dotenv/config";
import { connection, collectionName } from "./config/configdb.js";
import cors from 'cors'

const PORT = process.env.PORT;
const app = express();
app.use(express.json());
app.use(cors())

app.post('/add-task', async (req, resp) => {
    const db = await connection();
    const collection =  await db.collection(collectionName)
    const result = await collection.insertOne(req.body);

    if(result){
        resp.send({ message: 'new task added', suscess:true })
    }else{
        resp.send({ message: 'task not added', suscess:false })
    }
})

// Test
app.get('/', (req, resp) => {
    resp.send('Server Started')
})

app.listen(PORT);