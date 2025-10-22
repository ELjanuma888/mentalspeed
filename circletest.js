const btn_red = document.getElementById("btnred");
const result = document.getElementById("mensaje");
let tiempo = document.getElementById("temporizador");
let test = document.getElementById("prueba");
let milisegundo = document.getElementById('ms');
let weas = document.getElementById('clasif')
let rein = document.getElementById('new');
let counter = 0.00;


function cambiarColorFondo() { 
    setTimeout (() => { 
    btn_red.style.backgroundColor = 'greenyellow'; 
}, 5000);
    btn_red.style.display = 'block';
}

btn_red.addEventListener('click', function() {
    if (btn_red.style.backgroundColor !== 'greenyellow') {
        result.innerText = 'Muy pronto...';
        result.style.display = 'block';
        //rein.style.display = 'block';
        test.style.display = 'none';
    } else { clearInterval(miIntervalo);
        tiempo.style.display = 'block';
        milisegundo.style.display = 'block';
        weas.style.display = 'block';
        //rein.style.display = 'block';
        test.style.display = 'none';
    }
});

let miIntervalo = setInterval (()=>{
 if (btn_red.style.backgroundColor === 'greenyellow') {
    counter++;
    tiempo.innerText = counter;
 }
}, 1)




 
