export default function loadMenu() {
    const div = document.createElement("div");

    // Create elements
    const title1_elem = document.createElement("h1");
    const title2_elem = document.createElement("h1");
    const subtitle_elem = document.createElement("p");
    const dish_title1 = document.createElement("h3");
    const dish_title2 = document.createElement("h3");
    const dish_title3 = document.createElement("h3");
    const dish_subtitle1 = document.createElement("p");
    const dish_subtitle2 = document.createElement("p");
    const dish_subtitle3 = document.createElement("p");


    // Introduction properties
    title1_elem.textContent = "Menu";
    title2_elem.textContent = "Basilico";
    subtitle_elem.textContent = "Take your pick";
    title1_elem.setAttribute("id","title1");
    title2_elem.setAttribute("id","title2");
    subtitle_elem.setAttribute("id","subtitle");


    // Menu dish element properties
    dish_title1.textContent = "Tagliatelle al Ragù Bolognese";
    dish_title2.textContent = "Pollo alla Cacciatore";
    dish_title3.textContent = "Risotto ai Funghi Porcini";

    dish_subtitle1.textContent = "Slow-cooked beef and pork ragù tossed with fresh egg tagliatelle.";
    dish_subtitle2.textContent = "Tender chicken braised with tomatoes, rosemary, garlic, and Chianti."
    dish_subtitle3.textContent = "Creamy Carnaroli rice cooked with wild porcini mushrooms, white wine, and Parmigiano."

    dish_title1.classList.add("dish-title");
    dish_title2.classList.add("dish-title");
    dish_title3.classList.add("dish-title");

    dish_subtitle1.classList.add("dish-subtitle");
    dish_subtitle2.classList.add("dish-subtitle");
    dish_subtitle3.classList.add("dish-subtitle");



    // Append & return content
    div.append(title1_elem, title2_elem, subtitle_elem, dish_title1, dish_subtitle1, dish_title2, dish_subtitle2, dish_title3, dish_subtitle3);
    return div;
};