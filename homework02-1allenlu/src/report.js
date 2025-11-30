// report.js
import { readFile } from 'fs';
import { parse } from 'csv-parse'; 
import { stringFieldToList } from './hoffy.js'; 
import { topRated, genreCounts, getTitlesByGenre, topNGenres } from './imdb.js';
import { RootElement, RectangleElement, TextElement } from './drawing.js';


function transformMovie(rawMovie) {

    let movie = { ...rawMovie }; // first make a copy 

    // Convert string lists to arrays 
    movie = stringFieldToList(movie, "genres");
    movie = stringFieldToList(movie, "directors");
    movie = stringFieldToList(movie, "actors");

    // Convert strings to numbers
    movie.year = parseInt(movie.year);
    movie.rating = parseFloat(movie.rating);
    movie.votes = parseInt(movie.votes);
    movie.run_time = parseInt(movie.run_time);

    return movie;
}



const filePath = process.argv[2]; // store the file path here 
readFile(filePath, 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading file:', err);
        return;
    }
    parse(data, { columns: true }, (parseErr, rows) => {
        if (parseErr) {
            console.error('Error parsing CSV:', parseErr);
            return;
        }
        const transformedRows = rows.map(transformMovie);

        //print top rated movie
        console.log('Top rated movie:');
        console.log(topRated(transformedRows));

        // print Drama titles  
        console.log('\nDrama titles:');
        console.log(getTitlesByGenre(transformedRows, 'Drama'));

        // print top 5 genres
        console.log('\nTop 5 genres:');
        console.log(topNGenres(transformedRows, 5));        
        
        // get top 5 genres data
        const top5Genres = topNGenres(transformedRows, 5);

        const svg = new RootElement();
        svg.addAttrs({ width: 600, height: 400 });

        // Chart settings
        const barWidth = 80;
        const barGap = 20;
        const maxCount = top5Genres[0][1]; // highest count
        const maxBarHeight = 300;

        top5Genres.map(([genre, count], index) => {
            const x = 50 + index * (barWidth + barGap);
            const barHeight = (count / maxCount) * maxBarHeight;
            const y = 350 - barHeight; // bars grow upward

            // Create rectangle (bar)
            const bar = new RectangleElement(x, y, barWidth, barHeight, 'blue');
            svg.addChild(bar);

            // Create text label
            const label = new TextElement(x + 10, y - 10, 14, 'black', `${genre}, ${count}`);
            svg.addChild(label);

            return null; // map expects a return value
        });

        // Write to file
        svg.write('genres.svg', () => {
            console.log('Wrote genres.svg');
        });
       
    });
});

