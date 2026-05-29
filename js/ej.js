const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let t = 0;
let finished = false;

// ❤️ dibujar contorno
function drawHeart(x, y, size){
    ctx.beginPath();

    for(let i = 0; i < t; i++){
        let angle = i * 0.1;

        let hx = 16 * Math.pow(Math.sin(angle), 3);

        let hy = 13 * Math.cos(angle)
               - 5 * Math.cos(2 * angle)
               - 2 * Math.cos(3 * angle)
               - Math.cos(4 * angle);

        ctx.lineTo(
            x + hx * size,
            y - hy * size
        );
    }

    ctx.strokeStyle = "red";
    ctx.lineWidth = 2;
    ctx.stroke();
}

// ❤️ rellenar corazón al final
function fillHeart(x, y, size){
    ctx.beginPath();

    for(let i = 0; i < 200; i++){
        let angle = i * 0.1;

        let hx = 16 * Math.pow(Math.sin(angle), 3);

        let hy = 13 * Math.cos(angle)
               - 5 * Math.cos(2 * angle)
               - 2 * Math.cos(3 * angle)
               - Math.cos(4 * angle);

        ctx.lineTo(
            x + hx * size,
            y - hy * size
        );
    }

    ctx.fillStyle = "red";
    ctx.fill();
}

// 🎬 animación
function animate(){
    ctx.clearRect(0, 0, 400, 400);

    drawHeart(200, 200, 10);

    t += 2;

    if(t < 200){
        requestAnimationFrame(animate);
    } else {
        // cuando termina → se rellena
        fillHeart(200, 200, 10);
    }
}

animate();

// 💬 BOTONES
let si = document.getElementById("si");
let no = document.getElementById("no");
let mensaje = document.getElementById("mensaje");

si.onclick = function(){
    mensaje.innerHTML = "❤ Sabía que dirías SI ❤";
}

no.onclick = function(){
    mensaje.innerHTML = "😢 Intentemos otra vez";
}