const Count = document.getElementById('count')
const ClickPower = document.getElementById('power')
const AutoClicker = document.getElementById('auto-clicker')
const Doubling = document.getElementById('Doubling')
const Auto = document.getElementById('Auto')
const Progress = document.getElementById("ProgressLiga")

let coin = 1000000
let power = 1
let pricePower = 100
let priceAutoClicker = 10000
let pricedoubling = 1000
let priceautopower = 500

function GetCoin(){
    coin = Math.round(coin + power)
    Count.innerHTML = `${coin}`
}

function ClickPowerUp(){
    if (coin >= pricePower){
        power = power * 1.1
        coin = coin - pricePower
        pricePower = Math.round(pricePower +(pricePower * 0.8 * 5))
        ClickPower.innerHTML = `${pricePower}`
        Count.innerHTML = `${coin}`
    } else {
        alert('У вас недостаочно средств!')
    }
}

function BuyAutoClicker(){
    if (coin >= priceAutoClicker){
        coin = coin - priceAutoClicker
        AutoClicker.innerHTML = `Куплено!`
        Count.innerHTML = `${coin}`


        setInterval(() => {
            coin = coin + 100
            Count.innerHTML = `${coin}`
        }, 1000)
    } else {
        alert('У вас недостаочно средств!')
    }
}

function Buydoubling(){
    if (coin >= pricedouble){
        power = power + 1
        coin = coin - pricedouble
        pricedouble = pricedouble + 500
        double.innerHTML = `${pricedouble}`
        count.innerHTML = `${coin}`
    } else {
        alert('У вас недостаочно средств!')
    }
}

function Autopower(){
    Auto = AP * 2
}

if (coin >= 1000000){
    Progress.innerHTML = 'Золотая Лига'
} else if (coin >= 100000){
    Progress.innerHTML = 'Серебрянная Лига'
} else if (coin >= 10000){
    Progress.innerHTML = 'Бронзовая Лига'
}
