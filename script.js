var text = prompt("so'z yozing:").trim()

var first = text.charAt(0).toLowerCase()
var second = text.charAt(0).toUpperCase()
var third = text.slice(1)

if (text.charAt(0) === first){
    alert(second + third)
} else if (text.charAt(0) === second){
    alert(first + third)
} else {
    alert("xato")
}