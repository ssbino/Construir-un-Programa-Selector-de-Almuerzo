let lunches = [];

//añadimos un nuevo alimento al final del array
function addLunchToEnd (lunchArray, lunchItem){
  lunchArray.push(lunchItem);
  console.log(`${lunchItem} added to the end of the lunch menu.`);
  return lunchArray;
}

//añadimos un alimento al principio del array
function addLunchToStart (lunchArray, lunchItem){
  lunchArray.unshift(lunchItem);
  console.log(`${lunchItem} added to the start of the lunch menu.`);
  return lunchArray;
}

//si el array esta vacio devolvemos la cadena correspondiente
//si no esta vacio eliminamos el ultimo elemento del array, y se lo asignamos a removeItem
function removeLastLunch (lunchArray){
  if(lunchArray.length===0){
    console.log("No lunches to remove.");
  }else {
    const removeItem = lunchArray.pop();
    console.log(`${removeItem} removed from the end of the lunch menu.`);
  }
  return lunchArray;
} 

//si el array esta vacio devolvemos la cadena correspondiente
//si no esta vacio eliminamos el primer del array, y se lo asignamos a removeItem
function removeFirstLunch(lunchArray) {
  if (lunchArray.length===0){
    console.log("No lunches to remove.");
  } else{
    const removeItem = lunchArray.shift();
    console.log(`${removeItem} removed from the start of the lunch menu.`);
  }
  return lunchArray;
}

//si el array esta vacio devolvemos la cadena correspondiente
//creamos una posicion aleatoria de array y se la asignamos a esa posicion el alimento
function getRandomLunch (lunchArray) {
   if (lunchArray.length===0){
    console.log("No lunches available.");
  } else{
    const randomItem = Math.floor(Math.random() * lunchArray.length);
    const lunchItem = lunchArray[randomItem];
    console.log(`Randomly selected lunch: ${lunchItem}`);
  }
}

//si el array esta vacio devolvemos la cadena correspondiente
//si no lo esta unimos todos los alimentos del array y los mostramos en consola
function showLunchMenu (lunchArray){
  if (lunchArray.length===0){
    console.log("The menu is empty.")
  }else {
    const itemsText = lunchArray.join(", ");
    console.log(`Menu items: ${itemsText}`)
  }
}