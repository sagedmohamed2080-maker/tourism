// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyChin8tbTxWnV_Vpm6V0hG_6qtakGpY78c",
  authDomain: "project1-2a1b9.firebaseapp.com",
  projectId: "project1-2a1b9",
  storageBucket: "project1-2a1b9.firebasestorage.app",
  messagingSenderId: "394355504407",
  appId: "1:394355504407:web:3d8d75c4ca8656ea9eb352",
  measurementId: "G-QJZT3RH2YQ"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
document.getElementById('contactform').addEventListener('submit',async function (e){
e.preventDefault();
const name= document.getElementById('name').value;
const email= document.getElementById('email').value;
const phone= document.getElementById('phone').value;
const dob= document.getElementById('dob').value;
const message= document.getElementById('message').value;
try{
await db.collection("messages").add({
name,email,phone,dob,message,createdatedAt:new Date()

});
alert("تم ارسال البيانات بنجاح")
document.getElementById("contactform").reset();

}catch(error){
alert("حدث خطأ اثناء الارسال")

}

});