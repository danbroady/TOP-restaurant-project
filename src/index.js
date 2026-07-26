import './styles.css';
import loadHome from './home.js';
import loadMenu from './menu.js';
import loadAbout from './about.js';

const contentDiv = document.querySelector('#content');
contentDiv.appendChild(loadHome());

function renderTab(moduleImport) {
    contentDiv.replaceChildren(moduleImport());
};

const home_btn = document.querySelector('#home-btn');
const menu_btn = document.querySelector('#menu-btn');
const about_btn = document.querySelector('#about-btn');

home_btn.addEventListener('click', () => renderTab(loadHome));
menu_btn.addEventListener('click', () => renderTab(loadMenu));
about_btn.addEventListener('click', () => renderTab(loadAbout));
