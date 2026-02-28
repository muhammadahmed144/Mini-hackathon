// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";;
  import { getAuth,  
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
  } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

import {
  doc,
  setDoc,
  getFirestore,
} from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyAPSRMFtZahJIBSxqywigCrGg0Zamt3mB0",
    authDomain: "healthmate-clinic.firebaseapp.com",
    projectId: "healthmate-clinic",
    storageBucket: "healthmate-clinic.firebasestorage.app",
    messagingSenderId: "959147474643",
    appId: "1:959147474643:web:76b38a72eed9b08b99de26"
  };

  // Initialize Firebase
   const app = initializeApp(firebaseConfig);
const auth = getAuth();

const db = getFirestore(app);

function signupFunction(username, email, password) {
  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      // Signed up
      console.log("signed up successfully");
      const user = userCredential.user;
      // ...

      setDoc(doc(db, "users", user.uid), {
        username: username,
        email: email,
        password: password,
      })
        .then(() => {
          console.log("record saved in database");
        })
        .catch(() => {
          console.log("record have  error in Database");
        });
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      // ..
      console.log(errorCode, "error in signed up process");
      console.log(errorMessage, "error in signed up process");
    });
}


function loginFunction(email, password) {
  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      // Signed in
      const user = userCredential.user;
      // ...
      console.log(user, "signin successfully");
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      console.log(errorCode, "signin phat gaya");
      console.log(errorMessage, "signin phat gaya");
    });
}

function toGetLoggedInUser() {
  const auth = getAuth();
  onAuthStateChanged(auth, (user) => {
    console.log("====>>kya user mila ???");
    if (user) {
      // User is signed in, see docs for a list of available properties
      // https://firebase.google.com/docs/reference/js/auth.user
      const uid = user.uid;

      console.log(uid, "===>jo user login hai, uski user id yeh hai");
      console.log(window.location, "===>>window location");

      if (window.location.pathname !== "/dashboard.html") {
        window.location = "./dashboard.html";
      }
      // ...
    } else {
      // User is signed out
      // ...
      console.log("===>>> user to login hi nahi ha");
      if (
        window.location.pathname == "/login.html" ||
        window.location.pathname == "/signup.html"
      ) {
        console.log(
          "===>>already signup ya login ka page per hoon, kahein or jana ki zaroorat nahi ha",
        );
      } else {
        window.location.pathname = "./login.html";
      }
    }
  });
}

function logoutUser() {
  const auth = getAuth();
  signOut(auth)
    .then(() => {
      // Sign-out successful.
      window.location = "./login.html";
    })
    .catch((error) => {
      // An error happened.
    });
}


export{
  signupFunction,
  loginFunction,
  toGetLoggedInUser,
  logoutUser
}
