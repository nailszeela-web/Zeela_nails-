// Muestra los avisos con el logo de Zeela. Va ANTES que el SDK de Firebase para que no se dupliquen.
self.addEventListener("push",function(e){
  var p={};
  try{p=e.data?e.data.json():{}}catch(x){return}
  var n=p.notification||{},d=p.data||{};
  var title=n.title||d.title||"",body=n.body||d.body||"";
  if(!title&&!body)return;
  e.stopImmediatePropagation();
  var base=self.registration.scope;
  e.waitUntil(self.registration.showNotification(title||"Zeela Nails",{
    body:body,
    icon:base+"icon-192.png",
    badge:base+"badge-72.png",
    image:n.image||d.image||undefined,
    data:{url:base}
  }));
});
self.addEventListener("notificationclick",function(e){
  e.notification.close();
  var u=(e.notification.data&&e.notification.data.url)||self.registration.scope;
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(function(l){
    for(var i=0;i<l.length;i++){if(l[i].url.indexOf(u)===0&&"focus" in l[i])return l[i].focus()}
    return clients.openWindow(u);
  }));
});
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js","https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");
firebase.initializeApp({apiKey:"AIzaSyBHd1293qsYvV6ixAhEdMHmMU3JKJtTBH0",authDomain:"zeela-eba30.firebaseapp.com",projectId:"zeela-eba30",storageBucket:"zeela-eba30.firebasestorage.app",messagingSenderId:"258511613262",appId:"1:258511613262:web:3c67233e54882e1288021f"});
firebase.messaging();
