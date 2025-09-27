// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-analytics.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { getDatabase, ref, push, set } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-database.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBhwxdFc3a-cUIDbOQAUWCks88CCjE-98I",
    authDomain: "wealthlinksolutionsteam-72dfb.firebaseapp.com",
    databaseURL: "https://wealthlinksolutionsteam-72dfb-default-rtdb.firebaseio.com",
    projectId: "wealthlinksolutionsteam-72dfb",
    storageBucket: "wealthlinksolutionsteam-72dfb.appspot.com",
    messagingSenderId: "571059741271",
    appId: "1:571059741271:web:3cabe639ef99e075c1b912",
    measurementId: "G-M9V8FL81FS"
  };

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const Auth = getAuth();
const database = getDatabase(app);

// Getting all the objects of the HTML
var email = document.getElementById("email");
var password = document.getElementById("password");

window.login=function (e) {
    e.preventDefault();
    var obj = {
        email: email.value,
        password: password.value
    };

    signInWithEmailAndPassword(Auth, obj.email, obj.password)
        .then(function (success) {
            alert("Logged in successfully");
            window.location.replace("./work/dashboard.html");

            // Now, you can store login data in the database
            var loginData = {
                email: obj.email,
            };

            // Reference to the database node where you want to store the login data
            var loginsRef = ref(database, 'logins');

            // Push the data to generate a unique key
            var newLoginRef = push(loginsRef);

            // Set the data in the database
            set(newLoginRef, loginData)
                .then(() => {
                    console.log("Login data stored in the database:", loginData);
                    window.open("./work/dashboard.html");
                })
                .catch((error) => {
                    console.error("Error storing login data:", error);
                });
        })
        .catch(function (err) {
         alert("Login error: " + err.message);
        });

    console.log(obj);
};
