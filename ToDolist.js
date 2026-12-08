import express from 'express';
import { MongoClient, ObjectId } from 'mongodb';
const app  =  express();
app.set('view engine','ejs')
app.use(express.static('public'));
app.use(express.urlencoded({extended:true}))
const dbName = "node-project";
const url ="mongodb://localhost:27017";
const client = new MongoClient(url);


app.get("/",async(req,resp)=>{
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection('todo');
    const result = await collection.find().toArray();
    resp.render("list",{result})
})


app.get("/add",(req,resp)=>{
       resp.render("add")
})


app.post("/add",async(req,resp)=>{
     await client.connect();
    const db = client.db(dbName);
    const collection = db.collection('todo');
    const result = await collection.insertOne(req.body);
     if(result){
        resp.redirect("/")
     }
})

app.get("/delete/:id",async(req,resp)=>{
     await client.connect();
    const db = client.db(dbName);
    const collection = db.collection('todo');
    const result = await collection.deleteOne({_id:new ObjectId(req.params.id)});
    if(result){
        resp.redirect("/")
    }
})

app.get("/update/:id",async(req,resp)=>{
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection('todo');
    const result = await collection.findOne({_id:new ObjectId(req.params.id)});  
    resp.render("update",{result})
})

app.post("/update/:id",async(req,resp)=>{
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection('todo');
    const result = await collection.updateOne({_id:new ObjectId(req.params.id)},{
        $set:{
            title:req.body.title,
            description:req.body.description
        }
    });  
if(result){
    resp.redirect("/")
}
})
app.post("/multi-delete",async(req,resp)=>{
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection('todo');
    let selectedtask = undefined;
    if(Array.isArray(req.body.selectedtask)){
        selectedtask = req.body.selectedtask.map((id)=>new ObjectId(id));
    }
    else{
        selectedtask =[new ObjectId(req.body.selectedtask)]
    }
    const result = await collection.deleteMany({_id:{$in:selectedtask}});  
   if(result){
    resp.redirect("/")
   }
})

app.listen(3300);