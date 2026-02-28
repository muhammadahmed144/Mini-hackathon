import {logoutUser } from "./firebase.js";
const logout = document.querySelector("#logout")
    
    logout.addEventListener('click', () => {
    console.log("logout huwa")
    logoutUser()
})
