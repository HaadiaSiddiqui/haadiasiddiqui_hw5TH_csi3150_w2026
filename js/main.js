const container = document.getElementById("carContainer")

function displayCars(cars){

container.innerHTML=""

if(cars.length===0){
container.innerHTML="<p>No cars match your filters. Try again.</p>"
return
}

cars.forEach(car=>{

const card=document.createElement("div")
card.className="carCard"

card.innerHTML=`

<h3>${car.year} ${car.make} ${car.model}</h3>
<p><strong>Price:</strong> $${car.price}</p>
<p><strong>Mileage:</strong> ${car.mileage}</p>
<p><strong>Color:</strong> ${car.color}</p>

`

container.appendChild(card)

})

}

displayCars(usedCars)

function applyFilters(){

const minYear=document.getElementById("minYear").value
const maxYear=document.getElementById("maxYear").value
const maxPrice=document.getElementById("maxPrice").value
const maxMileage=document.getElementById("maxMileage").value
const make=document.getElementById("make").value
const color=document.getElementById("color").value

let filtered=usedCars.filter(car=>{

return (!minYear || car.year>=minYear)
&& (!maxYear || car.year<=maxYear)
&& (!maxPrice || car.price<=maxPrice)
&& (!maxMileage || car.mileage<=maxMileage)
&& (!make || car.make===make)
&& (!color || car.color===color)

})

displayCars(filtered)

}