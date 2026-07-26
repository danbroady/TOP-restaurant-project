import loadMenu from './menu.js';

export default function loadHome() {
    const div = document.createElement("div");

    // Create elements
    const title1_elem = document.createElement("h1");
    const title2_elem = document.createElement("h1");
    const subtitle_elem = document.createElement("p");
    const main_btn = document.createElement("button");

    // Introduction properties
    title1_elem.textContent = "Welcome to";
    title2_elem.textContent = "Basilico";
    subtitle_elem.textContent = "Basilico delivers an elevated Italian dining experience featuring handcrafted dishes made from the finest ingredients. Join us for unforgettable meals and exceptional service in a beautiful, modern setting.";
    title1_elem.setAttribute("id","title1");
    title2_elem.setAttribute("id","title2");
    subtitle_elem.setAttribute("id","subtitle");

    // Menu button properties
    main_btn.textContent = "View Menu";
    main_btn.addEventListener('click', () => renderTab(loadMenu));

    function renderTab(moduleImport) {
        const contentDiv = document.querySelector('#content');
        contentDiv.replaceChildren(moduleImport());
    };

    // Append & return content
    div.append(title1_elem, title2_elem, subtitle_elem, main_btn);
    return div;
};