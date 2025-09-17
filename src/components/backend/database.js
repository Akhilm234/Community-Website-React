import mysql from 'mysql2';

const db=mysql.createPool({
    host:'sql12.freesqldatabase.com',
    user:'sql12798624',
    password:'ZWsXW6hq9W',
    database:'sql12798624'
});

export default db;