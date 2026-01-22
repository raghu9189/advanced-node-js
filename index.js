import express from 'express';
import { readFile} from 'fs/promises';
const app = express();
const PORT = 3000;

app.get('/read-content', async (request, response)=>{
    try{
        const data = await readFile('content.txt', 'utf-8');
        response.status(200).send({content: data});
    }catch(error){
        response.status(500).send({error: 'Error reading file'});
    }
})

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});