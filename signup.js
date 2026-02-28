import {signupFunction, toGetLoggedInUser } from "./firebase.js";

toGetLoggedInUser()

const signup = document.querySelector("#signupBtn")
const fullName = document.querySelector("#username")
const email = document.querySelector("#email")
const password = document.querySelector("#password")

signup.addEventListener("click", ()=>{
    
    console.log("==>> button is working")
    
    signupFunction(fullName.value, email.value, password.value)
})

getOneData.addEventListener("click", () =>{
    getSingleUserData("hAAQ4k0vNPc74zuovRbqlQ1HQui2")
})

getAllData.addEventListener("click", () =>{
    getAllUserDetails()
})


