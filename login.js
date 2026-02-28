import {loginFunction, toGetLoggedInUser } from "./firebase.js";

toGetLoggedInUser()

const btn = document.querySelector("#loginBtn")
const email = document.querySelector("#email")
const password = document.querySelector("#password")

btn.addEventListener("click", ()=>{
    
    console.log("==>> button is working")
    
    loginFunction(email.value, password.value)
})