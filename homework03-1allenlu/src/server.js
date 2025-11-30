import * as webLib from './web-lib.js';
import * as path from "path";
import * as fs from "fs";

import { fileURLToPath } from 'url';

// TODO: configure and start server
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

fs.readFile(path.join(__dirname, 'config.json'), 'utf8', (err, data) => {
    if (err) {
        console.error('Error: ', err);
        return;
    }
    const content = JSON.parse(data);
    const rootDir = content["root_directory"];
    const rootDirFull = path.join(__dirname, "..", rootDir);
    const redirectMap = content["redirect_map"];

    const server = new webLib.HTTPServer(rootDirFull, redirectMap);
    server.listen(3000, 'localhost');

    // Add error handling for the server
    server.server.on('error', (err) => {
        console.error('Server error:', err);
    });

});


