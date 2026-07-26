export default function loadAbout() {
    const div = document.createElement("div");

    // Create elements
    const title1_elem = document.createElement("h1");
    const title2_elem = document.createElement("h1");
    const about_elem1 = document.createElement("p");
    const about_elem2 = document.createElement("p");

    // Introduction properties
    title1_elem.textContent = "About";
    title2_elem.textContent = "Basilico";
    title1_elem.setAttribute("id","title1");
    title2_elem.setAttribute("id","title2");

    // About section properties
    about_elem1.textContent = "At Basilico, we bring the vibrant energy of authentic Italian trattorias to life in a stylish, modern setting. Whether you're joining us for a relaxed afternoon lunch or an evening celebration, our warm hospitality makes every visit feel special.";
    about_elem2.textContent = "Our menu features handcrafted pastas, stone-baked pizzas, and prime grilled dishes made from the finest imported and local ingredients. Paired with a curated selection of regional wines, we invite you to sit back and savor the true taste of Italy.";

    // Append & return content
    div.append(title1_elem, title2_elem, about_elem1, about_elem2);
    return div;
};