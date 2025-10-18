const ferramenta = document.getElementById ('menu-toggle');
const menu = document.getElementById('menu');

ferramenta.addEventListener('click', () => {
    menu.classList.toggle('show');
}); 