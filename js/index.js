class Users {
    constructor(fullName, email, age, passerd) {
        this.fullName = fullName;
        this.email = email;
        this.age = age;
        this.passerd = passerd;
    }
}

let user = [];

const askuserFullName = prompt("entry your Full name : ");
const askuserEmail = prompt("entry your email : ");
const askuserAge = prompt("entry your age  : ");
const askuserPasswerd = prompt("entry your passerd  : ");
const askconfirmPassword = prompt("Confirm your password");

const newuser = new Users(
    askuserFullName,
    askuserEmail,
    askuserAge,
    askuserPasswerd
);

function FullName(fullName) {
    if (!fullName || fullName.trim() === "") {
        return "invalid input";
    } else if (!/^[\p{L} ]+$/u.test(fullName.trim()) && fullName.trim().length > 0) {
        return "invalid name";
    } else if (fullName !== fullName.trim()) {
        return "invalid name spaces";
    } else if (fullName.trim().replace(/\s/g, "").length < 5) {
        return "invalid name";
    } else if (!/^[A-Z][a-z]*(?: [A-Z][a-z]*)*$/.test(fullName.trim())) {
        return "invalid format";
    }
    return true;
}

function Email(email) {
    if (!email) {
        return "input is null";
    } else if (email !== email.trim()) {
        return "invalid email spaces";
    } else if (email.trim().replace(/\s/g, "").length < 10) {
        return "invalid email";
    } else if (email !== email.toLowerCase()) {
        return "invalid email uppercase";
    } else if (email.split("@").length !== 2) {
        return "invalid email";
    } else if (user.some(u => u.email === email)) {
        return "email already exists";
    }
    return true;
}

function Age(age) {
    if (!age) {
        return "input is null";
    } else if (age.includes(" ")) {
        return "remove spaces";
    } else if (age.length > 2 || age !== age.replace(/\D/g, "")) {
        return "age invalid";
    }
    return true;
}

function Password(password) {
    if (!password) {
        return "input is null";
    } else if (password !== password.trim() || password.includes(" ")) {
        return "invalid password spaces";
    } else if (password.length < 7) {
        return "length not valid";
    } else if (
        !password.includes("/") &&
        !password.includes("*") &&
        !password.includes("+") &&
        !password.includes("-") &&
        !password.includes("#") &&
        !password.includes("@")
    ) {
        return "password must contain @ # - + * /";
    }
    return true;
}

function passerdvalied(password, confirmPassword) {
    if (confirmPassword !== password) {
        return "password not match";
    }
    return true;
}

function Login(email, password) {
    let chik_acctont_email = user.find(e => e.email === email);

    if (!chik_acctont_email) {
        return "Email not found";
    }

    let chik_accton_password = chik_acctont_email.passerd;

    if (chik_accton_password !== password) {
        return "Wrong password";
    }

    return true;
}

function ChangePassword(email, newPassword) {
    let chik_acctont_email = user.find(e => e.email === email);

    if (!chik_acctont_email) {
        return "i dont have email";
    }

    chik_acctont_email.passerd = newPassword;

    return true;
}
let chno_tkhtar = prompt(`
1 - Sign Up
2 - Log In
3 - Change Password
4 - Exit
`);
if (chno_tkhtar == "Sign Up" || chno_tkhtar == "1") {


} else if (chno_tkhtar == "Log In" || chno_tkhtar == "2") {

} else if (chno_tkhtar == "Change Password" || chno_tkhtar == "3") {

} else if (chno_tkhtar == "Exit" || chno_tkhtar == "4") {

}

let resultffullName = FullName(askuserFullName);
console.log(resultffullName);

let resultEmail = Email(askuserEmail);
console.log(resultEmail);

let resultAge = Age(askuserAge);
console.log(resultAge);

let resultPasserd = Password(askuserPasswerd);
console.log(resultPasserd);

let resultconfermPasserd = passerdvalied(
    askuserPasswerd,
    askconfirmPassword
);
console.log(resultconfermPasserd);

if (
    resultffullName === true &&
    resultEmail === true &&
    resultAge === true &&
    resultPasserd === true &&
    resultconfermPasserd === true
) {
    user.push(newuser);
    console.log(user);
} else {
    console.log("Sign Up Failed");
}
