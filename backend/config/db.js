import mongoose from "mongoose";

export const  connectDB = async () =>{

    await mongoose.connect('mongodb+srv://fooddeliverydbconnection:EMCVuOcvQRY8JBSo@cluster0.lg0rcek.mongodb.net/').then(()=>console.log("DB Connected"));
   
}

// export const  connectDB = async () =>{

//     await mongoose.connect('mongodb+srv://jahanch61:qwertyuiop1234567890@cluster0.gospkw1.mongodb.net/food-del
//         mongodb+srv://fooddeliverydbconnection:qwertyuiop1234567890@cluster0.lg0rcek.mongodb.net/
//         ').then(()=>console.log("DB Connected"));
   
// }

