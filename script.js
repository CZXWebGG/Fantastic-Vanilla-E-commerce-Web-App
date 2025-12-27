document.addEventListener('DOMContentLoaded', () => {
var bar = document.getElementById('bar');
var nav = document.getElementById('navbar');

if(bar && nav) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    });
}});