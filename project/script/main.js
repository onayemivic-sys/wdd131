// NIGERIAN FOOD COLLECTION

const foods = [
    {
        name: "Jollof Rice",
        image: "images/jollof-rice.jpg",
        category: "rice",
        label: "Rice Dish",
        region: "Popular across Nigeria",
        description:
            "A famous Nigerian rice dish cooked in a rich tomato and pepper sauce, seasoned with traditional spices.",
        
        ingredients: [
            "Rice",
            "Tomatoes",
            "Red bell peppers",
            "Onions",
            "Tomato paste",
            "Vegetable oil",
            "Garlic",
            "Stock or broth",
            "Salt",
            "Black pepper",
            "bay leaves",
            "Thyme",
            "Curry powder",
        ],
        preparation: "Blend tomatoes, red bell peppers, and onions to make a smooth sauce. Heat oil in a pot, sauté garlic and onions, then add the blended sauce and tomato paste. Cook until thickened. Add rice, stock, and seasonings. Cover and simmer until rice is cooked and fluffy and has absorbed the flavors.",

        culture: "Jollof rice is a beloved dish in Nigeria and West Africa, often served at parties, celebrations, and family gatherings. It is a symbol of unity and cultural pride, with each region having its own unique twist on the recipe."
    },

    {
        name: "Egusi Soup",
        image: "images/egusi-soup.jpg",
        category: "soups",
        label: "Traditional Soup",
        region: "Across Nigeria",
        description:
            "A delicious soup prepared with ground melon seeds, leafy vegetables, palm oil and assorted meat.",
        ingredients: [
                "Ground egusi (melon seeds)",
                "Palm oil",
                "Leafy vegetables (spinach, bitter leaf, or ugu)",
                "Assorted meat (beef, goat, or chicken)",
                "Stockfish or dried fish",
                "Onions(OPTIONAL)",
            ],
            preparation: "Heat palm oil in a pot, add chopped onions and sauté. Add assorted meat and cook until browned. Stir in ground egusi and cook for a few minutes. Add stockfish or dried fish, leafy vegetables, and seasonings. Simmer until the soup thickens and the flavors meld together.",
        culture: "Egusi soup is a staple in Nigerian cuisine, enjoyed by many ethnic groups. It is often served with pounded yam, fufu, or rice, and is a dish that brings families together during meals."
    },

    {
        name: "Suya",
        image: "images/suya.jpg",
        category: "grilled",
        label: "Grilled Food",
        region: "Northern Nigeria",
        description:
            "Spicy grilled meat coated with yaji seasoning and traditionally served with onions and fresh vegetables.",
        ingredients: [
                "Beef, chicken, or goat meat",
                "Yaji spice mix (ground peanuts, chili powder, paprika, garlic powder, ginger powder, salt)",
            ],
            preparation: "Marinate the meat in the yaji spice mix for at least 30 minutes. Grill the meat until fully cooked and slightly charred. Serve with chopped onions and fresh vegetables.",
        culture: "Suya is a popular street food in Northern Nigeria, especially in cities like Kano and Maiduguri. It is often enjoyed as a snack or appetizer, particularly during social gatherings and festivals."
    },

    {
        name: "Moi Moi",
        image: "images/moi-moi.jpg",
        category: "snacks",
        label: "Bean Pudding",
        region: "Popular across Nigeria",
        description:
            "A steamed bean pudding made from blended peeled beans, peppers, onions and seasonings.",
        ingredients: [
                "Peeled black-eyed beans",
                "Red bell peppers",
                "Onions",
                "Seasonings",
                "salt",
                "vegetable oil"
            ],
            preparation: "Blend the peeled black-eyed beans with red bell peppers and seasonings. Pour the mixture into a steaming basket and steam for about 30 minutes. Serve hot with a side of salad or plantain.",
        culture: "Moi Moi is a popular snack in Nigeria, especially in the South-West region. It is often enjoyed as a breakfast item or as a side dish with jellof rice,pap,custard or bread."
    },

    {
        name: "Akara",
        image: "images/akara.jpg",
        category: "snacks",
        label: "Bean Fritters",
        region: "Popular across Nigeria",
        description:
            "Crispy fried bean cakes made from blended beans, onions and peppers.",
        ingredients: [
                "Peeled black-eyed beans",
                "Onions",
                "Red bell peppers",
                "Seasonings",
                "salt",
                "vegetable oil"
            ],
            preparation: "Blend the peeled black-eyed beans with onions and red bell peppers. Form the mixture into fritters and deep-fry until golden brown. Serve hot with a side of bread,yam or sweet potato.",
        culture: "Akara is a popular street food in Nigeria, especially in the South-West region. It is often enjoyed as a breakfast item or as a side dish with jellof rice,pap,custard or bread."
    },

    {
        name: "Efo Riro",
        image: "images/efo-riro.jpg",
        category: "soups",
        label: "Vegetable Soup",
        region: "South-West Nigeria",
        description:
            "A rich Yoruba vegetable soup prepared with leafy greens, peppers, palm oil and assorted ingredients.",
        ingredients: [
                "Leafy greens (spinach, ugu, or kale)",
                "Red bell peppers", 
                "Palm oil",
                "meat (beef, goat, or chicken)",
                "Stockfish or dried fish",
                "Onions",
                "Seasonings",
                "salt",
                "vegetable oil"
            ],
            preparation: "Combine all ingredients in a pot and simmer until the vegetables are tender and the flavors are well integrated. Serve hot with a side of bread or rice.",
        culture: "Efo Riro is a beloved Yoruba soup, commonly served during special occasions and family gatherings in South-West Nigeria."
    },

    {
        name: "Pepper Soup",
        image: "images/pepper-soup.jpg",
        category: "soups",
        label: "Traditional Soup",
        region: "Across Nigeria",
        description:
            "A spicy and aromatic soup prepared with meat or fish and a blend of traditional spices.",
        ingredients: [
                "Meat or fish",
                "Traditional spices",
                "ghost pepper",
                "Onions",
                "Seasonings",
                "salt",
            ],
            preparation: "Prepare the meat or fish and combine it with the traditional spices and other ingredients. Simmer until the flavors are well integrated. Serve hot with a side of bread or rice.",
        culture: "Pepper Soup is a traditional dish enjoyed across Nigeria, particularly in the South-West region."
    },


    {
        name: "Ofada Rice",
        image: "images/ofada-rice.jpg",
        category: "rice",
        label: "Rice Dish",
        region: "South-West Nigeria",
        description:
            "Locally grown Nigerian rice traditionally served with ayamase, a spicy green pepper sauce.",
        ingredients: [
                "Locally grown Nigerian rice",
                "Ayamase (spicy green pepper sauce)"
            ],
            preparation: "Cook the rice according to traditional methods and serve it alongside the ayamase sauce.",
        culture: "Ofada Rice is a popular dish in South-West Nigeria, often served during special occasions and family gatherings."
    }
];


