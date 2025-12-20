const canvas = document.getElementById("particleCanvas")
const canvaCTX = canvas.getContext("2d")

canvas.width = 1920
canvas.height = 1080

let mousePos = { x: 0, y: 0 }


const txt_FPS = document.getElementById("FPS");

//SIMULATION PROPERTIES
const particles = [];
const particleCount = 5;
const gravity = -98;
const properties = 
{
    size: 3,
    color: "#ff3e3eff",
    startingY: 1080,
    jitter_X: 5,
    jitter_Y: 2,
    direction_X: -1, //-1 means 0
    emitterMode : true,
    emiterLocation: [(canvas.width / 2), 500],
    mouseRadius: 500
}


function spawnParticle()
{
    const scale = Math.round((Math.random() * (properties.size * 0.75))) + 1;

    let spawnX = 0;
    let spawnY = 0;
    if (properties.emitterMode)
    {
        spawnX = properties.emiterLocation[0];
        spawnY = properties.emiterLocation[1];

    }
    else
    {
        spawnX = Math.random() * canvas.width;
        spawnY = properties.startingY;
    }

    const distance = 250;

    particles.push({
        x: spawnX + distance,
        y: spawnY - distance,
        vx: ((Math.random() - 0.5) * properties.jitter_X),
        vy: 0,
        size: scale,
        color: properties.color
    });

    particles.push({
        x: spawnX - distance,
        y: spawnY - distance,
        vx: ((Math.random() - 0.5) * properties.jitter_X),
        vy: 0,
        size: scale,
        color: "#33ff00ff"
    });

    particles.push({
        x: spawnX,
        y: spawnY + distance,
        vx: ((Math.random() - 0.5) * properties.jitter_X),
        vy: 0,
        size: scale,
        color: "#00c3ffff"
    });
    
}


//RUNTIME LOOP
let lastTime = performance.now();
let timeElapsed = 0;
let deltaTime = 0;
function worldTime() {
    const now = performance.now();
    deltaTime = (now - lastTime) / 1000;
    lastTime = now;

    timeElapsed += deltaTime;


    for (let i = 0; i < particleCount; i++) {
        spawnParticle();
    }

    updateParticles(deltaTime);
    drawParticles();

    requestAnimationFrame(worldTime);
}

//runs every 0.25 seconds
function updateFPS()
{
    txt_FPS.textContent = `${(Math.round(1 / deltaTime * 10)) / 10} | ${particles.length}`
    setTimeout(() => updateFPS(), 250);
}

//applies basic physics
function updateParticles(dTime) {
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        const paralaxEffect =  p.size / properties.size

        //applies velocity
        //p.vy += gravity * dTime

        //Distance(p.x, p.y, mousePos.x, mousePos.y) <= properties.mouseRadius

        if (true) {
            const f = forceAttraction({ x: p.x, y: p.y }, { x: mousePos.x, y: mousePos.y }, 10)
            p.vx += (f.x * 0.1) * paralaxEffect
            p.vy += (f.y * 10) * paralaxEffect
        }
        p.x += p.vx * paralaxEffect
        p.y += p.vy * dTime * paralaxEffect

         // kills particles when they hit the ground
        if (p.y <= 0) {
            particles.splice(i, 1)
        }
    }
}


//renders particles
function drawParticles() {
    canvaCTX.clearRect(0, 0, canvas.width, canvas.height)

    for (const p of particles) {
        canvaCTX.fillStyle = p.color
        canvaCTX.fillRect(p.x, canvas.height - p.y, p.size, p.size)
    }
}

const debug = document.getElementById('debug')
debug.style.width = `${properties.mouseRadius}px`;
debug.style.height = `${properties.mouseRadius}px`;

function getMousePos(canvas, evt) {
    const rect = canvas.getBoundingClientRect();
    return {
        x: (evt.clientX - rect.left) + (properties.mouseRadius / 3), 
        y: (evt.clientY - rect.bottom) * -1
    };
}


canvas.addEventListener('mousemove', function (event) {
    mousePos = getMousePos(canvas, event);

    //debug.style.transform = `translate(${mousePos.x}px, ${(mousePos.y - (properties.mouseRadius / 2)) * -1}px)`;
    console.log(mousePos);
}, false);


//starts runtime
function load() {
    worldTime();
    updateFPS();

    console.log("page loaded!");
}