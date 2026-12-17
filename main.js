let ball = document.getElementById('float-circle');
//Die kode vir die bal se beweging
const up = () => {
  ball.style.bottom = '250px'; 
}
const down = () => {
  ball.style.bottom = '50px'; 
}
document.addEventListener('keydown',up);
document.addEventListener('keyup',down);