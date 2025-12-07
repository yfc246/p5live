let remoteStream;
let p5l;
let myCanvas;
let hasStarted = false;

function setup() {
    myCanvas = createCanvas(400, 300);
    console.log('VIEWER: Setup started');
}

function startViewing() {
    if (hasStarted) {
        console.log('VIEWER: Already started');
        return;
    }
    
    hasStarted = true;
    console.log('VIEWER: Starting...');
    
    // Hide the button
    document.getElementById('startBtn').style.display = 'none';
    
    console.log('VIEWER: Connecting to room...');
    console.log('VIEWER: Server URL:', window.location.origin);
    
    p5l = new p5LiveMedia(this, "CANVAS", myCanvas, "daisyworld", window.location.origin);
    
    console.log('VIEWER: p5LiveMedia created');
    
    p5l.on('ready', () => {
        console.log('VIEWER: Room ready');
    });
    
    p5l.on('stream', (stream, id) => {
        console.log('VIEWER: ✓✓✓ Got stream from broadcaster!', id);
        remoteStream = stream;
        remoteStream.hide();
        
        if (remoteStream.elt) {
            remoteStream.elt.play().catch(e => console.log('Play error:', e));
        }
    });
    
    p5l.on('connection', (id) => {
        console.log('VIEWER: ✓ Connected with peer ID:', id);
    });
    
    p5l.on('disconnect', (id) => {
        console.log('VIEWER: Broadcaster disconnected:', id);
        remoteStream = null;
    });
}

function draw() {
    // background(50);
    
    if (remoteStream) {
        image(remoteStream, 0, 0, width, height);
        fill(0, 255, 0);
        text('RECEIVING STREAM', 10, 20);
    } else if (p5l) {
        fill(255);
        textAlign(CENTER, CENTER);
        text('Waiting for broadcaster...', width/2, height/2);
    }
}


// let remoteStream;
// let p5l;
// let myCanvas;

// function setup() {
//     myCanvas = createCanvas(400, 300);
//     console.log('VIEWER: Setup started');
    

// }

// function startViewing() {
//     console.log('VIEWER: Starting...');
//     startButton.hide(); // Hide button after click
    
//     console.log('VIEWER: Connecting to room...');
//     console.log('VIEWER: Server URL:', window.location.origin);
    
//     p5l = new p5LiveMedia(this, "CANVAS", myCanvas, "daisyworld", window.location.origin);
    
//     console.log('VIEWER: p5LiveMedia created');
    
//     p5l.on('ready', () => {
//         console.log('VIEWER: Room ready');
//     });
    
//     p5l.on('stream', (stream, id) => {
//         console.log('VIEWER: ✓✓✓ Got stream from broadcaster!', id);
//         remoteStream = stream;
//         remoteStream.hide();
//         // Try to play it
//         if (remoteStream.elt) {
//             remoteStream.elt.play().catch(e => console.log('Play error:', e));
//         }
//     });
    
//     p5l.on('connection', (id) => {
//         console.log('VIEWER: ✓ Connected with peer ID:', id);
//     });
    
//     p5l.on('disconnect', (id) => {
//         console.log('VIEWER: Broadcaster disconnected:', id);
//         remoteStream = null;
//     });
// }

// function draw() {
//     background(50);
    
//     if (remoteStream) {
//         image(remoteStream, 0, 0, width, height);
//         fill(0, 255, 0);
//         text('RECEIVING STREAM', 10, 20);
//     } else if (p5l) {
//         fill(255);
//         textAlign(CENTER, CENTER);
//         text('Waiting for broadcaster...', width/2, height/2);
//     }
// }


// let remoteStream;
// let p5l;
// let myCanvas; // Add this

// function setup() {
//     myCanvas = createCanvas(400, 300); // Store canvas reference
//     console.log('VIEWER: Setup started');
//     console.log('VIEWER: Connecting to room...');
//     console.log('VIEWER: Server URL:', window.location.origin);
    
//     // Pass the canvas instead of null
//     p5l = new p5LiveMedia(this, "CANVAS", myCanvas, "daisyworld", window.location.origin);
    
//     console.log('VIEWER: p5LiveMedia created');
    
//     p5l.on('ready', () => {
//         console.log('VIEWER: Room ready');
//     });
    
//     p5l.on('stream', (stream, id) => {
//         console.log('VIEWER: ✓✓✓ Got stream from broadcaster!', id);
//         remoteStream = stream;
//         remoteStream.hide();
//     });
    
//     p5l.on('connection', (id) => {
//         console.log('VIEWER: ✓ Connected with peer ID:', id);
//     });
    
//     p5l.on('data', (data, id) => {
//         console.log('VIEWER: Got data from:', id, data);
//     });
    
//     p5l.on('disconnect', (id) => {
//         console.log('VIEWER: Broadcaster disconnected:', id);
//         remoteStream = null;
//     });
// }

// function draw() {
//     background(50);
    
//     if (remoteStream) {
//         image(remoteStream, 0, 0, width, height);
//         fill(0, 255, 0);
//         text('RECEIVING STREAM', 10, 20);
//     } else {
//         fill(255);
//         textAlign(CENTER, CENTER);
//         text('Waiting for broadcaster...', width/2, height/2);
//     }
// }

