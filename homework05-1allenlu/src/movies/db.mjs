// db.mjs
/* global process */
import mongoose from 'mongoose' 

mongoose.connect(process.env.DSN); 

// my schema goes here!
const MovieSchema = new mongoose.Schema({ // this obj speicifs the fields in our docs and their types 
    title: { type: String, required: true },
    director: { type: String, required: true },
    year: { type: Number, required: true}
}); 

mongoose.model('Movie', MovieSchema);

export {mongoose};