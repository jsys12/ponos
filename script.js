// const numbers = [1, 2, 3,  5, 4, 100];

// function processEvens(arr) {
//     // Твой код здесь: используй filter и map
//     arr = arr.filter((number) => {
//         return number % 2 === 0;
//     })
//     arr = arr.map(num => num * 2)
//     return arr
// }

// console.log(processEvens(numbers)); // Ожидаемый вывод: [4, 8]

const b = document.querySelector("#btn")
const text = document.querySelector("#text")

b.addEventListener('click', () => {
    text.textContent = "Кнопка нажата!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!"
    text.style.backgroundColor = `rgb(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255})`
})

const form = document.querySelector('#form')
const email = document.querySelector('#email')

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email_val = email.value;
    if(email_val.includes('@')){
        alert('Влидно')
    } else {
        alert('нивалидна блин')
    }
})  



const res_p = document.querySelector('#result')
const fetch_btn = document.querySelector('#fetch')
fetch_btn.addEventListener('click', fetchData)
async function fetchData() {
    // Твой код здесь: используй fetch, then/await и json()
    fetch('https://jsonplaceholder.typicode.com/todos/1')
    .then(res => res.json())
    .then(result => {
        res_p.innerHTML = result["title"]
        console.log(result)
    })
}

