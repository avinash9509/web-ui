import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.0.0/firebase-auth.js";


const firebaseConfig = {
  apiKey: "AIzaSyBAXecx-kqhEXERtUltggFwZChoso1t310",
  authDomain: "my-learning-dc852.firebaseapp.com",
  projectId: "my-learning-dc852",
  storageBucket: "my-learning-dc852.firebasestorage.app",
  messagingSenderId: "14866479140",
  appId: "1:14866479140:web:0a362db641245d7df380b1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// --- 1. APP ENTRY & AUTH GUARD LOGIC ---
// यह हिस्सा चेक करेगा कि यूजर को किस पेज पर होना चाहिए
onAuthStateChanged(auth, (user) => {
  const path = window.location.pathname;
  
  if (user) {
    // अगर लॉगिन है और गलती से लॉगिन/साइनअप/लोडपेज पर है तो होम भेजो
    if (path.includes("index.html") || path.includes("login.html") || path.includes("signup.html") || path.endsWith("/")) {
      setTimeout(() => {
        window.location.replace('home.html');
      }, 1500);
    }
  } else {
    // अगर लॉगिन नहीं है और होम या सेटिंग्स देखने की कोशिश करे तो लॉगिन भेजो
    if (path.includes("home.html") || path.includes("settings.html")) {
      window.location.replace('login.html');
    }
    // लोडपेज पर है और लॉगिन नहीं है, तो 1.5s बाद लॉगिन पर भेजें
    else if (path.includes("index.html") || path.endsWith("/")) {
      setTimeout(() => {
        window.location.replace('login.html');
      }, 1500);
    }
  }
});

// --- 2. SIGNUP LOGIC ---
const signupbtn = document.getElementById('btn2');

if (signupbtn) {
  signupbtn.addEventListener('click', async (e) => {
    e.preventDefault();
    // .trim() यहाँ लगाया है ताकि फालतू स्पेस की वजह से 'invalid email' न आए
    const email = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      console.log("Account created", userCredential.user.uid);
      alert('Account created successfully');
      window.location.href = 'login.html';
      
    } catch (error) {
      const errorCode = error.code;
      if (errorCode === 'auth/email-already-in-use') {
        alert("यह ईमेल पहले से इस्तेमाल में है।");
      } else if (errorCode === 'auth/weak-password') {
        alert("पासवर्ड कम से कम 6 अक्षर का रखें।");
      } else if (errorCode === 'auth/invalid-email') {
        alert("ईमेल का फॉर्मेट सही नहीं है। (Check @ and .com)");
      } else {
        alert("Error: " + error.message);
      }
    }
  });
}

// --- 3. LOGIN LOGIC ---
const loginbtn = document.getElementById('btn');

if (loginbtn) {
  loginbtn.addEventListener('click', async (e) => {
    e.preventDefault();
    const email = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      console.log("Logged in:", result.user.uid);
      alert("Login successfully, wait a sec");
      setTimeout(() => {
        window.location.href = 'home.html';
      }, 1000);
      
    } catch (error) {
      const errorCode = error.code;
      if (errorCode === 'auth/invalid-credential') {
        alert("ईमेल या पासवर्ड गलत है।");
      } else if (errorCode === 'auth/user-not-found') {
        alert("इस ईमेल से कोई अकाउंट नहीं मिला।");
      } else {
        alert("Error: " + error.message);
      }
    }
  });
}

// --- 4. NAVIGATION & UI ANIMATIONS ---
const stgbkbtn = document.getElementById('stgbkbtn');
if (stgbkbtn) {
  stgbkbtn.addEventListener('click', () => {
    window.location.href = 'home.html';
  });
}

const snbtn = document.getElementById('snbtn');
const wrapper = document.getElementById('wrapper');

if (snbtn && wrapper) {
  snbtn.style.cursor = "pointer";
  snbtn.addEventListener('click', (e) => {
    e.preventDefault();
    wrapper.style.animation = 'shrinkinganim 0.5s ease-in-out forwards';
    wrapper.addEventListener('animationend', () => {
      window.location.href = "login.html";
    }, { once: true });
  });
}

const lnbtn = document.getElementById('lnbtn');
const wrapper2 = document.getElementById('wrapper2');

if (lnbtn && wrapper2) {
  lnbtn.style.cursor = "pointer";
  lnbtn.addEventListener('click', (e) => {
    e.preventDefault();
    wrapper2.style.animation = 'shrinkinganim 0.5s ease-in-out forwards';
    wrapper2.addEventListener('animationend', () => {
      window.location.href = "signup.html";
  });
});
}