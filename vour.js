// function keys() {
//     onclick(5)= document.getElementById("5");
//     console.log(keys)
// }
// keys()
function appendValue(val) {
    let outputscreen = document.getElementById("outputscreen");
    outputscreen.textContent += val;
}
function clearDisplay() {
    document.getElementById("outputscreen").textContent = '';
}
function calculate() {
    let outputscreen = document.getElementById("outputscreen");
    try {
        let result = eval(outputscreen.textContent);
        outputscreen.textContent = result;
        // let expression = outputscreen.textContent;
        // expression = expression.replace[(/&times)g, 'x'].replace[(& divide)g, '/'];
    }
    catch {
        outputscreen.textContent = "Error"
    }
}
// (e)
// document.getElementById("plus")
// document.getElementById("minus")
// document.getElementById("multiply")
// document.getElementById("divide")
// document.getElementById("7")
// document.getElementById("8")
// document.getElementById("9")
// document.getElementById("4")
// document.getElementById("5")
// document.getElementById("6")
// document.getElementById("1")
// document.getElementById("2")
// document.getElementById("3")
// document.getElementById("0")
// document.getElementById("dot")
// document.getElementById("clear")
// document.getElementById("enter")
