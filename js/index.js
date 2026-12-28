class Users{
    constructor(fullName,email,age,passerd){
        this.fullName = fullName
        this.email = email 
        this.age = age
        this.passerd = passerd
    }
    
}
let user = []
const askuserFullName = prompt("entry your Full name : ")
const askuserEmail =  prompt("entry your email : ")
const askuserAge =  prompt("entry your age  : ")
const askuserPasswerd =  prompt("entry your passerd  : ")
const newuser = new Users(askuserFullName, askuserEmail,askuserAge,askuserPasswerd)
    user.push(newuser)
    console.log(user) 

function validateFullName(fullName)  {
    if (!fullName  || fullName.trim() === "" ){
        return "invalid input"

    }else if (!/^[\p{L} ]+$/.test(fullName.trim()) && fullName.trim().length > 0 ){
        return "invalid name"
    }else if ( fullName.trim().replace(/\s/g, "").length < 5
    ){
        return "invalid name"
    }else if (!/^[A-Z][a-z]*(?: [A-Z][a-z]*)*$/.test(fullName.trim())) {
    return "invalid format"
}
    return true
}