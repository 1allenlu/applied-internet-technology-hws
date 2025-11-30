// query.mjs
import { v4 as uuidv4 } from 'uuid';
class Query{
    constructor(id, question, genre, answers){
        this.id = id;
        this.question = question;
        this.genre = genre;
        this.answers = answers;
    }
}

const uniqueId = uuidv4();
const query = new Query(
    uniqueId,
    "Which movies are based on books written by J.R.R. Tolkien?",
    "film",
    ["The Lord of the Rings", "The Hobbit"]
);

console.log(query.id); // a26fcbd8-e1d2-4dd6-9595-d888a172536f
console.log(query.question); // Which movies are based on books written by J.R.R. Tolkien?
console.log(query.genre); // film
console.log(query.answers); // ["The Lord of the Rings", "The Hobbit"]

export{Query};