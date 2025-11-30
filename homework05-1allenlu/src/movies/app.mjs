/* global process */
import './config.mjs';
import express from 'express';
import './db.mjs';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import session from 'express-session';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views')); 
app.use(express.urlencoded({ extended: false })); 

// const mongoose = require('mongoose');
const Movie = mongoose.model('Movie');

app.use(session({
    secret: 'add secret keyboard cat here', 
    resave: false, 
    saveUninitialized: true
}))

app.get('/movies/add', (req, res) => {
    res.render('movies-add');

});


app.post('/movies/add', async (req, res) => {
    try {
        const newtitle = req.body.title;
        // console.log(newtitle);
        const newdirector = req.body.director;
        // console.log(newdirector);
        const newyear = req.body.year;
        // console.log(newyear);

        const newMovie = new Movie({
            title: newtitle,
            director: newdirector,
            year: newyear
        });

        await newMovie.save(); // save to db

        if (!req.session.myMovies){
            req.session.myMovies = [];
        }

        req.session.myMovies.push({
            title: req.body.title,
            director: req.body.director, 
            year: req.body.year
        })

        res.redirect('/movies');
    } catch (e) {
        console.log('Error adding a movie', e);
        res.status(500).send();
    }

});

app.get('/mymovies', (req, res) => {
    const myMovies = req.session.myMovies || [];
    res.render('mymovies', {movies:myMovies});

});

app.get('/movies', async (req, res) => {
    try {
        const directorName = req.query.director;

        let searchQuery = {}; 
        if (directorName){
            searchQuery = { director: directorName };
        }
        const movies = await Movie.find(searchQuery);
        res.render('movies', {
            movies:movies, 
            director: directorName
        });
    } catch (e) {
        // send back error status
        console.log("error", e);
        res.status(500).send();
    }
});








app.listen(process.env.PORT ?? 3000);