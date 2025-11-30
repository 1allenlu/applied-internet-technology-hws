// imdb.js
function topRated(records){
    // return the single movie object with the highest ratin

    const newRecords = records.filter(movies => !isNaN(movies["rating"])); 
    const bestMovie = newRecords.reduce((best, current) => {
        return current["rating"] > best["rating"] ? current : best;
    });

    return bestMovie;
}

function genreCounts(records){
    // return an object that maps genre to the count 
    
    // filter for valid records
    const validRecords = records.filter(movie => {
        return Array.isArray(movie.genres) && movie.genres.length > 0;
    });

    return validRecords.reduce((result, movie) => {
        return movie.genres.reduce((acc, genre) => {
            acc[genre] = (acc[genre] || 0) + 1;
            return acc;
        }, result);
    }, {});
}

function getTitlesByGenre(records, genre){
    // filter for valid records
    const validRecords = records.filter(movie => {
        return Array.isArray(movie.genres) && movie.genres.length > 0 && !isNaN(movie.year);
    });

    return validRecords.reduce((result, movie) => {
        return movie.genres.reduce((acc, movieGenre) => {
            if (movieGenre.toLowerCase() === genre.toLowerCase()) {
                acc.push(`${movie.title.toUpperCase()} (${movie.year})`);  
            }
            return acc;
        }, result);
    }, []);
}

function topNGenres(records, n){
    const counts = genreCounts(records); 
    const pairs = Object.entries(counts); // convert from obj to array 
    pairs.sort((a, b) => b[1] - a[1]);
    return pairs.slice(0, n); 
}

export { 
    topRated, 
    genreCounts, 
    getTitlesByGenre, 
    topNGenres 
}; 