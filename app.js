const {MongoClient} = require('mongodb');
const client = new MongoClient('mongodb://localhost:27017');
// client.connect()
// .then(() => {
//     console.log('Connected to MongoDB');
    
// })
// .catch(err => {
//     console.error('Could not connect to MongoDB', err);
// })
// .finally(() => {
//     client.close();
// });
async function run() {
    try {
        await client.connect();
        console.log('Connected to MongoDB');
        const db = client.db('university');
const students = db.collection('students');
    // const result = await students.insertOne({name: 'far', age: 28,department:
    //  'Networking','year': 4});
    //   console.log('Inserted document with _id:', result.insertedId);

    //insert many
    //  const insertMany = await students.insertMany([
    //   { name: "luu", age: 20, department: "CS", year: 2 },
    //   { name: "Hawa", age: 22, department: "Math", year: 3 },
    //   { name: "muuse", age: 19, department: "Physics", year: 1 }
    // ]);
    // console.log("Inserted many students:", insertMany.insertedCount);


    // all find students
    const allStudents = await students.find().toArray();
    console.log("All Students:", allStudents)
    
    //one students
    // const oneStudent = await students.findOne({name: 'geedi'});
    // console.log("One Student:", oneStudent);


    //all filter students 
    // const CssStudents = await students.find({department:'Css'}).toArray();
    // console.log("css Students:", CssStudents);


    //specific fields
    // const specificFields = await students.find({}, {projection: {name: 1, age: 1,_id: 0}}).toArray();
    // console.log("Specific Fields:", specificFields);
    

    //sort

    // const sortStudents = await students.find().sort({age: 1}).toArray();
    // console.log("Sorted Students:", sortStudents);
    
    //sort
    // const sortStudents2 = await students.find().sort({age: -1}).toArray();
    // console.log("Sorted Students:", sortStudents2);


    //limit
    // const limitStudents = await students.find().limit(2).toArray();
    // console.log("Limited Students:", limitStudents);

    //updateone 

    // const updateResult = await students.updateOne({name: 'muuse'}, {$set: {age: }});
    // console.log("Updated document:", updateResult.modifiedCount);

    //updateMany

    // const updateMany = await students.updateMany({year: 2}, {$set: {name:"samiiro"}});
    // console.log("Updated many documents:", updateMany.modifiedCount);

    //deleteOne
    // const deleteResult = await students.deleteOne({name: 'Hawa'});
    // console.log("Deleted document:", deleteResult.deletedCount);

    //deleteMany
    // const deleteMany = await students.deleteMany({year: 3});
    // console.log("Deleted many documents:", deleteMany.deletedCount);

    

    } catch (err) {
        console.error('Could not connect to MongoDB', err);
    } finally {
        await client.close();
    }
}
run();