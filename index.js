const body = document.getElementsByTagName('body')[0]
const text = document.getElementById('result')
function flipCoin() {
    const random = Math.random();
    if (random < 0.5) {
        timer("Heads")
    } else {
        timer("Tails")
    }
}
function timer(res) {
    
    text.style.color = "black"
    const resultDiv = document.getElementById("result");
    i = 4
    let countdown = setInterval(() => {
        i--
        resultDiv.innerText = i
        const red = Math.round(Math.random() * 255)
        const green = Math.round(Math.random() * 255)
        const blue = Math.round(Math.random() * 255)
        const color = `rgb(${red}, ${green}, ${blue}, 0.397)`
        body.style.backgroundColor = color
        if (i == 0) {
            clearInterval(countdown);
            resultDiv.innerText = res;
            text.style.color = "red"
        }
    }, 1000)
}