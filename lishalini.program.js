class Cookbook:
    def __init__(self):
        self.recipes = {}

    def add_recipe(self, title, ingredients, instructions):
        """Add a recipe to the cookbook."""
        self.recipes[title] = {
            "ingredients": ingredients,
            "instructions": instructions
        }

    def view_recipe(self, title):
        """View a specific recipe by title."""
        if title in self.recipes:
            recipe = self.recipes[title]
            print(f"\nRecipe for {title}:\n")
            print("Ingredients:")
            for ingredient in recipe['ingredients']:
                print(f"- {ingredient}")
            print("\nInstructions:")
            print(recipe['instructions'])
        else:
            print(f"Sorry, {title} not found in the cookbook.")

    def view_all_recipes(self):
        """View all recipe titles in the cookbook."""
        if not self.recipes:
            print("No recipes in the cookbook yet!")
        else:
            print("\nRecipes in the Cookbook:")
            for title in self.recipes:
                print(f"- {title}")

    def search_by_ingredient(self, ingredient):
        """Search for recipes containing a specific ingredient."""
        found_recipes = []
        for title, recipe in self.recipes.items():
            if ingredient.lower() in [ing.lower() for ing in recipe['ingredients']]:
                found_recipes.append(title)
        
        if found_recipes:
            print(f"\nRecipes containing '{ingredient}':")
            for title in found_recipes:
                print(f"- {title}")
        else:
            print(f"No recipes found with '{ingredient}'.")

# Create an instance of Cookbook
cookbook = Cookbook()

# Add some recipes
cookbook.add_recipe(
    "Pasta Carbonara", 
    ["Pasta", "Eggs", "Pancetta", "Parmesan", "Black Pepper"], 
    "Cook the pasta. Fry pancetta. Mix eggs and cheese, then combine everything with pepper."
)

cookbook.add_recipe(
    "Chicken Salad", 
    ["Chicken", "Lettuce", "Tomatoes", "Cucumber", "Olive Oil"], 
    "Grill the chicken. Chop veggies and combine. Dress with olive oil."
)

# View all recipes
cookbook.view_all_recipes()

# View a specific recipe
cookbook.view_recipe("Pasta Carbonara")

# Search for recipes by ingredient
cookbook.search_by_ingredient("Chicken")
