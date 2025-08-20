import mongoose from 'mongoose';

export async function connectDB(){
    try{
        await mongoose.connect("mongodb+srv://test_user:Rlap4uy0NbRSCgXJ@clusterfd.zchu2hz.mongodb.net/?retryWrites=true&w=majority&appName=ClusterFD");
        console.log("Connected to MongoDB Atlas");
    } catch (error) {
        console.log("Error connecting to MongoDB Atlas");
    }
}
