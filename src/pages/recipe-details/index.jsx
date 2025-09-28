import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import RecipeHero from './components/RecipeHero';
import RecipeTabs from './components/RecipeTabs';
import IngredientsTab from './components/IngredientsTab';
import InstructionsTab from './components/InstructionsTab';
import NutritionTab from './components/NutritionTab';
import ReviewsTab from './components/ReviewsTab';
import FloatingTimer from './components/FloatingTimer';
import ActionButtons from './components/ActionButtons';

const RecipeDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('ingredients');
  const [servings, setServings] = useState(4);
  const [isFavorited, setIsFavorited] = useState(false);
  const [activeTimers, setActiveTimers] = useState({});
  const [isLoading, setIsLoading] = useState({});

  // Mock recipe data
  const recipe = {
    id: 1,
    title: "Mediterranean Herb-Crusted Salmon with Quinoa Pilaf",
    description: `A healthy and flavorful dish featuring fresh Atlantic salmon with a Mediterranean herb crust, served alongside a fluffy quinoa pilaf with roasted vegetables. This recipe combines omega-3 rich fish with protein-packed quinoa for a nutritious and satisfying meal that's perfect for weeknight dinners or special occasions.`,
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=600&fit=crop",
    difficulty: "Medium",
    cookTime: 35,
    prepTime: 15,
    totalTime: 50,
    originalServings: 4,
    rating: 4.7,
    reviewCount: 127,
    cuisine: "Mediterranean",
    mealType: "Dinner",
    dietaryTags: ["Gluten-Free", "High-Protein", "Heart-Healthy"]
  };

  const ingredients = [
    {
      id: 1,
      name: "Fresh Atlantic salmon fillets",
      quantity: 1.5,
      unit: "lbs",
      notes: "Skin-on, about 6 oz per fillet",
      substitutions: ["Arctic char fillets", "Steelhead trout fillets", "Cod fillets (adjust cooking time)"]
    },
    {
      id: 2,
      name: "Quinoa",
      quantity: 1,
      unit: "cup",
      notes: "Rinsed and drained",
      substitutions: ["Brown rice", "Wild rice", "Bulgur wheat"]
    },
    {
      id: 3,
      name: "Fresh basil leaves",
      quantity: 0.25,
      unit: "cup",
      notes: "Chopped",
      substitutions: ["Dried basil (1 tbsp)", "Fresh oregano", "Fresh parsley"]
    },
    {
      id: 4,
      name: "Fresh oregano",
      quantity: 2,
      unit: "tbsp",
      notes: "Chopped",
      substitutions: ["Dried oregano (2 tsp)", "Fresh thyme", "Italian seasoning"]
    },
    {
      id: 5,
      name: "Garlic cloves",
      quantity: 3,
      unit: "cloves",
      notes: "Minced",
      substitutions: ["Garlic powder (1 tsp)", "Shallots (2 tbsp minced)"]
    },
    {
      id: 6,
      name: "Extra virgin olive oil",
      quantity: 3,
      unit: "tbsp",
      notes: "Divided",
      substitutions: ["Avocado oil", "Grapeseed oil"]
    },
    {
      id: 7,
      name: "Lemon",
      quantity: 1,
      unit: "large",
      notes: "Zested and juiced",
      substitutions: ["Lime", "Orange (reduce quantity)"]
    },
    {
      id: 8,
      name: "Cherry tomatoes",
      quantity: 1,
      unit: "cup",
      notes: "Halved",
      substitutions: ["Grape tomatoes", "Diced regular tomatoes"]
    },
    {
      id: 9,
      name: "Red bell pepper",
      quantity: 1,
      unit: "medium",
      notes: "Diced",
      substitutions: ["Yellow bell pepper", "Orange bell pepper"]
    },
    {
      id: 10,
      name: "Red onion",
      quantity: 0.5,
      unit: "medium",
      notes: "Diced",
      substitutions: ["Yellow onion", "Shallots (2 large)"]
    },
    {
      id: 11,
      name: "Vegetable broth",
      quantity: 2,
      unit: "cups",
      notes: "Low sodium",
      substitutions: ["Chicken broth", "Water with bouillon cube"]
    },
    {
      id: 12,
      name: "Sea salt",
      quantity: 1,
      unit: "tsp",
      notes: "To taste",
      substitutions: ["Kosher salt", "Table salt"]
    },
    {
      id: 13,
      name: "Black pepper",
      quantity: 0.5,
      unit: "tsp",
      notes: "Freshly ground",
      substitutions: ["White pepper", "Mixed peppercorns"]
    },
    {
      id: 14,
      name: "Panko breadcrumbs",
      quantity: 0.5,
      unit: "cup",
      notes: "For crust",
      substitutions: ["Regular breadcrumbs", "Crushed crackers", "Almond flour (gluten-free)"]
    }
  ];

  const instructions = [
    {
      id: 1,
      instruction: "Preheat your oven to 400°F (200°C). Line a baking sheet with parchment paper and lightly oil it with olive oil.",
      duration: null,
      tips: "Using parchment paper prevents sticking and makes cleanup easier.",
      temperature: "400°F (200°C)"
    },
    {
      id: 2,
      instruction: "Rinse quinoa in a fine-mesh strainer under cold water until water runs clear. In a medium saucepan, heat 1 tablespoon olive oil over medium heat. Add diced red onion and cook until softened, about 3-4 minutes.",
      duration: 4,
      tips: "Rinsing quinoa removes the bitter saponin coating for better flavor.",
      temperature: null
    },
    {
      id: 3,
      instruction: "Add diced bell pepper to the saucepan and cook for another 2-3 minutes. Add minced garlic and cook for 30 seconds until fragrant.",
      duration: 3,
      tips: "Don\'t let the garlic burn as it will become bitter.",
      temperature: null
    },
    {
      id: 4,
      instruction: "Add rinsed quinoa to the saucepan and stir to coat with oil and vegetables. Pour in vegetable broth, add half the salt, and bring to a boil. Reduce heat to low, cover, and simmer for 15 minutes.",
      duration: 15,
      tips: "Don't lift the lid during cooking to maintain steam and ensure even cooking.",
      temperature: null
    },
    {
      id: 5,
      instruction: "While quinoa cooks, prepare the herb crust. In a small bowl, combine panko breadcrumbs, chopped basil, oregano, lemon zest, remaining salt, and pepper. Drizzle with 1 tablespoon olive oil and mix until evenly moistened.",
      duration: 5,
      tips: "The oil helps the breadcrumbs brown beautifully and stick to the salmon.",
      temperature: null
    },
    {
      id: 6,
      instruction: "Pat salmon fillets dry with paper towels and season both sides with salt and pepper. Place skin-side down on the prepared baking sheet. Brush tops with remaining olive oil and lemon juice.",
      duration: 3,
      tips: "Dry fish ensures better browning and prevents the crust from sliding off.",
      temperature: null
    },
    {
      id: 7,
      instruction: "Press the herb breadcrumb mixture evenly onto the top of each salmon fillet, creating a thick crust. Bake for 12-15 minutes, or until fish flakes easily with a fork and internal temperature reaches 145°F (63°C).",
      duration: 15,
      tips: "Don\'t overcook salmon as it will become dry. The flesh should be opaque and flake easily.",
      temperature: "145°F (63°C) internal"
    },
    {
      id: 8,
      instruction: "When quinoa timer goes off, remove from heat and let stand covered for 5 minutes. Then fluff with a fork and stir in halved cherry tomatoes and remaining lemon juice. Taste and adjust seasoning.",
      duration: 5,
      tips: "Letting quinoa rest allows it to finish cooking and become fluffy.",
      temperature: null
    },
    {
      id: 9,
      instruction: "Serve the herb-crusted salmon immediately over the quinoa pilaf. Garnish with fresh herbs and lemon wedges if desired.",
      duration: null,
      tips: "Serve immediately while the crust is still crispy for the best texture.",
      temperature: null
    }
  ];

  const nutrition = {
    calories: 485,
    protein: 38,
    carbohydrates: 42,
    fat: 18,
    fiber: 6,
    sugar: 8,
    sodium: 520,
    cholesterol: 75,
    vitaminC: 45,
    iron: 4,
    calcium: 85
  };

  const allergens = ["Fish"];

  const reviews = [
    {
      id: 1,
      author: "Sarah Mitchell",
      avatar: "https://randomuser.me/api/portraits/women/32.jpg",
      rating: 5,
      title: "Perfect weeknight dinner!",
      comment: `This recipe has become a regular in our dinner rotation. The herb crust is absolutely delicious and the quinoa pilaf is so flavorful. My family loves it and it's healthy too! I've made it at least 6 times now and it never disappoints.`,
      date: "2024-09-15T18:30:00Z",
      verified: true,
      helpful: 23,
      wouldMakeAgain: true,
      cookingTime: 45
    },
    {
      id: 2,
      author: "Michael Chen",
      avatar: "https://randomuser.me/api/portraits/men/45.jpg",
      rating: 4,
      title: "Great flavors, easy to follow",
      comment: `The instructions were very clear and easy to follow. The salmon came out perfectly cooked and the herb crust added such a nice texture. I substituted brown rice for quinoa and it worked well. Will definitely make again!`,
      date: "2024-09-10T20:15:00Z",
      verified: true,
      helpful: 18,
      wouldMakeAgain: true,
      cookingTime: 50
    },
    {
      id: 3,
      author: "Emma Rodriguez",
      avatar: "https://randomuser.me/api/portraits/women/28.jpg",
      rating: 5,
      title: "Restaurant quality at home",
      comment: `Wow! This tasted like something from a fancy restaurant. The combination of herbs is perfect and the quinoa pilaf is so much better than plain rice. My husband was impressed and he's usually hard to please with fish dishes.`,
      date: "2024-09-05T19:45:00Z",
      verified: true,
      helpful: 31,
      wouldMakeAgain: true,
      cookingTime: 40
    }
  ];

  const tabs = [
    {
      id: 'ingredients',
      label: 'Ingredients',
      icon: 'ShoppingCart',
      count: ingredients?.length
    },
    {
      id: 'instructions',
      label: 'Instructions',
      icon: 'List',
      count: instructions?.length
    },
    {
      id: 'nutrition',
      label: 'Nutrition',
      icon: 'Activity',
      count: null
    },
    {
      id: 'reviews',
      label: 'Reviews',
      icon: 'Star',
      count: reviews?.length
    }
  ];

  useEffect(() => {
    // Check if recipe is favorited (mock localStorage check)
    const favorites = JSON.parse(localStorage.getItem('favoriteRecipes') || '[]');
    setIsFavorited(favorites?.includes(recipe?.id));
  }, [recipe?.id]);

  const handleServingsChange = (newServings) => {
    setServings(newServings);
  };

  const handleFavorite = async () => {
    setIsLoading(prev => ({ ...prev, favorites: true }));
    
    // Mock API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const favorites = JSON.parse(localStorage.getItem('favoriteRecipes') || '[]');
    if (isFavorited) {
      const updatedFavorites = favorites?.filter(id => id !== recipe?.id);
      localStorage.setItem('favoriteRecipes', JSON.stringify(updatedFavorites));
      setIsFavorited(false);
    } else {
      favorites?.push(recipe?.id);
      localStorage.setItem('favoriteRecipes', JSON.stringify(favorites));
      setIsFavorited(true);
    }
    
    setIsLoading(prev => ({ ...prev, favorites: false }));
  };

  const handleShare = async () => {
    setIsLoading(prev => ({ ...prev, share: true }));
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: recipe?.title,
          text: recipe?.description,
          url: window.location?.href
        });
      } catch (error) {
        console.log('Share cancelled');
      }
    } else {
      // Fallback to clipboard
      await navigator.clipboard?.writeText(window.location?.href);
      alert('Recipe link copied to clipboard!');
    }
    
    setIsLoading(prev => ({ ...prev, share: false }));
  };

  const handleAddToShoppingList = (selectedIngredients) => {
    const shoppingList = JSON.parse(localStorage.getItem('shoppingList') || '[]');
    const newItems = selectedIngredients?.map(ingredient => ({
      id: `${recipe?.id}-${ingredient?.id}`,
      name: ingredient?.name,
      quantity: ingredient?.quantity * (servings / recipe?.originalServings),
      unit: ingredient?.unit,
      recipeTitle: recipe?.title,
      checked: false
    }));
    
    const updatedList = [...shoppingList, ...newItems];
    localStorage.setItem('shoppingList', JSON.stringify(updatedList));
    alert(`Added ${selectedIngredients?.length} ingredients to shopping list!`);
  };

  const handleStartTimer = (stepId, duration) => {
    setActiveTimers(prev => ({
      ...prev,
      [stepId]: duration
    }));
  };

  const handleTimerComplete = (stepId) => {
    // Show notification or alert
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Cooking Timer', {
        body: 'Your cooking step is complete!',
        icon: '/favicon.ico'
      });
    } else {
      alert('Cooking timer completed!');
    }
  };

  const handleTimerCancel = (stepId) => {
    setActiveTimers(prev => {
      const updated = { ...prev };
      delete updated?.[stepId];
      return updated;
    });
  };

  const handleAddToMealPlan = async () => {
    setIsLoading(prev => ({ ...prev, mealPlan: true }));
    
    // Mock API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Navigate to meal planner with recipe data
    navigate('/meal-planner', { 
      state: { 
        selectedRecipe: {
          ...recipe,
          servings: servings
        }
      }
    });
    
    setIsLoading(prev => ({ ...prev, mealPlan: false }));
  };

  const handleGenerateShoppingList = async () => {
    setIsLoading(prev => ({ ...prev, shoppingList: true }));
    
    // Mock API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    handleAddToShoppingList(ingredients);
    
    setIsLoading(prev => ({ ...prev, shoppingList: false }));
  };

  const handleAddReview = (newReview) => {
    // In a real app, this would make an API call
    console.log('New review added:', newReview);
    alert('Thank you for your review!');
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'ingredients':
        return (
          <IngredientsTab
            ingredients={ingredients}
            servings={servings}
            originalServings={recipe?.originalServings}
            onAddToShoppingList={handleAddToShoppingList}
          />
        );
      case 'instructions':
        return (
          <InstructionsTab
            instructions={instructions}
            onStartTimer={handleStartTimer}
          />
        );
      case 'nutrition':
        return (
          <NutritionTab
            nutrition={nutrition}
            allergens={allergens}
            servings={servings}
            originalServings={recipe?.originalServings}
          />
        );
      case 'reviews':
        return (
          <ReviewsTab
            reviews={reviews}
            averageRating={recipe?.rating}
            totalReviews={recipe?.reviewCount}
            onAddReview={handleAddReview}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16 pb-20 md:pb-8">
        <div className="max-w-4xl mx-auto px-4 lg:px-6 py-8">
          {/* Recipe Hero Section */}
          <div className="mb-8">
            <RecipeHero
              recipe={recipe}
              servings={servings}
              onServingsChange={handleServingsChange}
              onFavorite={handleFavorite}
              onShare={handleShare}
              isFavorited={isFavorited}
            />
          </div>

          {/* Action Buttons */}
          <div className="mb-8">
            <ActionButtons
              onAddToMealPlan={handleAddToMealPlan}
              onGenerateShoppingList={handleGenerateShoppingList}
              onSaveToFavorites={handleFavorite}
              onShareRecipe={handleShare}
              isFavorited={isFavorited}
              isLoading={isLoading}
            />
          </div>

          {/* Recipe Tabs */}
          <div className="mb-6">
            <RecipeTabs
              activeTab={activeTab}
              onTabChange={setActiveTab}
              tabs={tabs}
            />
          </div>

          {/* Tab Content */}
          <div className="bg-card rounded-lg shadow-soft">
            {renderTabContent()}
          </div>
        </div>
      </main>

      {/* Floating Timer */}
      <FloatingTimer
        activeTimers={activeTimers}
        onTimerComplete={handleTimerComplete}
        onTimerCancel={handleTimerCancel}
      />
    </div>
  );
};

export default RecipeDetails;