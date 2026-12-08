const includeLower= true;
const includeUpper = true;
const includNums = true;
const includeSpecialChars = true;

function generatePassword(
    length, 
    includeLower, 
    includeUpper,
    includeNums, 
    includeSpecialChars
){
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const nums = "0123456789";
    const specialChars = "!@#$%^&*()~`_+-=[]\;'.,/?><:\"{}|";

    
    let password = "";
    let allowedChars = "";
    allowedChars += includeLower ? lower : "";
    allowedChars += includeUpper? upper : "";
    allowedChars += includeNums ? nums : "";
    allowedChars += includeSpecialChars ? specialChars : "";

    if(length < 5){
        console.log("Password length must be at least 5!");
        return;
    }
    if(allowedChars.length === 0){
        console.log("Password must include at least 1 set of characters!");
        return;
    }


    for(;password.length <= length;){
        randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }
    
    return password;
}

let random_password = generatePassword(
    20,
    includeLower,
    includeUpper,
    includNums,
    includeSpecialChars,
)

console.log(random_password)