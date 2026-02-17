async function getMealsByLetter(letter) {
    const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
    );
    const data = await response.json();
    return data.meals;
}

function countIngredients(meal) {
    let count = 0;

    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        if (ingredient && ingredient.trim() !== "") {
            count++;
        }
    }

    return count;
}

async function findMealWithLeastIngredients() {
    let allMeals = [];

    for (let charCode = 97; charCode <= 122; charCode++) {
        const letter = String.fromCharCode(charCode);
        const meals = await getMealsByLetter(letter);
        if (meals) {
            allMeals = allMeals.concat(meals);
        }
    }

    let minMeal = null;
    let minCount = Infinity;

    allMeals.forEach(meal => {
        const count = countIngredients(meal);

        if (count < minCount) {
            minCount = count;
            minMeal = meal;
        }
    });

    console.log("Meal with least ingredients:", minMeal.strMeal);
    console.log("Number of ingredients:", minCount);
}

findMealWithLeastIngredients();
