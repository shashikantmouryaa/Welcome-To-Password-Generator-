class Password {
    constructor() {
    }


    genStrongPass(len) {
        let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        let sym = "!@#$%^&*()"
        let genpass = "";
        for (let i = 0; i < len; i++) {
            let gchar = Math.floor(Math.random() * chars.length);
            genpass += chars[gchar]
        }
        for (let i = 0; i < len; i++) {
            let gsym = Math.floor(Math.random() * sym.length);
            genpass += sym[gsym]
        }
        return genpass
    }

    //     genStrongPass(len) {
    //     let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    //     let sym = "!@#$%^&*()";
    //     let genpass = "";

    //     // safety check
    //     if (len < 3) {
    //         return "Length must be at least 3";
    //     }

    //     // 🔹 start symbol
    //     genpass += sym[Math.floor(Math.random() * sym.length)];

    //     // 🔹 middle characters (len - 2)
    //     for (let i = 0; i < len - 2; i++) {
    //         let gchar = Math.floor(Math.random() * chars.length);
    //         genpass += chars[gchar];
    //     }

    //     // 🔹 end symbol
    //     genpass += sym[Math.floor(Math.random() * sym.length)];

    //     return genpass;
    // }

    genWeakPass(len) {
        let char = "abcdefghijklmnopqrstuvwxyz";
        let num = "0123456789";
        let genC = "";
        let genN = "";
        for (let i = 0; i < len; i++) {
            let gchar = Math.floor(Math.random() * char.length);
            genC += char[gchar];
        }

        for (let i = 0; i < len; i++) {
            let gnum = Math.floor(Math.random() * num.length);
            genN += num[gnum];

        }
        return genC + genN
    }

    // genWeakPass(letterCount, numberCount) {

    //     let letters = "abcdefghijklmnopqrstuvwxyz";
    //     let numbers = "0123456789";
    //     let result = "";

    //     let totalLength = letterCount + numberCount;

    //     for (let i = 0; i < totalLength; i++) {
    //         if (i < letterCount) {
    //             // letters first
    //             result += letters[Math.floor(Math.random() * letters.length)];
    //         } else {
    //             // numbers after
    //             result += numbers[Math.floor(Math.random() * numbers.length)];
    //         }
    //     }

    //     return result;
    // }

    genCommonPass() {
        const commonPasswords = [
            "123456",
            "123456789",
            "12345",
            "12345678",
            "password",
            "qwerty",
            "abc123",
            "111111",
            "123123",
            "admin",
            "letmein",
            "welcome",
            "iloveyou",
            "monkey",
            "dragon",
            "sunshine",
            "football",
            "princess",
            "login",
            "passw0rd",
            "master",
            "hello",
            "freedom",
            "whatever",
            "trustno1"
        ];

        let randomIndex = Math.floor(Math.random() * commonPasswords.length);
        return commonPasswords[randomIndex];
    }

}

// let pass = new Password();
// let strongPass = pass.genStrongPass(8);
// document.getElementById("gStrongPass").innerHTML =
//     `Strong Password is : ${strongPass}`;

// let weakPass = pass.genWeakPass(5);
// document.getElementById("gWeakPass").innerHTML =
//     `Weak Password is : ${weakPass}`;

// let commonPass = pass.genCommonPass();
// document.getElementById("gCommonPass").innerHTML =
//     `Common Password is : ${commonPass}`;


// console.log(`Password Is Common : ${pass.genCommonPass()}`);
// console.log(`Password Is Weak : ${pass.genWeakPass(5)}`);
// console.log(`Password Is Strong : ${pass.genStrongPass(8)}`);


function subform() {
    let Strp = document.getElementById("Strp").checked;
    let Weakp = document.getElementById("Weakp").checked;
    let Commp = document.getElementById("Commp").checked;

    let pass = new Password();

    if (Strp) {
        let strongPass = pass.genStrongPass(8);
        document.getElementById("gStrongPass").innerHTML =
            `Strong Password is : <span class="strong-pass">${strongPass}</span>`;
    }

    if (Weakp) {
        let weakPass = pass.genWeakPass(5);
        document.getElementById("gWeakPass").innerHTML =
            `Weak Password is : <span class="strong-pass">${weakPass}</span>`;
    }

    if (Commp) {
        let commonPass = pass.genCommonPass();
        document.getElementById("gCommonPass").innerHTML =
            `Common Password is : <span class="strong-pass">${commonPass}</span>`;
    }

    if (!Strp && !Weakp && !Commp) {
        alert("Please select at least one ❌");
    }
}

function resetForm() {
    // Reset checkboxes
    document.getElementById("Strp").checked = false;
    document.getElementById("Weakp").checked = false;
    document.getElementById("Commp").checked = false;

    // Clear output text
    document.getElementById("gStrongPass").innerHTML = "";
    document.getElementById("gWeakPass").innerHTML = "";
    document.getElementById("gCommonPass").innerHTML = "";
}
