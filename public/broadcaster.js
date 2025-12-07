let video;
let p5l;

function setup() {
    createCanvas(400, 300);
    console.log('BROADCASTER: Setup started');
    console.log('BROADCASTER: Starting webcam...');
    
    video = createCapture(VIDEO, (stream) => {
        console.log('BROADCASTER: Webcam ready');
        console.log('BROADCASTER: Stream object:', stream);
        console.log('BROADCASTER: Server URL:', window.location.origin);
        
        p5l = new p5LiveMedia(this, "CAPTURE", stream, "daisyworld", window.location.origin);
        
        console.log('BROADCASTER: p5LiveMedia created, broadcasting to "daisyworld"');
        
        p5l.on('ready', () => {
            console.log('BROADCASTER: Room ready');
        });
        
        p5l.on('connection', (id) => {
            console.log('BROADCASTER: ✓ New viewer connected! ID:', id);
        });
        
        p5l.on('data', (data, id) => {
            console.log('BROADCASTER: Got data from:', id, data);
        });
        
        p5l.on('disconnect', (id) => {
            console.log('BROADCASTER: Viewer disconnected:', id);
        });
    });
    
    video.muted = true;
    video.hide();
}

function draw() {
    background(0);
    
    if (video) {
        image(video, 0, 0, width, height);
    }
    
    fill(255, 0, 0);
    ellipse(mouseX, mouseY, 50, 50);
    
    fill(255);
    text('BROADCASTING', 10, 20);
}