// SELECT HTML ELEMENTS

const foodGrid = document.querySelector("#food-grid");
const searchInput = document.querySelector("#food-search");
const filterButtons = document.querySelectorAll(".filter-btn");
const noResults = document.querySelector("#no-results");


// DISPLAY FOOD CARDS

function displayFoods(foodList) {

    foodGrid.innerHTML = "";

    foodList.forEach((food) => {

        const card = document.createElement("article");

        card.classList.add("food-card");

        card.innerHTML = `
            <img
                src="${food.image}"
                alt="${food.name}"
                loading="lazy"
            >

            <div class="food-info">

                <span class="food-category">
                    ${food.label}
                </span>

                <h3>${food.name}</h3>

                <p>${food.description}</p>

                <p class="food-region">
                    ${food.region}
                </p>

                <button
                    class="explore-btn" type="button" data-food="${food.name}">
                    Explore Dish
                </button>

            </div>
        `;

        foodGrid.appendChild(card);

    });

    noResults.hidden = foodList.length !== 0;
}


// CURRENT FILTER

let selectedCategory = "all";


// SEARCH AND FILTER FOODS

function filterFoods() {

    const searchText = searchInput.value
        .toLowerCase()
        .trim();

    const filteredFoods = foods.filter((food) => {

        const matchesSearch =
            food.name.toLowerCase().includes(searchText) ||
            food.description.toLowerCase().includes(searchText) ||
            food.region.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            food.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayFoods(filteredFoods);
}


// FILTER BUTTON EVENTS

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.filter;

        filterFoods();

    });

});


// SEARCH EVENT

searchInput.addEventListener("input", filterFoods);


// MOBILE NAVIGATION

const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#navigation");

menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// CLOSE MOBILE MENU AFTER CLICKING A LINK

navigation.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        navigation.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// AUTOMATIC COPYRIGHT YEAR

document.querySelector("#current-year").textContent =
    new Date().getFullYear();


// INITIAL DISPLAY

displayFoods(foods);

// FOOD DETAILS POPUP FUNCTIONALITY

const foodDialog = document.querySelector("#food-dialog");

const closeDialog = document.querySelector("#close-dialog");


// OPEN THE CORRECT FOOD POPUP

foodGrid.addEventListener("click", (event) => {

    const button = event.target.closest(".explore-btn");

    if (!button) {
        return;
    }

    const foodName = button.dataset.food;

    const selectedFood = foods.find((food) => {
        return food.name === foodName;
    });

    if (!selectedFood) {
        return;
    }


    // DISPLAY FOOD INFORMATION

    document.querySelector("#dialog-image").src =
        selectedFood.image;

    document.querySelector("#dialog-image").alt =
        selectedFood.name;

    document.querySelector("#dialog-category").textContent =
        selectedFood.label;

    document.querySelector("#dialog-title").textContent =
        selectedFood.name;

    document.querySelector("#dialog-description").textContent =
        selectedFood.description;

    document.querySelector("#dialog-region").textContent =
        selectedFood.region;

    document.querySelector("#dialog-preparation").textContent =
        selectedFood.preparation;

    document.querySelector("#dialog-culture").textContent =
        selectedFood.culture;


    // DISPLAY INGREDIENTS

    const ingredientList =
        document.querySelector("#dialog-ingredients");

    ingredientList.innerHTML = "";

    selectedFood.ingredients.forEach((ingredient) => {

        const listItem = document.createElement("li");

        listItem.textContent = ingredient;

        ingredientList.appendChild(listItem);

    });


    // OPEN POPUP

    foodDialog.showModal();

});


// CLOSE POPUP USING X BUTTON

closeDialog.addEventListener("click", () => {

    foodDialog.close();

});


// CLOSE POPUP WHEN CLICKING OUTSIDE THE CONTENT

foodDialog.addEventListener("click", (event) => {

    if (event.target === foodDialog) {

        foodDialog.close();

    }

});

//AUTO COPYRIGHT YEAR

document.querySelector("#current-year").textContent = new Date().getFullYear();

// last modified
document.querySelector("#last-modified").textContent = document.lastModified;