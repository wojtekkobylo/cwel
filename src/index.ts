// import fs from "fs"

import {promises as fsp} from "fs"


console.log("start")

async function saveFile() {
    try{
        await fsp.writeFile("test3.txt", "dane zapisane przez obietnice")
        console.log("Zapisano plik asynch z awaitem")
    }catch(err){
        console.error("Błąd zapisu ", err)

    }
}

saveFile()
















// fs.writeFile("nowyTest.txt",
//     "jakies dane",
//     (err )=> {
//         if (err){
//             console.log("błąd zapisu")
//             return
//         }
//         console.log("zapisano plik asynch z callbackiem")
//     })


// fs.writeFileSync("test.txt", "test1 sync")
// console.log("zapisano 1")
//
// fs.writeFileSync("test.txt", "test2 Witaj sync")
// console.log("zapisano 2")
//
 console.log("end")
//
// const content = fs.readFileSync("test.txt", "utf8")
// console.log(content)
// console.log("end 2")

