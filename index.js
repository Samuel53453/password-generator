const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let firstPassword = document.getElementById("pw1");
let secondPassword = document.getElementById("pw2");

function generatePassword() {
    let password = ""
    for (let i = 0; i < 14; i++) {
        password += characters[Math.floor(Math.random() * characters.length)]
    }
    return password
}

function renderPasswords() {
    firstPassword.textContent = generatePassword()
    secondPassword.textContent = generatePassword()

}

function copyToClipboard(elementId) {
    let text = document.getElementById(elementId).textContent;
    if (!text) return;

    navigator.clipboard.writeText(text).then(() => {
        alert("Password copied to clipboard!")
    }).catch(err => {
        alert("Failed to copy password: ", err)
    }   )
}