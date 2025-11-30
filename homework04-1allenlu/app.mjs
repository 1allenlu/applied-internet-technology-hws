// app.mjs
import express from 'express'; 
// import path from 'path';
import fs from 'fs';
import { Query } from './query.mjs';
import { v4 as uuidv4 } from 'uuid';


const app = express();
let server = null;

// Implement the decorate function
const decorate = (answer, correct) => {
    if (correct) {
        return `<span class="correct-answer">${answer}</span>`;
    } else {
        return `<span class="incorrect-answer">${answer}</span>`;
    }
};

const queries = [];

fs.readFile('code-samples/question-bank.json', 'utf-8', (err, data) => {
    if (err){
        console.log("Error");
    }else{
        const content = JSON.parse(data);
        for (const obj of content){
            const uniqueId = uuidv4();
            const newObj = new Query(uniqueId, obj['question'], obj['genre'], obj['answers']);
            queries.push(newObj);
        }
        server = app.listen(3000);
        console.log("Server started; type CTRL+C to shut down");
        // console.log(queries); 
    }
});

app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
    console.log("Method: ", req.method);
    console.log("Path: ", req.path);
    console.log(req.query);
    next();
});

app.set('view engine', 'hbs');
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.redirect('/quiz');
});

app.get('/questions', (req, res) => {
    // res.render("questions", { queries: queries });
    const content = req.query.search;
    let results = queries;
    if (content){
        results = queries.filter(query => {
            return (query['question'].includes(content)) || (query['genre'] === content) || (query['answers'].some(answer => answer.includes(content)));
        });
    }
    res.render('questions', { queries: results });    
});

app.post('/questions', (req, res) => {
    const question = req.body.question;
    const genre = req.body.genre;
    const answers = req.body.answers;

    const answersArray = answers.split(',').map(answer => answer.trim());

    const uniqueId = uuidv4();
    const newObj = new Query(uniqueId, question, genre, answersArray); // new object 
    queries.push(newObj);
    res.redirect('/questions');
});

app.get('/quiz', (req, res) => {
    const num = Math.random() * queries.length;
    const index = Math.floor(num);
    res.render('quiz', { question: queries[index].question, id: queries[index].id });
});

function processAns(ans, correctAns) {
    const res = [];
    const answersArray = ans.split(',').map(answer => answer.trim());

    const correctAnsLower = correctAns.map(a => a.toLowerCase());

    for (const eachAns of answersArray) {
        let returnVal;
        if (correctAnsLower.includes(eachAns.toLowerCase())) {
            returnVal = decorate(eachAns, true);
        } else {
            returnVal = decorate(eachAns, false);
        }
        res.push(returnVal);
    }
    return res.join(', ');
}

function getStatus(userAnswers, correctAnswers) {
    const userAnsArray = userAnswers.split(',').map(ans => ans.trim().toLowerCase());
    const correctAnsLower = correctAnswers.map(a => a.toLowerCase());

    let correctCount = 0;
    for (const correctAns of correctAnsLower) {
        if (userAnsArray.includes(correctAns)) {
            correctCount++;
        }
    }

    if (correctCount === 0) { // entirely wrong
        return "Incorrect";
    }

    else if (correctCount === correctAnsLower.length && userAnsArray.length === correctAnsLower.length) {
        let allValid = true;
        for (const userAns of userAnsArray) {
            if (!correctAnsLower.includes(userAns)) {
                allValid = false;
                break;
            }
        }
        return allValid ? "Correct" : "Partially Correct";
    }
    else {
        return "Partially Correct";
    }
}

app.post('/quiz', (req, res) => {
    const userAnswer = req.body.answer;
    const questionId = req.body.id;

    const query = queries.find(q => q.id === questionId);

    if (!query) {
        return res.send('Error: Question not found');
    }

    const corrections = processAns(userAnswer, query.answers);
    const status = getStatus(userAnswer, query.answers);

    res.render('quiz', {
        question: query.question,
        id: query.id,
        userAnswer: userAnswer,
        corrections: corrections,
        status: status
    });
});


export{server, app, decorate};