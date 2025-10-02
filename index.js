async function obtenerDatos(numero) {
    let respuesta = await fetch ("https://dummyjson.com/products/" + numero)
    let datos = await respuesta.json()

    console.log("titulo: "+datos.title)
    console.log("precio: "+datos.price)
    console.log("stock: "+datos.stock)
    console.log("----------------------")
    

}

function getRandomIntInclusive(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1) + min);
}
for (let index = 0; index < 5; index++) {
    let numerorandom = getRandomIntInclusive(1, 194)
    
    obtenerDatos(numerorandom)
    
    
}