

// fetch(`https://restcountries.com/v3.1/name/${country}`).then((res) => {
//   res.json().then((data) => {


//     console.log(data);
    
//     let a = data[0]

//     console.log(a.name);
//     console.log(a.capital);
//     console.log(a.altSpellings[5]);
//     console.log(a.flags.png);
//     console.log(a.tld);
//     console.log(a.cca2);
    
    // let b = data[1]
    // console.log(b.name);
    // console.log(b.tld);
    // console.log(b.cca2);
    
    // let c = data[2]
    // console.log(c.name);
    // console.log(c.tld);
    // console.log(c.cca2);
    
    // let d = data[3]
    // console.log(d.name);
    // console.log(d.tld);
    // console.log(d.cca2);
    
    
//   })

// })



let outPutBox = document.querySelector('.outPuts')
let WorldImagBox = document.querySelector('.worldImagBox')


let IMg = document.getElementById('Img')
let Name = document.getElementById('name')
let capiTal = document.getElementById('capital')
let borderR = document.getElementById('borders')
let Lang = document.getElementById('lang')
let rgion = document.getElementById('Region')
let popuLation = document.getElementById('population')
let Currncy = document.getElementById('currency')
let Map = document.getElementById('map')
let timeZone = document.getElementById('timeZone')
let Area = document.getElementById('area')
let search = document.getElementById('searchBtn')
let inPut = document.getElementById('input')



search.addEventListener('click' , () => {
  console.log("clicked");
  if(inPut.value == ""){
    console.warn("Enter something")
  }
  else{

  

  WorldImagBox.style.display = 'none'
let country = inPut.value
dance(country)


async function dance (){
  try{
  let res = await fetch(`https://restcountries.com/v3.1/name/${country}`)
  if(!res.ok){
    console.log("Response not comming");
  }
  outPutBox.style.display = 'flex'
  let data = await res.json()
  let solveData = data[0]
  console.log(solveData);
  // console.log(solveData.name.common);
  IMg.src = solveData.flags.svg
  Name.innerText = solveData.name.common
  capiTal.innerText = solveData.capital[0]
  borderR.innerText = solveData.borders
  rgion.innerText = solveData.continents
  popuLation.innerText = solveData.population
  let languagE  = solveData.languages?
  Object.values(solveData.languages).join(","): "No language Data"
  // console.log(`Lang: ${languagE}`);
   Lang.innerText = languagE

  //  find key from currencies object
   let currenciess =  Object.keys(solveData.currencies)[0]
  
  // we can find value of key
  let currentInfo = solveData.currencies[currenciess]
  let sym = currentInfo.symbol
  let name = currentInfo.name
  Currncy.innerText = `${sym} (${name})`
  
  timeZone.innerText = solveData.timezones
  Area.innerText = solveData.area

  let GoogleMap = solveData.maps.googleMaps
  // let openStreetMap = solveData.maps.openStreetMaps
  // console.log(`${GoogleMap} ${openStreetMap}`);
  Map.href = GoogleMap
} catch(err) {
  console.error(err);
  
}
inPut.value = ''
}

  }


  
})







































// fetch("https://jsonplaceholder.typicode.com/users").then((res) => {
// res.json().then((data) => {
//  let a = data[0]
//  console.log(a.id);
//  console.log(a.username);
//  console.log(a.email);
//  let b = data[1]
//   console.log(b.id);
//  console.log(b.username);
//  console.log(b.email);
  
// })
// })
