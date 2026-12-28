class Users {
    constructor(fullName, email, age, passerd) {
        this.fullName = fullName
        this.email = email
        this.age = age
        this.passerd = passerd
    }

}
let user = []
const askuserFullName = prompt("entry your Full name : ")
const askuserEmail = prompt("entry your email : ")
const askuserAge = prompt("entry your age  : ")
const askuserPasswerd = prompt("entry your passerd  : ")
const newuser = new Users(askuserFullName, askuserEmail, askuserAge, askuserPasswerd)
user.push(newuser)
console.log(user)
//*fullName
function FullName(fullName) {
    if (!fullName || fullName.trim() === "") {
        return "invalid input"
    } else if (!/^[\p{L} ]+$/.test(fullName.trim()) && fullName.trim().length > 0) {
        return "invalid name"
    } else if (fullName.trim().replace(/\s/g, "").length < 5
    ) {
        return "invalid name"
    } else if (!/^[A-Z][a-z]*(?: [A-Z][a-z]*)*$/.test(fullName.trim())) {
        return "invalid format"
    }
    return true
}
//*fullName
function Email(email) {
    if (!email
    ) {
        return "input is null"
    } else if (email !== email.trim()) {
        return "invalid email spacesl"
    } else if (email.trim().replace(/\s/g, "").length < 10
    ) {
        return "invalid email"
    } else if (email !== email.toLowerCase()) {
        return "invalid email uppercase"
    } else if (email.split("@").length !== 2) {
        return 'invalid email '
    } else if (user.some(u => u.email === email)) {
        return "emil dija alredy"
    }
    return true
}
function Age(age) {
    if (!age) {
        return "input is null"
    } else if (age.includes(" ")) {
        return "rmoeve spaces "
    } else if (age.length > 2 || age !== age.replace(/\D/g, '')) {
        return "age invalid "
    }
    return true
}
function Password(password) {
    if (!password) {
        return "input is null"
    } else if (password !== password.trim()  ||  password.includes(" ")  ) {
        return "invalid email spacesl"
    }else if (password.length < 7){
        return "length not valied"

    }else if (!password.includes("/") && !password.includes("*") 
         && !password.includes("+") && !password.includes("-") &&
         !password.includes("#")  && !password.includes("@")  ){
        return "dont accipet @ # - + * /"
    }
    return true
}
function passerdvalied(password, confirmPassword){
        if (confirmPassword !== password  ){
            return "password not match"
        }
        return true
}
const 