importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js","https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");
firebase.initializeApp({apiKey:"AIzaSyBHd1293qsYvV6ixAhEdMHmMU3JKJtTBH0",authDomain:"zeela-eba30.firebaseapp.com",projectId:"zeela-eba30",storageBucket:"zeela-eba30.firebasestorage.app",messagingSenderId:"258511613262",appId:"1:258511613262:web:3c67233e54882e1288021f"});
firebase.messaging();
self.addEventListener("notificationclick",function(e){e.notification.close();e.waitUntil(clients.openWindow(self.registration.scope))});
