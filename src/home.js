import backgroundImage from './images/restaurant-background.jpg';

export default function loadHome() {
    const div = document.createElement("div");

    // Create elements
    const bg_img = document.createElement("img");
    const title1_elem = document.createElement("h1");
    const title2_elem = document.createElement("h1");
    const subtitle_elem = document.createElement("p");
    const main_btn = document.createElement("button");
    const footer_elem = document.createElement("p");
    const github_link = document.createElement("a");


    // Image properties
    bg_img.src = backgroundImage;
    bg_img.width = "100%";
    bg_img.alt = "Restaurant exterior";

    // Introduction properties
    title1_elem.textContent = "Welcome to";
    title2_elem.textContent = "Basilico";
    subtitle_elem.textContent = "Basilico delivers an elevated Italian dining experience featuring handcrafted dishes made from the finest ingredients. Join us for unforgettable meals and exceptional service in a beautiful, modern setting.";

    // Menu button properties
    main_btn.textContent = "View Menu";

    // Footer properties
    github_link.href = "https://github.com/danbroady";
    github_link.textContent = "Dan";
    github_link.target = "_blank";
    footer_elem.append("Created by ", github_link);

    // Append & return content
    div.append(bg_img, title1_elem, title2_elem, subtitle_elem, main_btn, footer_elem);
    return div;
};