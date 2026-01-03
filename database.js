const {MongoClient} = require('mongodb');

const url = "mongodb+srv://namastedev:@cluster0.example.mongodb.net/mydatabase?retryWrites=true&w=majority";

const client = new MongoClient(url);

async function main(){
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db('mydatabase');
    const collection = db.collection('mycollection');

    const document = { name: "John Doe", age: 30, city: "New York" };
    const result = await collection.insertOne(document);
    console.log(`Document inserted with _id: ${result.insertedId}`);

    const findResult = await collection.find({}).toArray();
    console.log("Documents found:", findResult);

    await client.close();
    console.log("Connection closed");
}



// TASK : 

// CRUD Operations
// Create
// Read
// Update
// Delete