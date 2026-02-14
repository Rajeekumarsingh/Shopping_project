const menu = document.querySelector('.fa-bars');
const close = document.querySelector('.fa-xmark');
const list_item = document.querySelector('.list_item');
const formBtn = document.querySelector('.formBtn')

menu.addEventListener('click', ()=>{
    list_item.style.display = 'block';
    close.style.display = 'block';
    menu.style.display = 'none';
    list_item.classList.toggle('show');
});

close.addEventListener('click', ()=>{
    list_item.style.display = 'none';
    close.style.display = 'none';
    menu.style.display = 'block';
});

  document.addEventListener("DOMContentLoaded", function () {
    AOS.init({
        duration: 1000,
        once: true
    });
});

formBtn.addEventListener('click',(e)=>{
    e.preventDefault();
    alert('your form successfully submited!!!!!');
});



