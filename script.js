const canvas = document.querySelector("canvas")

canvas.width = innerWidth
canvas.height = innerHeight;

const ctx = canvas.getContext("2d")

const cx = canvas.width / 2
const cy = canvas.height
const r = 500

let gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, r)

gradient.addColorStop(0, "rgb(159, 159, 159)")
gradient.addColorStop(0.5, "#252174")
gradient.addColorStop(1, "#252174")

const mousePos = {
    x: null,
    y: null
}

canvas.addEventListener("mousemove", (e) => {
    mousePos.x = e.clientX;
    mousePos.y = e.clientY;
})

canvas.addEventListener("mouseleave", (e) => {
    mousePos.x = null;
    mousePos.y = null;
})


class Particle {
    constructor(x, y, rad, dx, dy, size) {
        this.x = x;
        this.y = y;
        this.originalX = x;
        this.originalY = y;
        this.rad = rad;
        this.dx = Math.random() > 0.5 ? -1 * dx : dx;
        this.dy = Math.random() > 0.5 ? -1 * dy : dy;
        this.size = Math.random() > 0.5 ? -1 * size : size
    }

    draw() {
        ctx.save()
        ctx.globalAlpha = this.rad / 5

        const g = ctx.createRadialGradient(
            this.x, this.y, 0,
            this.x, this.y, 6
        )

        g.addColorStop(0, "white")
        g.addColorStop(1, "rgba(255,255,255,0)")

        ctx.beginPath()
        ctx.arc(this.x, this.y, this.rad, 0, Math.PI * 2, false)
        ctx.fillStyle = g
        ctx.fill()
        ctx.closePath()

        ctx.restore()
    }

    drawLine() {
        ctx.save()

        ctx.globalAlpha = this.rad / 5

        const g = ctx.createRadialGradient(
            this.x, this.y, 0,
            this.x, this.y, 6
        )

        g.addColorStop(0, "white")
        g.addColorStop(1, "rgb(165, 165, 165)")

        ctx.beginPath();
        ctx.moveTo(centeredParticle.x, centeredParticle.y);
        ctx.lineTo(this.x, this.y);
        ctx.strokeStyle = g
        ctx.stroke();

        ctx.restore()
    }

    update() {

        // Limits
        let maxX = this.originalX + 40;
        let minX = this.originalX - 40;
        let maxY = this.originalY;
        let minY = this.originalY - 60;


        this.x += this.dx
        this.y += this.dy
        this.rad += this.size

        if (this.x >= maxX) {
            this.dx = -this.dx
            this.x = maxX
        }

        if (this.x <= minX) {
            this.dx = -this.dx
            this.x = minX
        }

        if (this.y >= maxY) {
            this.dy = -this.dy
            this.y = maxY
        }

        if (this.y <= minY) {
            this.dy = -this.dy
            this.y = minY
        }

        if (this.rad <= 0) {
            this.rad = 0
            this.size = -this.size
        }
        if (this.rad >= 5) {
            this.rad = 5
            this.size = -this.size
        }


        this.draw();
    }
}

let centeredParticle;
let particles;

function init() {
    particles = []
    for (let i = 0; i < 250; i++) {

        const cx = canvas.width / 2
        const cy = canvas.height

        let randomRadius = Math.random() * canvas.width / 2
        const r = randomRadius > 500 ? 500 : randomRadius

        const angle = Math.random() * Math.PI

        const x = cx + r * Math.cos(angle)
        const y = cy - r * Math.sin(angle)

        let rad = Math.random() * 5
        let dx = Math.random() * 0.2 + 0.1
        let dy = Math.random() * 0.2 + 0.1
        let size = Math.random() * 0.05 + 0.01

        particles.push(new Particle(x, y, rad, dx, dy, size))
    }
    centeredParticle = new Particle(canvas.width / 2, canvas.height, 5)
}

init()

function animate() {
    requestAnimationFrame(animate)
    // ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    for (let i = 0; i < particles.length; i++) {
        particles[i].drawLine()
        particles[i].update()
    }
}

animate()

window.onresize = () => {
    canvas.width = innerWidth
    canvas.height = innerHeight;
    init()

    const cx = canvas.width / 2
    const cy = canvas.height
    const r = canvas.width / 2

    gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, r)

    gradient.addColorStop(0, "rgb(159, 159, 159)")
    gradient.addColorStop(0.5, "#252174")
    gradient.addColorStop(1, "#252174")
}