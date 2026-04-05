const recipeData = {
  pasta: {
    name: "Classic Italian Pasta",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800",
    description:
      "A traditional Italian pasta dish that brings the flavors of Italy to your kitchen. This recipe combines fresh ingredients with time-honored techniques to create a comforting and delicious meal.",
  },
  pizza: {
    name: "Margherita Pizza",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800",
    description:
      "The classic Margherita pizza, named after Queen Margherita of Italy. This simple yet delicious pizza features fresh mozzarella, tomato sauce, and basil.",
  },
  sushi: {
    name: "California Roll Sushi",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800",
    description:
      "A popular Western-style sushi roll that's perfect for beginners. This inside-out roll features crab, avocado, and cucumber.",
  },
  tacos: {
    name: "Mexican Street Tacos",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800",
    description:
      "Authentic Mexican street tacos that are bursting with flavor. These simple yet delicious tacos feature seasoned meat, fresh cilantro, and onions.",
  },
  curry: {
    name: "Thai Green Curry",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800",
    description:
      "A fragrant and spicy Thai curry that combines coconut milk with green curry paste, vegetables, and your choice of protein.",
  },
};

//  <div class="recipe-content">
//   <img
//     class="recipe-image"
//     alt="Classic Italian Pasta"
//     src="https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800"
//   />
//   <div class="recipe-details">
//     <h2>Classic Italian Pasta</h2>
//     <p>
//       A traditional Italian pasta dish that brings the flavors of Italy to your
//       kitchen. This recipe combines fresh ingredients with time-honored
//       techniques to create a comforting and delicious meal.
//     </p>
//   </div>
// </div>

// Use the HTML above to create a function that creates a card to display the recipe with image, title and description

// Use querySelector/querySelector ONLY to select existing html elements
// when you're selecting class, use dot, when selecting ID, use hashtag(#)
// How do we select item inside an object? Dot notation or Bracket Notation
       // example: Dot notation: recipeData.pasta, Bracket Notation: recipeData["pasta"]

function displayRecipe(currentRecipe) {

    // Step 1: Get the element to connect to the new card we're creating
    const section = document.querySelector("#recipeInfo")

    // Step 2: Select the recipe to display from recipeData
     const ourRecipe = recipeData[currentRecipe]

     // Clear the existing card
     section.innerHTML = ""
   
    // Let's start building the html card

    // Step 3: The first DIV of the HTML card
    const mainDiv = document.createElement("div")
    mainDiv.className = "recipe-content"

    // Step 4: Create image
    const image = document.createElement("img")
    image.className = "recipe-image"
    image.alt = ourRecipe.name
    image.src = ourRecipe.image

    // Step 5: Second Div
    const childDiv = document.createElement("div")
    childDiv.className = "recipe-details"

    // Step 6: H2
    const recipeName = document.createElement("h2")
    recipeName.textContent = ourRecipe.name

    // Step 7: <p>
    const recipeDesc = document.createElement("p")
    recipeDesc.textContent = ourRecipe.description

    // Step 8: Connect/Combine all of them
    section.append(mainDiv)

    mainDiv.append(image)
    mainDiv.append(childDiv)

    childDiv.append(recipeName)
    childDiv.append(recipeDesc)

    return section
    
}

// We need a function to help us handle the click event

function handleClick(event) {
    // The job of handleClick function is to select the clicked button, remove "active" class
    // from all buttons, add the active class to the selected button,
    // then call the displayRecipe function and give the name of the selected button

    // Ignore anything that does NOT have button class
    const button = event.target;
    if (!button.classList.contains("button")) return

    // If the event.target has "button" class, loop through all of them and remove "active" class
    document.querySelectorAll(".button").forEach((btn) => {
        btn.classList.remove("active")
    })

    // Now, add the "active" class to the selected button
    button.classList.add("active")

    // Create a variable for the selected recipe name then call the displayRecipe function
    const recipeName = button.dataset.recipe
    displayRecipe(recipeName)

}

// We need event listener
const recipeNav = document.querySelector("#recipeNav")
recipeNav.addEventListener("click", handleClick)

// The first one to show when the page loads

displayRecipe("pasta")