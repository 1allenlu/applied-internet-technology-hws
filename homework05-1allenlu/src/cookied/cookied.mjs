// implement and export the following functions in this file:
// 1. parseCookies 
// 2. manageSession 

import { v4 as uuidv4 } from 'uuid';

const sessions = {} // global variable 
// session ids will be keys, and values will be an object of name / value pairs associated with that session

export function parseCookies(req, res, next){
    const cookieHeader = req.get('Cookie');
    req.hwCookies = {};
    if (!cookieHeader){
        return next();
    }
    const split_cookieHeader = cookieHeader.split(';')
    for (const cookie of split_cookieHeader){
        const [name, value] = cookie.trim().split('=')
        req.hwCookies[name] = value;
    }
    next();
}

export function manageSession(req, res, next){
    let sessionId;

    if (req.hwCookies.sessionId && sessions[req.hwCookies.sessionId]){
        sessionId = req.hwCookies.sessionId;
        console.log(`session already exists: ${sessionId}`);
    }else{ // no sessionId
        sessionId = uuidv4();
        console.log(`session generated: ${sessionId}`);
        sessions[sessionId] = {}
        // res.append('Set-Cookie', 'sessionId=${sessionId}; HttpOnly');
        res.append('Set-Cookie', `sessionId=${sessionId}; HttpOnly`);

    }
    req.hwSession = sessions[sessionId];
    req.hwSession.sessionId = sessionId;
    next();
}