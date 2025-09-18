import "bootstrap/dist/css/bootstrap.css"
import type { jsonform } from "../convert";


const kiiratas = async () =>{
  const response = await fetch("/ratings.json");
  const data = await response.json() as jsonform
  console.log(data)


  const h1 = document.createElement('h1');
  h1.innerHTML = 'A felsoroltak játékok össz átlaga: ' + data.averageRating.toFixed(2);
  //console.log(data.averageRating)
  document.getElementById('cim')!.appendChild(h1)
  document.getElementById('app')!.className = 'd-flex flex-row bd-highlight mb-3 flex-wrap'

  data.games.forEach(element => {
    let card = document.createElement('div')
    card.className = 'card'
    card.style.width = '18rem'
    let cardbody = document.createElement('div')
    cardbody.className = 'card-body'
    let cardtitle = document.createElement('h5')
    cardtitle.className = 'card-title'
    cardtitle.innerHTML = element.name
    let cardrating = document.createElement('p')
    cardrating.className = 'card-text'
    if (element.rating <= 1.4) {
      card.style.backgroundColor = 'lightyellow'
      cardrating.innerHTML = '⭐'
      cardbody.appendChild(cardtitle)
      cardbody.appendChild(cardrating)
      card.appendChild(cardbody)
    }else if (element.rating <= 2.4) {
      card.style.backgroundColor = 'lightyellow'
      cardrating.innerHTML = '⭐⭐'
      cardbody.appendChild(cardtitle)
      cardbody.appendChild(cardrating)
      card.appendChild(cardbody)
    }else if (element.rating <= 3.4) {
      card.style.backgroundColor = 'lightyellow'
      cardrating.innerHTML = '⭐⭐⭐'
      cardbody.appendChild(cardtitle)
      cardbody.appendChild(cardrating)
      card.appendChild(cardbody)
    }else if (element.rating <= 4.4) {
      if (element.rating < 4) {
        card.style.backgroundColor = 'lightyellow'
        cardrating.innerHTML = '⭐⭐⭐⭐'
        cardbody.appendChild(cardtitle)
        cardbody.appendChild(cardrating)
        card.appendChild(cardbody)
      }
      cardrating.innerHTML = '⭐⭐⭐⭐'
      cardbody.appendChild(cardtitle)
      cardbody.appendChild(cardrating)
      card.appendChild(cardbody)
    }else if (element.rating <= 5) {
      cardrating.innerHTML = '⭐⭐⭐⭐⭐'
      if (element.rating >= 4.8) {
      card.style.backgroundColor = 'green'
      cardbody.appendChild(cardtitle)
      cardbody.appendChild(cardrating)
      card.appendChild(cardbody)
      } else{
        cardbody.appendChild(cardtitle)
        cardbody.appendChild(cardrating)
        card.appendChild(cardbody)
      }
    }
    document.getElementById('app')!.appendChild(card)

  });
}



const init = () =>{
  kiiratas()
}

document.addEventListener('DOMContentLoaded', init)