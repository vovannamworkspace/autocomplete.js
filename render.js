import {countries} from "./data.js";
import { filterState } from "./filterState.js";
import {debounce } from './utils.js'

const autocomplete = document.querySelector('.autocomplete')
const input = document.querySelector('input')
const listCountries = document.querySelector('.list')


export function renderListCountries(){
    listCountries.innerHTML = ''
    let count = 0

    countries.forEach(country=>{
    if(filterState.input !== null && filterState.input !== ''){
        if(country.name.toLowerCase().includes(filterState.input.toLowerCase())){
            const element = document.createElement('div')
            element.classList.add('country')
            element.innerHTML = country.name
            element.dataset.code = country.code

            if(count === filterState.currentIndex){
                element.classList.add('selected')
            } else {
                element.classList.remove('selected')
            }

            ++count  
            listCountries.append(element)
        }
    }
    })
}


function renderOpenClose(){
    if(filterState.open){
        listCountries.classList.add('active')
    } else {
        listCountries.classList.remove('active')
    }
}

function renderSelected(){
    const selected = document.querySelector('.selected')
    if(!selected) return
    if(filterState.currentIndex !== 0){
        input.value = selected.textContent
    } 
}

function renderNotFoundResults(){
    const list = listCountries.querySelectorAll('.country')
    if(filterState.open && list.length === 0){
        const element = document.createElement('div')
        element.classList.add('noResults')
        element.textContent = 'No results found'
        listCountries.append(element)
    }
}

function renderHighlight(){
    const lists = listCountries.querySelectorAll('.country')
    if(lists.length === 0) return

    lists.forEach(p=>{
        if(p.textContent.toLowerCase().includes(filterState.input.toLowerCase())){
            const content = p.textContent
            const indexOf = p.textContent.toLowerCase().indexOf(filterState.input.toLowerCase())
            const check = content.slice(indexOf,indexOf + filterState.input.length)

            const textHighlight = content.slice(0,indexOf ) + `<mark>${check}</mark>` + content.slice(indexOf + filterState.input.length )

            p.innerHTML = textHighlight
        }
    })
}

function renderScrollView(){
    const countries = listCountries.querySelectorAll('.country')
    if(countries.length === 0) return

    const country = document.querySelector('.selected');
    
    if(filterState.keyDisplay === 'ArrowDown'){
        if(filterState.currentIndex > 2){  
            listCountries.scrollBy({ top: country.scrollHeight, behavior: 'smooth' });
        } else if(filterState.currentIndex === 0){
            country.scrollIntoView(true)
        } else {
            return 
        }
    }
    
    if(filterState.keyDisplay === 'ArrowUp'){
        if(countries.length - filterState.currentIndex > 3 && filterState.keyDisplay === 'ArrowUp'){
            listCountries.scrollBy({ top: -country.scrollHeight, behavior: 'smooth' });
        } else if(countries.length - filterState.currentIndex === 1){
            country.scrollIntoView(false)
        }
    }
    
        
}

input.addEventListener('input',()=>{
    if(input.value.length >= 2){
        debounce(()=>{
        filterState.input = input.value
        filterState.open = true
        updateUI()
        },300)
    } else {
        debounce(()=>{
        filterState.open = false
        updateUI()
        },0)
    }  
}
    
)

listCountries.addEventListener('click', function(e){
    if(!e.target) return
    console.log(e.target)
    input.value = e.target.innerText
    filterState.open = false
    filterState.currentIndex = 0
    updateUI()
})

window.addEventListener('click', function(e){
    if(!listCountries.contains(e.target)){
        filterState.currentIndex = 0
        filterState.open = false
        updateUI()
    }
})

autocomplete.addEventListener('keydown', e=>{
    const countries = listCountries.querySelectorAll('.country')
    if(countries.length === 0) return

    

    if(e.key === 'ArrowDown'){
        filterState.currentIndex = (filterState.currentIndex + 1)%countries.length 
        filterState.keyDisplay = 'ArrowDown'
        e.preventDefault()
    } else if(e.key === 'ArrowUp'){
        filterState.currentIndex = (filterState.currentIndex -1 + countries.length)%countries.length
        filterState.keyDisplay = 'ArrowUp'
        e.preventDefault()
    } else if(e.key === 'Enter'){
        filterState.open = false
        e.preventDefault()
    } else if(e.key === 'Escape'){
        filterState.currentIndex = 0
        filterState.open = false
        e.preventDefault()
    } else {
        filterState.currentIndex = 0
    }

    updateUI()

})
export function updateUI(){
    renderOpenClose()
    renderListCountries()
    renderSelected()
    renderNotFoundResults()
    renderHighlight()
    renderScrollView()
}

