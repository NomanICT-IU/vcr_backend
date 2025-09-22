const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

const app = express();
const port = process.env.PORT || 5000;

// middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.ny1xaie.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        const usersCollection = client.db('virtual-class').collection('users');
        const RoutineCollection = client.db('virtual-class').collection('routine');
        const DailyRoutineCollection = client.db('virtual-class').collection('dailyRoutine');
        const TaskCollection = client.db('virtual-class').collection('task');
        const SubmitTaskCollection = client.db('virtual-class').collection('submitTask');
        const activeAttendanceceCollection = client.db('virtual-class').collection('active-attendance');
        const AttendenceCollection = client.db('virtual-class').collection('attendence');
        

        /**
         * ===============================
         *      CRUD Operations
         * ===============================
         */

           // ✅ Add new DailyRoutine
        app.post('/dailyRoutine', async (req, res) => {
            const newRoutineData = req.body;
            const result = await DailyRoutineCollection.insertOne(newRoutineData);
            res.send(result);
        });

               // ✅ Get all DailyRoutine Data
        app.get('/dailyRoutine', async (req, res) => {
            const cursor = DailyRoutineCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        });

        
        // ✅ Get all Routine Data
        app.get('/routine', async (req, res) => {
            const cursor = RoutineCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        });




        // ✅ Get all users
        app.get('/users', async (req, res) => {
            const cursor = usersCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        });


              // ✅ Add new users
        app.post('/users', async (req, res) => {
            const newUser = req.body;
            const result = await usersCollection.insertOne(newUser);
            res.send(result);
        });


              // ✅ Add new Task
        app.post('/task', async (req, res) => {
            const newTask = req.body;
            const result = await TaskCollection.insertOne(newTask);
            res.send(result);
        });

              // ✅ Get all Task
              app.get('/task', async (req, res) => {
                const cursor = TaskCollection.find();
                const result = await cursor.toArray();
                res.send(result);
            });


    
              // ✅ Add new Task
        app.post('/submitTask', async (req, res) => {
            const newTask = req.body;
            const result = await SubmitTaskCollection.insertOne(newTask);
            res.send(result);
        });

              // ✅ Get all Task
              app.get('/submitTask', async (req, res) => {
                const cursor = SubmitTaskCollection.find();
                const result = await cursor.toArray();
                res.send(result);
            });
    
    

              // ✅ Add new attendence
        app.post('/actiattendanceve-', async (req, res) => {
            const newTask = req.body;
            const result = await activeAttendanceceCollection.insertOne(newTask);
            res.send(result);
        });

              // ✅ Get all Task
              app.get('/active-attendance', async (req, res) => {
                const cursor = activeAttendanceceCollection.find();
                const result = await cursor.toArray();
                res.send(result);
            });

            
              // ✅ Add new attendence
        app.post('/attendence', async (req, res) => {
            const newTask = req.body;
            const result = await AttendenceCollection.insertOne(newTask);
            res.send(result);
        });

              // ✅ Get all Task
              app.get('/attendence', async (req, res) => {
                const cursor = AttendenceCollection.find();
                const result = await cursor.toArray();
                res.send(result);
            });
    


    

        // ✅ Get student by ID
        app.get('/students/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) };
            const result = await studentCollection.findOne(query);
            res.send(result);
        });



        // ✅ Add new student
        app.post('/students', async (req, res) => {
            const newStudent = req.body;
            const result = await studentCollection.insertOne(newStudent);
            res.send(result);
        });


        // ✅ Add new student
        app.post('/students', async (req, res) => {
            const newStudent = req.body;
            const result = await studentCollection.insertOne(newStudent);
            res.send(result);
        });

        // ✅ Update student by ID
        app.put('/students/:id', async (req, res) => {
            const id = req.params.id;
            const filter = { _id: new ObjectId(id) };
            const options = { upsert: true };
            const updatedStudent = req.body;

            const updateDoc = {
                $set: {
                    name: updatedStudent.name,
                    email: updatedStudent.email,
                    department: updatedStudent.department,
                    semester: updatedStudent.semester,
                    roll: updatedStudent.roll,
                    phone: updatedStudent.phone,
                    address: updatedStudent.address,
                }
            };

            const result = await studentCollection.updateOne(filter, updateDoc, options);
            res.send(result);
        });

        // ✅ Delete student by ID
        app.delete('/students/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) };
            const result = await studentCollection.deleteOne(query);
            res.send(result);
        });

        /**
         * ===============================
         *   Extra Operations (Optional)
         * ===============================
         */

        // ✅ Search students by name (case-insensitive)
        app.get('/students/search/:name', async (req, res) => {
            const name = req.params.name;
            const query = { name: { $regex: name, $options: "i" } };
            const result = await studentCollection.find(query).toArray();
            res.send(result);
        });

        // ✅ Filter students by department
        app.get('/students/department/:dept', async (req, res) => {
            const dept = req.params.dept;
            const query = { department: dept };
            const result = await studentCollection.find(query).toArray();
            res.send(result);
        });

        // ✅ Pagination (limit + skip)
        app.get('/students/page/:page', async (req, res) => {
            const page = parseInt(req.params.page) || 1;
            const limit = 5; // প্রতি পেজে ৫টা student
            const skip = (page - 1) * limit;

            const cursor = studentCollection.find().skip(skip).limit(limit);
            const result = await cursor.toArray();
            res.send(result);
        });

        // ✅ Count total students
        app.get('/students-count', async (req, res) => {
            const count = await studentCollection.estimatedDocumentCount();
            res.send({ total: count });
        });

        // MongoDB connected test
        await client.db("admin").command({ ping: 1 });
        console.log("✅ MongoDB Connected Successfully!");
    } finally {
        // Keeping connection open for server
    }
}
run().catch(console.dir);

app.get('/', (req, res) => {
    res.send('📚 Virtual-Class Student API is running...');
});

app.listen(port, () => {
    console.log(`🚀 Server running on port: ${port}`);
});
