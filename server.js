import express from 'express';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import path from 'path';
import { fileURLToPath } from 'url';

let app = express();
let server = http.createServer(app);
let port = process.env.PORT || 3000;

let __filename = fileURLToPath(import.meta.url);
let __dirname = path.dirname(__filename);

// Serve static files from public folder
app.use(express.static('public'));

// DEFAULT ROUTE - Viewers go here
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'viewer.html'));
});

// BROADCAST ROUTE - Only you use this
app.get('/broadcast', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'broadcaster.html'));
});

server.listen(port, () => {
    console.log('Server listening on port', port);
});


/* -------------------------------------------------------------------------- */
/*             webRTC socket(with p5 livemedia) example code from             */
/*       https://github.com/vanevery/p5LiveMedia/blob/master/server.js        */
/* -------------------------------------------------------------------------- */

let rooms = {};

// let io = new SocketIOServer(server);
let io = new SocketIOServer(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});


io.sockets.on('connection', function (socket) {
    console.log(Date.now(), socket.id, "New client");

    socket.on('room_connect', function(room) {
        console.log(Date.now(), socket.id, room, 'room_connect');
        if (!rooms.hasOwnProperty(room)) {
            console.log(Date.now(), socket.id, "room doesn't exist, creating it");
            rooms[room] = [];
        }
        rooms[room].push(socket);
        socket.room = room;
        
        let ids = [];
        for (let i = 0; i < rooms[socket.room].length; i++) {
            ids.push(rooms[socket.room][i].id);
        }
        console.log(Date.now(), socket.id, "ids length: " + ids.length);
        socket.emit('listresults', ids);
    });

    socket.on('list', function() {
        let ids = [];
        for (let i = 0; i < rooms[socket.room].length; i++) {
            ids.push(rooms[socket.room][i].id);
        }
        console.log(Date.now(), socket.id, "ids length: " + ids.length);
        socket.emit('listresults', ids);			
    });
    
    socket.on('signal', (to, from, data) => {
        let found = false;
        for (let i = 0; i < rooms[socket.room].length; i++) {
            if (rooms[socket.room][i].id == to) {
                rooms[socket.room][i].emit('signal', to, from, data);
                found = true;
                break;
            }				
        }	
    });
            
    socket.on('disconnect', function() {
        console.log(Date.now(), socket.id, "Client has disconnected");
        if (rooms[socket.room]) {
            let which = -1;
            for (let i = 0; i < rooms[socket.room].length; i++) {
                if (rooms[socket.room][i].id != socket.id) {
                    rooms[socket.room][i].emit('peer_disconnect', socket.id);
                } else {
                    which = i;
                }
            }		
            if (which >= 0 && rooms[socket.room][which].id == socket.id) {
                rooms[socket.room].splice(which,1);
            }
        }
    });
});


// import express from 'express';
// import http from 'http';
// import { Server as SocketIOServer } from 'socket.io';

// const app = express();
// const server = http.createServer(app);
// const io = new SocketIOServer(server, {
//     cors: {
//         origin: "*",
//         methods: ["GET", "POST"]
//     }
// });

// const port = 3000;

// // Serve static files from "public" folder
// app.use(express.static('public'));

// let rooms = {};

// io.sockets.on('connection', function (socket) {

//     console.log(Date.now(), socket.id, "New client");

//     socket.on('room_connect', function(room) {
//         console.log(Date.now(), socket.id, room, 'room_connect');

//         if (!rooms.hasOwnProperty(room)) {
//             console.log(Date.now(), socket.id, "room doesn't exist, creating it");
//             rooms[room] = [];
//         }
//         rooms[room].push(socket);
//         socket.room = room;

//         let ids = [];
//         for (let i = 0; i < rooms[socket.room].length; i++) {
//             ids.push(rooms[socket.room][i].id);
//         }
//         console.log(Date.now(), socket.id, "ids length: " + ids.length);
//         socket.emit('listresults', ids);
//     });

//     socket.on('list', function() {
//         let ids = [];
//         for (let i = 0; i < rooms[socket.room].length; i++) {
//             ids.push(rooms[socket.room][i].id);
//         }
//         console.log(Date.now(), socket.id, "ids length: " + ids.length);
//         socket.emit('listresults', ids);
//     });

//     socket.on('signal', (to, from, data) => {
//         let found = false;
//         for (let i = 0; i < rooms[socket.room].length; i++) {
//             if (rooms[socket.room][i].id == to) {
//                 rooms[socket.room][i].emit('signal', to, from, data);
//                 found = true;
//                 break;
//             }
//         }
//     });

//     socket.on('disconnect', function() {
//         console.log(Date.now(), socket.id, "Client has disconnected");
//         if (rooms[socket.room]) {
//             let which = -1;
//             for (let i = 0; i < rooms[socket.room].length; i++) {
//                 if (rooms[socket.room][i].id != socket.id) {
//                     rooms[socket.room][i].emit('peer_disconnect', socket.id);
//                 } else {
//                     which = i;
//                 }
//             }
//             if (which > -1) {
//                 rooms[socket.room].splice(which, 1);
//             }
//         }
//     });
// });

// server.listen(port, function() {
//     console.log('Server listening on port ' + port);
// });


