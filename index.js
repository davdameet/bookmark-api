import express from 'express';
const app = express();
app.use(express.json());
const bookmarks = [];
let nextId =1;
const port = 3000;
app.get('/health',(req,res)=>{
    res.json({status:'ok'})
})
app.get('/bookmarks',(req,res)=>{
    res.json(bookmarks)
})
app.post('/bookmarks',(req,res)=>{
    const {title,url} = req.body;
    const bookmark = {id:nextId++,title,url};
    bookmarks.push(bookmark);
    res.status(201).json(bookmark);
})
app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
})