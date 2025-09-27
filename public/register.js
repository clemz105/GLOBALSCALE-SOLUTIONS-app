// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-database.js";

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


var fullname = document.getElementById("fullname");
var referral = document.getElementById("refferral"); // Corrected variable name
var email = document.getElementById("email");
var password = document.getElementById("password");
var passwordConfirmation = document.getElementById("password_confirmation");
var phoneNumber = document.getElementById("number");

window.register= function(e){
    e.preventDefault();
    // Get selected values from the dropdowns
    var genderSelect = document.getElementsByName("gender")[0];
    var countrySelect = document.getElementsByName("country_id")[0];
    var currencySelect = document.getElementsByName("currency_id")[0];

    var obj = {
        fullname: fullname.value,
        email: email.value,
        password: password.value,
        password_confirmation: passwordConfirmation.value,
        phoneNumber: phoneNumber.value,
        referral: referral.value,
        gender: genderSelect.value,
        country: countrySelect.value,
        currency: currencySelect.value,
    };

    const app = initializeApp(firebaseConfig);
    const Auth = getAuth();
    const database = getDatabase(app);

    createUserWithEmailAndPassword(Auth, obj.email, obj.password)
        .then(function (userCredential) {
            // Signed up successfully
            var user = userCredential.user;

            // Now, you can store user data in the database
            var userData = {
                fullname: obj.fullname,
                referral: obj.referral,
                email: user.email,
                phoneNumber: obj.phoneNumber,
                password: obj.password,
                gender: obj.gender,
                country: obj.country,
                currency: obj.currency,
            };

            // Reference to the database node where you want to store the data
            var usersRef = ref(database, 'users/' + user.uid);

            // Set the data in the database
            set(usersRef, userData)
                .then(() => {
                    console.log("User data stored in the database:", userData);
                    alert("Signup successful");
                    // Redirect to the profile page after registration
                    // window.location.replace("/profile.html?uid=" + user.uid);
                    window.open("./login.html")
                })
                .catch((error) => {
                    console.error("Error storing user data:", error);
                });
        })
        .catch(function (err) {
            alert("Registration failed");
            console.error("Registration error: " + err.message)
                if (err)
                alert("network issues please try again later")
            
        });

    console.log(obj);
};
