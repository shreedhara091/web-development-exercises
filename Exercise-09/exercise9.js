let random = Math.random()
console.log(random)
let a = prompt("Enter the first number ")
let c = prompt("Enter the operator")
let b = prompt("Enter the second sumber")

let obj = {
    "+": "-",
    "*": "+",
    "-": "/",
    "/": "**"
}
if (random > .1) {
    alert(`The result is ${eval(`${a}${c}${b}`)} `)
}
else {
    c = obj[c]
    alert(`The result is ${eval(`${a}${c}${b}`)} `)
}