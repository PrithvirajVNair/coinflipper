function flipCoin() {
    const random = Math.random();
    if (random < 0.5) {
        timer("Heads")
    } else {
        timer("Tails")
    }
}
function timer(res) {
    const resultDiv = document.getElementById("result");
    i = 5
    let countdown = setInterval(() => {
        i--
        resultDiv.innerText = i
        if (i == 0) {
            clearInterval(countdown);
            resultDiv.innerText = res;
        }
    }, 1000)
}