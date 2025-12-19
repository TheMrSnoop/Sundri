const container = document.getElementById("ScreenContainer");
const txt_FPS = document.getElementById("FPS");

const containerWidth = 2440;
const containerHeight = 1080;

const properties = 
{
    particleVelocity: 0,
    size: 4,
    randomColor: "white",
    startingY: 1080,
    jitter_X: 5,
    jitter_Y: 2,
    direction_X: 0.75
}

const particles = [];

const gravity = -98;

let particleVelocity = 0;

let lastTime = performance.now();
let timeElapsed = 0;
let deltaTime = 0;

function spawnParticle()
{
    const scale = Math.round((Math.random() * 3)) + 1;

    
}

function worldTime() {
    const now = performance.now();
    deltaTime = (now - lastTime) / 1000;
    lastTime = now;

    timeElapsed += deltaTime;

    for (let i = 0; i < 1; i++) {
        let newParticle = document.createElement('div');
        newParticle.classList.add("Particle");

        let randomCordinates_X = (Math.random() * containerWidth);
        let scale = Math.round((Math.random() * 3)) + 1;

        //starting position
        newParticle.style.left = `${randomCordinates_X}px`;
        newParticle.style.bottom = `${properties.startingY}px`;

        //main style
        newParticle.style.width = `${scale}px`;
        newParticle.style.height = `${scale}px`;

        let newColor = generateColor(properties.randomColor);

        newParticle.style.backgroundColor = `rgb(${newColor[0]}, ${newColor[1]}, ${newColor[2]})`;
        particle_freefall(newParticle, (scale / properties.size));

        container.appendChild(newParticle);
    }

    //console.log(`TIME: ${timeElapsed.toFixed(3)}s`);

    requestAnimationFrame(worldTime);
}

function updateFPS()
{
    txt_FPS.textContent = `${(Math.round(1 / deltaTime * 10)) / 10}`
    setTimeout(() => updateFPS(), 250);
}

function generateColor(color)
{
    let targetColor = color.toLowerCase();
    let newColor = [0, 0, 0];
    
    if (targetColor == "white"){
        newColor = [0, 0, 0];
    if (targetColor == "black")
    {
        newColor = [0, 0, 0];
    }
    }
    else
    {
        let r = Math.round(Math.random() * 255);
        let g = Math.round(Math.random() * 255);
        let b = Math.round(Math.random() * 255);

        newColor = [r, g, b];
    }

    return newColor;
}

function applyForce(particle, force, x, y)
{
    let currentX = parseInt(particle.style.left);
    let currentY = parseFloat(particle.style.bottom) || 0;

    particle.style.left = `${currentX + (force * x)}px`;
    particle.style.bottom = `${currentY + (force * y)}px`;
}


function particle_freefall(particle, forceScale)
{
    let currentHeight = parseInt(particle.style.bottom);

    if (currentHeight >= 0)
    {
        applyForce(particle, (gravity * deltaTime) * forceScale, (Math.random() * properties.jitter_X) + properties.direction_X, 1 + (Math.random() * properties.jitter_Y))

        particleVelocity = (gravity * deltaTime) + particleVelocity;

        console.log(particleVelocity);

        setTimeout(() => particle_freefall(particle, forceScale), 10);
    }

}


function load() {
    worldTime();
    updateFPS();

    console.log("page loaded!");

}