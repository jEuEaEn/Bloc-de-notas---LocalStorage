const guardar = document.getElementById("guar")
const eliminar = document.getElementById("eli")
const texto = document.getElementById("tex")
const notas = document.getElementById("not")

notas.innerText = localStorage.getItem("informacion")

guardar.addEventListener("click", () =>{
    
    notas.innerText = texto.value
    localStorage.setItem("informacion",texto.value)

})

eliminar.addEventListener("click", () =>{

    notas.innerText = texto.value
    localStorage.removeItem("informacion")

})
