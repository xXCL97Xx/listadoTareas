const input = document.getElementById('ingresar-tareas');
const boton = document.querySelector('button');
const listaDeTarea = document.getElementById('lista-de-tareas');

function agregarTarea() {
  if (input.value){
    let tareaNueva = document.createElement('div');
    tareaNueva.classList.add('tarea');

    let texto = document.createElement('p');
    texto.innerText = input.value;
    tareaNueva.appendChild(texto);

    let iconos = document.createElement('div');
    iconos.classList.add('iconos');
    tareaNueva.appendChild(iconos);

    let completar = document.createElement('i');
    completar.classList.add('bi','bi-check-circle-fill','icono-completar');
    completar.addEventListener('click', completarTarea);

    let eliminar = document.createElement('i');
    eliminar.classList.add('bi','bi-trash-fill','icono-eliminar');
    eliminar.addEventListener('click', eliminarTarea);

    let editar = document.createElement('i');
    editar.classList.add('bi','bi-pencil-fill','icono-editar');
    editar.addEventListener('click', editarTarea);

    iconos.append(completar, eliminar, editar);

    listaDeTarea.appendChild(tareaNueva);

    input.value = '';

  }else{    alert('Por favor ingresa una tarea');
  }
}

function completarTarea(e) {
  let tarea = e.target.parentNode.parentNode; 
  tarea.classList.toggle('completada');
}

function eliminarTarea(e) {
  let tarea = e.target.parentNode.parentNode; 
  tarea.remove();
}
function editarTarea(e) {
  let tarea = e.target.parentNode.parentNode;
  let texto = tarea.querySelector('p');
  let nuevoTexto = prompt('Edita tu tarea:', texto.innerText);
  if (nuevoTexto !== null && nuevoTexto.trim() !== '') {
    texto.innerText = nuevoTexto;
  }
}


boton.addEventListener('click', agregarTarea);

input.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    agregarTarea();
  }
});
