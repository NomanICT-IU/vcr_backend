const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 5000;
 
// middleware
app.use(cors());
app.use(express.json());


const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.ny1xaie.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
    
        // Different Categories data item collection
        // const usersCollection = client.db('assignment_10').collection('users');
        const itemsCollection = client.db('assignment_10').collection('items');
        const CraftItemsCollection = client.db('assignment_10').collection('craftItem');
        const CategoriesItemsCollection = client.db('assignment_10').collection('subcategoryItem');
        const SubCategoriesItemsCollection = client.db('assignment_10').collection('subcategory');

        // for Sub categories item
        app.get('/subcategory', async (req, res) => {
            const cursor = SubCategoriesItemsCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        })

        // for craft categories item
        app.get('/categoriesItems', async (req, res) => {
            const cursor = CategoriesItemsCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        })

        // for craft item
        app.get('/craftItems', async (req, res) => {
            const cursor = CraftItemsCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        })

        // // for user
        // app.get('/users', async (req, res) => {
        //     const cursor = usersCollection.find();
        //     const result = await cursor.toArray();
        //     res.send(result);
        // })

        // for items
        app.get('/items', async (req, res) => {
            const cursor = itemsCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        })

        // for single sub_category data
        app.get('/subcategory/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            const result = await SubCategoriesItemsCollection.findOne(query);
            res.send(result);
        })

        // for single craft item
        app.get('/craftItems/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            const result = await CraftItemsCollection.findOne(query);
            res.send(result);
        })

        // for single item
        app.get('/items/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            const result = await itemsCollection.findOne(query);
            res.send(result);
        })


        // // for user
        // app.post('/users', async (req, res) => {
        //     const newUsers = req.body;
        //     console.log(newUsers);
        //     const result = await usersCollection.insertOne(newUsers);
        //     res.send(result);
        // })


        // for items
        app.post('/items', async (req, res) => {
            const newItems = req.body;
            console.log(newItems);
            const result = await itemsCollection.insertOne(newItems);
            res.send(result);
        })

        // update item 
        app.put('/items/:id', async (req, res) => {
            const id = req.params.id;
            const filter = { _id: new ObjectId(id) }
            const options = { upsert: true };
            const updateditems = req.body;
            console.log(updateditems);

            const items = {
                $set: {
                    item_name: updateditems.item_name,
                    price: updateditems.price,
                    image: updateditems.image,
                    subcategory_name: updateditems.subcategory_name,
                    rating: updateditems.rating,
                    customization: updateditems.customization,
                    processing_time: updateditems.processing_time,
                    stockStatus: updateditems.stockStatus,
                    short_description: updateditems.short_description,
                    user_name: updateditems.user_name,
                    user_email: updateditems.user_email,
                }
            }

            const result = await itemsCollection.updateOne(filter, items, options);
            res.send(result);
        })

        app.delete('/items/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            const result = await itemsCollection.deleteOne(query);
            res.send(result);
        })


        // Send a ping to confirm a successful connection
        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {

        // Ensures that the client will close when you finish/error
        
    }
}
run().catch(console.dir);

app.get('/', (req, res) => {
    res.send('Art & Craft server is running')
})

app.listen(port, () => {
    console.log(`Art & Craft server is running on port: ${port}`)
})
