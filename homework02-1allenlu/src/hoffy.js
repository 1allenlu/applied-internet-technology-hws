// hoffy.js
import fs from 'fs';

function getEvenParam(s1, s2, s3,...args){
    const res = [];

    // check no parameter passed in 
    if (arguments.length === 0){
        return res;
    }
    if (s1 !== undefined){
        res.push(s1); 
    }
    if (s3 !== undefined){
        res.push(s3);
    }
    const secondhalf = args.reduce((acc, value, index) => {
        if (index % 2 === 1) { // Changed from 0 to 1
            acc.push(value);
        }
        return acc;
    }, []);

    res.push(...secondhalf);
    return res;
}
getEvenParam('foo', 'bar', 'bazzy', 'qux', 'quxx');
getEvenParam('foo', 'bar', 'baz', 'qux');
getEvenParam();
// console.log(getEvenParam('foo', 'bar', 'bazzy', 'qux', 'quxx')); // --> ['foo', 'bazzy', 'quxx']
// console.log(getEvenParam('foo', 'bar', 'baz', 'qux')); // --> ['foo', 'baz']
// console.log(getEvenParam()); // --> []


function myFlatten(arr2d){
    const result = arr2d.reduce((acc, val) => {
        acc.push(...val);
        return acc;
    }, []);
    return result;
}

// const arr = myFlatten([[1, 2, 3], [4, 5]]);
// console.log(arr);
// arr is [1, 2, 3, 4, 5]


function maybe(fn){
    return function(...args){
        // check if any elements is null / undefined
        const checkBadInputs = args.reduce((acc, val) => {
            if (val === null || val === undefined){
                acc.push(val);
            }
            return acc;

        }, []);
        // if the length is greater than 0 meaning theres bad inputs 
        if (checkBadInputs.length > 0){
            return undefined;
        }
        return fn(...args);
    };
}

function createFullName(firstName, lastName) {
    return `${firstName} ${lastName}`;
}
maybe(createFullName)('Frederick', 'Functionstein'); // Frederick Functionstein
maybe(createFullName)(null, 'Functionstein'); // undefined
maybe(createFullName)('Freddy', undefined); // undefined 
// console.log(maybe(createFullName)('Frederick', 'Functionstein')); // Frederick Functionstein
// console.log(maybe(createFullName)(null, 'Functionstein'));        // undefined
// console.log(maybe(createFullName)('Freddy', undefined));          // undefined 

function filterWith(fn){
    return function(array){
        const newArray = array.filter(fn);
        return newArray; 
    };
}

// original even function that works on Numbers
function even(n) { return n % 2 === 0; }

// create a 'filter' version of the square function
const filterWithEven = filterWith(even);

// now square can work on Arrays of Numbers!
// console.log(filterWithEven([1, 2, 3, 4])); // [2, 4]    

const nums = [1, NaN, 3, NaN, NaN, 6, 7];
const filterNaN = filterWith(n => !isNaN(n));
// console.log(filterNaN(nums)); // [1, 3, 6, 7]

function repeatCall(fn, n, arg){
    // base case 
    if (n === 0){
        return;
    }
    else{
        fn(arg);
        repeatCall(fn, n - 1, arg); 
    }

}

// repeatCall(console.log, 2, "Hello!");
// prints out:
// Hello!
// Hello!

// calls console.log twice, each time passing in only the first argument

// repeatCall(console.log, 2, "foo", "bar", "baz", "qux", "quxx", "corge");

// prints out (again, only 1st arg is passed in):
// foo 
// foo 

function limitCallsDecorator(fn, n){
    let count = n;
    return function(...args){
        if (count > 0){
            count -= 1; 
            return fn(...args);
        }
        else{
            return undefined;
        }
    };
}

const limitedParseInt = limitCallsDecorator(parseInt, 3);
limitedParseInt("423"); // --> 423
limitedParseInt("423"); // --> 423
limitedParseInt("423"); // --> 423
limitedParseInt("423"); // --> undefined

// console.log(limitedParseInt("423") )// --> 423
// console.log(limitedParseInt("423")) // --> 423
// console.log(limitedParseInt("423")) // --> 423
// console.log(limitedParseInt("423")) // --> undefined


function myReadFile(fileName, successFn, errorFn){
    fs.readFile(fileName, "utf-8", (err, data) => {
        if (err){
            return errorFn(err);
        }
        return successFn(data); 
    }); 

}


// Assuming the contents of the file, tests/words.txt is:
// ant bat
// cat dog emu
// fox
const success = (data) => console.log(data);
const failure = (err) => console.log('Error opening file:', err);

// myReadFile('tests/words.txt', success, failure);

// prints out:
// ant bat
// cat dog emu
// fox

// myReadFile('tests/fileDoesNotExist.txt', success, failure);
// The error message would be printed out because the file does not exist:
// Error opening file: ... 


function stringFieldToList(data, key){
    // Spread operator copies all fields
    const newData = { ...data };  
    const stringToModify = data[key];
    const arrayVersion = stringToModify.split(',').map(item => item.trim());
    newData[key] = arrayVersion;
    return newData;
}

const zoo = {
    name: "Bronx Zoo",
    animals: "lions, tigers, giraffes"
};

// const result = stringFieldToList(zoo, "animals");
// console.log(result);
// { name: "Bronx Zoo", animals: ["lions", "tigers", "giraffes"] }

function rowsToObjects(data){
    return data.rows.map(row => {
        return data.headers.reduce((obj, header, index) => {
            obj[header] = row[index];
            return obj; 

        }, {});

    });
  

}

const headers = ['a', 'b', 'c'];
const rows = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
const result = rowsToObjects({ headers, rows });
// console.log(result);
// [{a: 1, b: 2, c: 3}, {a: 4, b: 5, c: 6}, {a: 7, b: 8, c: 9}];



export {
    getEvenParam,
    myFlatten,
    maybe,
    filterWith,
    repeatCall,
    limitCallsDecorator,
    myReadFile,
    stringFieldToList,
    rowsToObjects
};