const reg = document.querySelector(".registration");
const username = document.querySelector(".username");
const userpassword = document.querySelector(".userpassword");
const userPhone = document.querySelector(".userPhone");

const usersmas = []

function Close() {
    reg.style.display = 'none'
}

function RegUser() {
    for(i = 0; i <= usersmas.length; i++){
        if(usersmas[i] == undefined){
            // let id = Math.round(Math.random() * 1e10)
            let id = i + 1
            let user = {
                name: username.value,
                passwor: userpassword.value,
                phone: userPhone.value,
                id: id,
            }
            usersmas.push(user)
            Close()
            break
        }
    }
}
