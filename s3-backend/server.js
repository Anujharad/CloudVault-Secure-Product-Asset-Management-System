import dotenv from "dotenv";
import Cors from 'cors';
dotenv.config();
import express from 'express';
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import {v4 as uuidv4} from 'uuid';
import connectDB from "./db.js";
import Product from "./models/Product.js";

const app = express();
app.use(Cors());
app.use(express.json());
const s3Client = new S3Client({
    region : 'eu-north-1' ,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
    }
});
 console.log("Bucket Name:", process.env.BUCKET_NAME);


const createPresignedUrl = ({bucket ,key}) => {
    const command  = new PutObjectCommand({
        Bucket: bucket,
        Key: key
    });
    return getSignedUrl(s3Client, command, { expiresIn: 3600 });
}

app.post('/getsignedurl', async (req,res) => {
 console.log(req.body);
const {mime} = req.body;   


const filename = uuidv4() ;

const finalName = `${filename}.${mime}`;

const url = await createPresignedUrl({bucket:process.env.BUCKET_NAME, key: finalName});
 
 console.log('url:', url);
res.json({url: url, finalName: finalName});

})


connectDB();

app.post('/api/products', async(req,res)=>{
    const {name,description, price , filename} = req.body;
     if (!name || !description || !price || !filename) {
        return res.status(400).json({message: 'All fields are required'});

     }
     const product = await Product.create({
            name,
            description,
            price,
            filename
        });

     console.log('Product created:', product);
    res.json({message: 'Product created successfully'});
})


app.get('/api/products', async(req,res)=>{
    const products = await Product.find();
    res.json(products);
})

app.listen(3200, ()=>{
    console.log('Server is running on port 3200');
})

