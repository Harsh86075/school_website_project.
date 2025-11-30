// Hero Slider
let slides = document.querySelectorAll('.slide');
let currentSlide = 0;
function showSlide(index) {
slides.forEach((slide,i)=>{slide.classList.remove('active'); if(i===index) slide.classList.add('active');});
}
setInterval(()=>{ currentSlide = (currentSlide+1)%slides.length; showSlide(currentSlide); },4000);


// Login Validations
function studentLogin(){
let user=document.getElementById('studentUser').value;
let pass=document.getElementById('studentPass').value;
if(user==='student1' && pass==='pass123'){ alert('Student Login Successful ✅'); window.location.href='student-dashboard.html'; }
else alert('Invalid Credentials ❌');
}
function teacherLogin(){
let user=document.getElementById('teacherUser').value;
let pass=document.getElementById('teacherPass').value;
if(user==='teacher1' && pass==='teach123'){ alert('Teacher Login Successful ✅'); window.location.href='teacher-dashboard.html'; }
else alert('Invalid Credentials ❌');
}
function libraryLogin(){
let user=document.getElementById('libUser').value;
let pass=document.getElementById('libPass').value;
if(user==='librarian' && pass==='lib123'){ alert('Library Login Successful ✅'); window.location.href='library-dashboard.html'; }
else alert('Invalid Credentials ❌');
}


// Optional: Library Book Filter Example
function filterBooks(){
let input = document.getElementById('bookSearch').value.toUpperCase();
let table = document.getElementById('booksTable');
let tr = table.getElementsByTagName('tr');
for(let i=1;i<tr.length;i++){
let td = tr[i].getElementsByTagName('td')[0];
if(td){ tr[i].style.display = td.innerText.toUpperCase().indexOf(input) > -1 ? '' : 'none'; }
}
}