class Users {
    constructor(fullName, email, age, passerd) {
        this.fullName = fullName;
        this.email = email;
        this.age = age;
        this.passerd = passerd;
    }
}

let user = [];

function FullName(fullName) {
    if (!fullName || fullName.trim() === "") {
        return "invalid input";
    } else if (!/^[\p{L} ]+$/u.test(fullName.trim())) {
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
        return " khas ikon fi passerd hdo @ # - + * /";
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

    let resultPassword = Password(newPassword);

    if (resultPassword !== true) {
        return resultPassword;
    }

    chik_acctont_email.passerd = newPassword;

    return true;
}

function SignUp() {

    let askuserFullName;
    let askuserEmail;
    let askuserAge;
    let askuserPasswerd;
    let askconfirmPassword;

    let testisValid = false;
    while (!testisValid) {
        askuserFullName = prompt("Enter your Full name:");
        let result = FullName(askuserFullName);

        if (result === true) {
            testisValid = true;
        } else {
            console.log(result);
        }
    }

     testisValid = false;

    while (!testisValid) {
        askuserEmail = prompt("Enter your email:");
        let result = Email(askuserEmail);

        if (result === true) {
            testisValid = true;
        } else {
            console.log(result);
        }
    }

    testisValid = false;

    while (!testisValid) {
        askuserAge = prompt("Enter your age:");
        let result = Age(askuserAge);

        if (result === true) {
            testisValid = true;
        } else {
            console.log(result);
        }
    }

    testisValid = false;

    while (!testisValid) {
        askuserPasswerd = prompt("Enter your password:");
        let result = Password(askuserPasswerd);

        if (result === true) {
            testisValid = true;
        } else {
            console.log(result);
        }
    }

    testisValid = false;

    while (!testisValid) {
        askconfirmPassword = prompt("Confirm your password:");

        let result = passerdvalied(
            askuserPasswerd,
            askconfirmPassword
        );

        if (result === true) {
            testisValid = true;
        } else {
            console.log(result);
        }
    }

    const newuser = new Users(
        askuserFullName,
        askuserEmail,
        askuserAge,
        askuserPasswerd
    );

    user.push(newuser);

    console.log("Mrhba bik !!!");
    console.log(user);
}

let test = true;

while (test) {

    let chno_tkhtar = prompt(`
1 - Sign Up
2 - Log In
3 - Change Password
4 - Exit
`);

    if (chno_tkhtar === "1" || chno_tkhtar === "Sign Up") {

        SignUp();

    } else if (chno_tkhtar === "2" || chno_tkhtar === "Log In") {

        let email = prompt("Enter your email:");
        let password = prompt("Enter your password:");

        let result = Login(email, password);

        console.log(result);

    } else if (chno_tkhtar === "3" || chno_tkhtar === "Change Password") {

        let email = prompt("Enter your email:");
        let newPassword = prompt("Enter your new password:");

        let result = ChangePassword(email, newPassword);

        console.log(result);

    } else if (chno_tkhtar === "4" || chno_tkhtar === "Exit") {

        console.log("sir fhalk!");
        test = false;

    } else {

        console.log("rak khtati .. 3awd mra akhra");

    }
}