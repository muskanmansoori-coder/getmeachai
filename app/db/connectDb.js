import mongoose from "mongoose";
const connectDb = async() => {
    try{
const conn = await mongoose.connect("mongodb+srv://muskanmansoori258_db_user:mxU8cdVnK5pNCN44@cluster0.kxzn7wy.mongodb.net/chai?retryWrites=true&w=majority&appName=Cluster0"
    )
console.log(`mongodb connected:${conn.connection.host}`);

   
}catch(error){
        console.log(error.message);
        process.exit(1);
        
    }
}
export default connectDb
