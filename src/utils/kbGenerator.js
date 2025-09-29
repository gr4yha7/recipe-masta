/**
 * Generates a dynamic knowledge base entry based on user preferences
 * @param {Object} userProfile - User's dietary and cooking preferences
 * @returns {string} Formatted markdown knowledge base entry
 */
export function generateKnowledgeBaseEntry(userProfile) {
  const {
    userId = 'user_' + Date.now(),
    name = 'User',
    dietaryPreferences = [],
    allergens = [],
    cuisinePreferences = [],
    preferredMealTypes = [],
    cookingTimePreference = 'mixed',
    skillLevel = 'intermediate',
    dislikedIngredients = [],
    favoriteDishes = [],
    nutritionalGoals = '',
    householdSize = 1
  } = userProfile;

  const timestamp = new Date().toISOString();
  
  // Generate dietary restriction rules
  const dietaryRules = generateDietaryRules(dietaryPreferences, allergens);
  
  // Generate cuisine compatibility scores
  const cuisineScores = generateCuisineScores(cuisinePreferences);
  
  // Generate time-based filtering rules
  const timeRules = generateTimeRules(cookingTimePreference);
  
  // Generate skill-appropriate recipe complexity
  const complexityRules = generateComplexityRules(skillLevel);
  
  // Build the markdown entry
  let entry = `# User Profile Knowledge Base Entry\n\n`;
  entry += `**Profile ID:** ${userId}\n`;
  entry += `**User Name:** ${name}\n`;
  entry += `**Last Updated:** ${timestamp}\n`;
  entry += `**Profile Status:** Active\n\n`;
  
  entry += `---\n\n`;
  
  // Dietary Restrictions Section
  entry += `## Dietary Restrictions & Allergens\n\n`;
  
  if (dietaryPreferences.length > 0) {
    entry += `### Dietary Preferences\n`;
    dietaryPreferences.forEach(diet => {
      entry += `- **${diet.toUpperCase()}**\n`;
      entry += `  - Must exclude: ${dietaryRules[diet]?.exclude.join(', ') || 'N/A'}\n`;
      entry += `  - Must include categories: ${dietaryRules[diet]?.include.join(', ') || 'N/A'}\n`;
      entry += `  - Substitution rules: ${dietaryRules[diet]?.substitutions || 'Standard substitutions apply'}\n`;
    });
    entry += `\n`;
  } else {
    entry += `No specific dietary preferences specified.\n\n`;
  }
  
  if (allergens.length > 0) {
    entry += `### Allergen Exclusions (CRITICAL)\n`;
    entry += `**NEVER recommend recipes containing:**\n`;
    allergens.forEach(allergen => {
      const allergenInfo = getAllergenInfo(allergen);
      entry += `- **${allergen.toUpperCase()}**\n`;
      entry += `  - Hidden sources: ${allergenInfo.hiddenSources.join(', ')}\n`;
      entry += `  - Cross-contamination risk: ${allergenInfo.crossContamRisk}\n`;
      entry += `  - Safe alternatives: ${allergenInfo.alternatives.join(', ')}\n`;
    });
    entry += `\n`;
  } else {
    entry += `### Allergen Exclusions\nNo allergen restrictions reported.\n\n`;
  }
  
  if (dislikedIngredients.length > 0) {
    entry += `### Ingredient Dislikes\n`;
    entry += `Avoid or offer substitutions for: ${dislikedIngredients.join(', ')}\n\n`;
  }
  
  entry += `---\n\n`;
  
  // Cuisine Preferences Section
  entry += `## Cuisine Preferences\n\n`;
  
  if (cuisinePreferences.length > 0) {
    entry += `### Preferred Cuisines (Ranked by Priority)\n`;
    cuisinePreferences.forEach((cuisine, index) => {
      const score = cuisineScores[cuisine] || 0.5;
      entry += `${index + 1}. **${cuisine.charAt(0).toUpperCase() + cuisine.slice(1)}** (Score: ${score})\n`;
    });
    entry += `\n### Recommendation Strategy\n`;
    entry += `- Primary recommendations: Top 2-3 preferred cuisines\n`;
    entry += `- Diversity injection: Include 1-2 recipes from other cuisines every 10 recommendations\n`;
    entry += `- Fusion suggestions: Combine elements from multiple preferred cuisines\n\n`;
  } else {
    entry += `No specific cuisine preferences. Recommend diverse options across all cuisines.\n\n`;
  }
  
  entry += `---\n\n`;
  
  // Meal Types & Timing Section
  entry += `## Meal Planning Preferences\n\n`;
  
  if (preferredMealTypes.length > 0) {
    entry += `### Meal Types of Interest\n`;
    preferredMealTypes.forEach(meal => {
      entry += `- **${meal.charAt(0).toUpperCase() + meal.slice(1)}**\n`;
      entry += `  - Typical query time: ${getMealTimeWindow(meal)}\n`;
      entry += `  - Portion guidance: ${getPortionGuidance(meal, householdSize)}\n`;
    });
    entry += `\n`;
  }
  
  entry += `### Time Availability\n`;
  entry += `**Preference:** ${cookingTimePreference.charAt(0).toUpperCase() + cookingTimePreference.slice(1)}\n`;
  entry += `${timeRules.description}\n\n`;
  entry += `**Filtering Rules:**\n`;
  entry += `- Minimum acceptable time: ${timeRules.minTime} minutes\n`;
  entry += `- Maximum acceptable time: ${timeRules.maxTime} minutes\n`;
  entry += `- Optimal range: ${timeRules.optimalMin}-${timeRules.optimalMax} minutes\n`;
  entry += `- Prep time weight: ${timeRules.prepWeight}x\n`;
  entry += `- Active cooking time weight: ${timeRules.activeWeight}x\n\n`;
  
  if (cookingTimePreference === 'mixed') {
    entry += `**Context-Aware Timing:**\n`;
    entry += `- Weekday dinner queries: Default to quick (≤30 min)\n`;
    entry += `- Weekend queries: Allow elaborate (60+ min)\n`;
    entry += `- Lunch queries: Default to quick (≤25 min)\n\n`;
  }
  
  entry += `---\n\n`;
  
  // Skill Level Section
  entry += `## Cooking Skill Level\n\n`;
  entry += `**Level:** ${skillLevel.charAt(0).toUpperCase() + skillLevel.slice(1)}\n`;
  entry += `${complexityRules.description}\n\n`;
  entry += `**Recipe Complexity Filtering:**\n`;
  entry += `- Difficulty range: ${complexityRules.minDifficulty}-${complexityRules.maxDifficulty}/5\n`;
  entry += `- Max technique complexity: ${complexityRules.maxTechniques}\n`;
  entry += `- Advanced techniques allowed: ${complexityRules.advancedTechniques ? 'Yes' : 'No'}\n`;
  entry += `- Specialty equipment required: ${complexityRules.specialtyEquipment ? 'Yes' : 'No'}\n\n`;
  
  entry += `**Skill Development Strategy:**\n`;
  entry += `${complexityRules.strategy}\n\n`;
  
  entry += `---\n\n`;
  
  // Personalization & Learning Section
  entry += `## Personalization Parameters\n\n`;
  
  if (nutritionalGoals) {
    entry += `### Nutritional Goals\n`;
    entry += `**Primary Goal:** ${nutritionalGoals}\n`;
    entry += `- Calorie guidance: ${getNutritionalGuidance(nutritionalGoals, 'calories')}\n`;
    entry += `- Macro focus: ${getNutritionalGuidance(nutritionalGoals, 'macros')}\n`;
    entry += `- Portion sizing: Adjusted for ${householdSize} ${householdSize === 1 ? 'person' : 'people'}\n\n`;
  }
  
  if (favoriteDishes.length > 0) {
    entry += `### Favorite Dishes\n`;
    entry += favoriteDishes.map(dish => `- ${dish}`).join('\n') + '\n\n';
    entry += `**Recommendation Enhancement:**\n`;
    entry += `- Suggest similar recipes based on flavor profiles\n`;
    entry += `- Offer variations on favorite themes\n\n`;
  }
  
  entry += `### Learning & Adaptation\n`;
  entry += `- Track recipe completion rates to refine recommendations\n`;
  entry += `- Monitor cooking frequency and adjust complexity progressively\n`;
  entry += `- Identify ingredient preferences from saved/cooked recipes\n`;
  entry += `- Seasonal adaptation: Update recommendations quarterly\n\n`;
  
  entry += `---\n\n`;
  
  // Constraint Satisfaction Rules Section
  entry += `## Recipe Matching Algorithm\n\n`;
  entry += `### Scoring Weights\n`;
  entry += `\`\`\`json\n`;
  entry += JSON.stringify(generateScoringWeights(userProfile), null, 2);
  entry += `\n\`\`\`\n\n`;
  
  entry += `### Hard Constraints (MUST SATISFY)\n`;
  entry += `1. Zero tolerance for allergens: ${allergens.length > 0 ? allergens.join(', ') : 'None'}\n`;
  entry += `2. Dietary compliance: ${dietaryPreferences.length > 0 ? dietaryPreferences.join(', ') : 'None'}\n`;
  entry += `3. Time limit enforcement: ${timeRules.maxTime} minutes maximum\n`;
  entry += `4. Skill appropriateness: Difficulty ≤ ${complexityRules.maxDifficulty}/5\n\n`;
  
  entry += `### Soft Constraints (OPTIMIZE FOR)\n`;
  entry += `1. Cuisine preference matching (weight: 0.25)\n`;
  entry += `2. Ingredient availability optimization (weight: 0.20)\n`;
  entry += `3. Nutritional goal alignment (weight: 0.15)\n`;
  entry += `4. Cooking time optimization (weight: 0.15)\n`;
  entry += `5. Variety and diversity (weight: 0.15)\n`;
  entry += `6. Historical preference patterns (weight: 0.10)\n\n`;
  
  entry += `### Recommendation Strategy\n`;
  entry += `- Return top 5-10 recipes per query\n`;
  entry += `- Include at least 1 "stretch" recipe slightly above skill level\n`;
  entry += `- Rotate between cuisines to prevent monotony\n`;
  entry += `- Prioritize seasonal ingredients when available\n`;
  entry += `- Suggest batch cooking opportunities for time-constrained users\n\n`;
  
  entry += `---\n\n`;
  
  // Metadata Section
  entry += `## Technical Metadata\n\n`;
  entry += `\`\`\`json\n`;
  entry += JSON.stringify({
    profile_version: '1.0',
    created_at: timestamp,
    last_updated: timestamp,
    total_recipes_viewed: 0,
    total_recipes_cooked: 0,
    average_rating: null,
    preference_confidence: calculateConfidenceScore(userProfile),
    requires_manual_review: false,
    embedding_vector_id: `emb_${userId}`,
    cache_ttl: 3600
  }, null, 2);
  entry += `\n\`\`\`\n\n`;
  
  entry += `---\n\n`;
  entry += `*This knowledge base entry is automatically generated and updated based on user interactions and preferences.*`;
  
  return entry;
}

// Helper Functions

function generateDietaryRules(diets, allergens) {
  const rules = {
    vegetarian: {
      exclude: ['meat', 'poultry', 'fish', 'seafood', 'gelatin', 'animal rennet'],
      include: ['vegetables', 'fruits', 'grains', 'legumes', 'dairy', 'eggs'],
      substitutions: 'Use plant-based proteins, meat alternatives'
    },
    vegan: {
      exclude: ['meat', 'poultry', 'fish', 'seafood', 'dairy', 'eggs', 'honey', 'gelatin', 'animal-derived ingredients'],
      include: ['vegetables', 'fruits', 'grains', 'legumes', 'nuts', 'seeds'],
      substitutions: 'Use plant-based alternatives for all animal products'
    },
    'gluten-free': {
      exclude: ['wheat', 'barley', 'rye', 'regular oats', 'malt', 'brewer\'s yeast'],
      include: ['rice', 'quinoa', 'corn', 'certified gluten-free oats'],
      substitutions: 'Use gluten-free flours, tamari instead of soy sauce'
    },
    keto: {
      exclude: ['grains', 'sugar', 'high-carb fruits', 'legumes', 'starchy vegetables'],
      include: ['meat', 'fish', 'eggs', 'low-carb vegetables', 'healthy fats'],
      substitutions: 'Use almond/coconut flour, cauliflower rice, zucchini noodles'
    },
    paleo: {
      exclude: ['grains', 'legumes', 'dairy', 'processed foods', 'refined sugar'],
      include: ['meat', 'fish', 'eggs', 'vegetables', 'fruits', 'nuts', 'seeds'],
      substitutions: 'Use coconut aminos, dates for sweetening'
    },
    'dairy-free': {
      exclude: ['milk', 'cheese', 'butter', 'cream', 'yogurt', 'whey', 'casein'],
      include: ['plant-based milk alternatives', 'coconut cream', 'nut cheeses'],
      substitutions: 'Use coconut milk, cashew cream, nutritional yeast'
    },
    'low-carb': {
      exclude: ['bread', 'pasta', 'rice', 'sugar', 'high-carb fruits'],
      include: ['meat', 'fish', 'eggs', 'low-carb vegetables', 'healthy fats'],
      substitutions: 'Use spiralized vegetables, cauliflower alternatives'
    },
    mediterranean: {
      exclude: ['processed foods', 'red meat (minimize)', 'refined grains'],
      include: ['fish', 'olive oil', 'vegetables', 'whole grains', 'legumes'],
      substitutions: 'Emphasize olive oil, fish over meat'
    }
  };
  
  const result = {};
  diets.forEach(diet => {
    if (rules[diet]) {
      result[diet] = rules[diet];
    }
  });
  
  return result;
}

function getAllergenInfo(allergen) {
  const allergenData = {
    nuts: {
      hiddenSources: ['pesto', 'marzipan', 'nougat', 'praline', 'nut oils'],
      crossContamRisk: 'High - often processed with tree nuts',
      alternatives: ['sunflower seeds', 'pumpkin seeds', 'coconut']
    },
    peanuts: {
      hiddenSources: ['satay sauce', 'some chili', 'African/Asian dishes', 'vegetarian meat substitutes'],
      crossContamRisk: 'High - processed in shared facilities',
      alternatives: ['sunflower seed butter', 'soy nut butter']
    },
    shellfish: {
      hiddenSources: ['fish sauce', 'oyster sauce', 'Caesar dressing', 'bouillabaisse'],
      crossContamRisk: 'Medium - seafood restaurants',
      alternatives: ['chicken', 'mushrooms for umami']
    },
    fish: {
      hiddenSources: ['Worcestershire sauce', 'fish sauce', 'Caesar dressing', 'some Thai/Vietnamese dishes'],
      crossContamRisk: 'Medium - seafood restaurants',
      alternatives: ['chicken', 'tofu', 'tempeh']
    },
    eggs: {
      hiddenSources: ['mayonnaise', 'pasta', 'baked goods', 'custards', 'meringue'],
      crossContamRisk: 'Low - usually clearly labeled',
      alternatives: ['flax eggs', 'aquafaba', 'commercial egg replacers']
    },
    soy: {
      hiddenSources: ['soy sauce', 'tofu', 'edamame', 'many processed foods', 'vegetable oil'],
      crossContamRisk: 'Medium - common in Asian cuisine',
      alternatives: ['coconut aminos', 'chickpeas instead of tofu']
    },
    sesame: {
      hiddenSources: ['tahini', 'hummus', 'some bread', 'Asian dishes', 'some spice blends'],
      crossContamRisk: 'Medium - bakeries and Middle Eastern restaurants',
      alternatives: ['sunflower seed butter', 'almond butter']
    }
  };
  
  return allergenData[allergen] || {
    hiddenSources: ['Check ingredient labels carefully'],
    crossContamRisk: 'Unknown',
    alternatives: ['Consult with allergist']
  };
}

function generateCuisineScores(cuisines) {
  const scores = {};
  cuisines.forEach((cuisine, index) => {
    // Higher preference cuisines get higher scores
    scores[cuisine] = 1.0 - (index * 0.1);
  });
  return scores;
}

function generateTimeRules(cookingTimePreference) {
  const rules = {
    quick: {
      description: 'User prefers quick, efficient meals with minimal prep time.',
      minTime: 5,
      maxTime: 30,
      optimalMin: 15,
      optimalMax: 25,
      prepWeight: 1.5,
      activeWeight: 2.0
    },
    standard: {
      description: 'User comfortable with standard cooking times and moderate prep.',
      minTime: 15,
      maxTime: 60,
      optimalMin: 30,
      optimalMax: 50,
      prepWeight: 1.0,
      activeWeight: 1.0
    },
    elaborate: {
      description: 'User enjoys elaborate cooking processes and complex recipes.',
      minTime: 45,
      maxTime: 180,
      optimalMin: 60,
      optimalMax: 120,
      prepWeight: 0.5,
      activeWeight: 0.7
    },
    mixed: {
      description: 'User preferences vary based on context and available time.',
      minTime: 5,
      maxTime: 120,
      optimalMin: 20,
      optimalMax: 60,
      prepWeight: 1.0,
      activeWeight: 1.2
    }
  };
  
  return rules[cookingTimePreference] || rules.mixed;
}

function generateComplexityRules(skillLevel) {
  const rules = {
    beginner: {
      description: 'New to cooking, needs clear instructions and simple techniques.',
      minDifficulty: 1,
      maxDifficulty: 2,
      maxTechniques: 3,
      advancedTechniques: false,
      specialtyEquipment: false,
      strategy: 'Focus on building confidence with simple, foolproof recipes. Gradually introduce one new technique at a time.'
    },
    intermediate: {
      description: 'Comfortable with basic techniques, ready to expand skills.',
      minDifficulty: 2,
      maxDifficulty: 4,
      maxTechniques: 5,
      advancedTechniques: false,
      specialtyEquipment: false,
      strategy: 'Balance familiar recipes with challenging ones. Introduce intermediate techniques like braising, reducing sauces.'
    },
    advanced: {
      description: 'Confident cook with strong foundational skills.',
      minDifficulty: 3,
      maxDifficulty: 5,
      maxTechniques: 8,
      advancedTechniques: true,
      specialtyEquipment: true,
      strategy: 'Offer complex, multi-component dishes. Encourage experimentation and technique refinement.'
    },
    expert: {
      description: 'Professional-level skills, seeking culinary challenges.',
      minDifficulty: 4,
      maxDifficulty: 5,
      maxTechniques: 12,
      advancedTechniques: true,
      specialtyEquipment: true,
      strategy: 'Provide restaurant-quality recipes, advanced techniques, and creative challenges.'
    }
  };
  
  return rules[skillLevel] || rules.intermediate;
}

function getMealTimeWindow(mealType) {
  const windows = {
    breakfast: '6:00 AM - 10:00 AM',
    lunch: '11:30 AM - 2:00 PM',
    dinner: '5:30 PM - 9:00 PM',
    snacks: 'Anytime',
    desserts: 'After meals or special occasions',
    appetizers: 'Before main meals or gatherings'
  };
  return windows[mealType] || 'Flexible';
}

function getPortionGuidance(mealType, householdSize) {
  const basePortions = {
    breakfast: '1 serving per person',
    lunch: '1 serving per person',
    dinner: '1.25 servings per person (with leftovers)',
    snacks: '2-3 servings total',
    desserts: '1 serving per person',
    appetizers: '2-3 pieces per person'
  };
  
  const base = basePortions[mealType] || '1 serving per person';
  return `${base} (Household: ${householdSize})`;
}

function getNutritionalGuidance(goal, aspect) {
  const guidance = {
    'weight-loss': {
      calories: '1200-1800 calories per day',
      macros: 'High protein (30%), moderate carbs (40%), moderate fat (30%)'
    },
    'muscle-gain': {
      calories: '2200-3000 calories per day',
      macros: 'High protein (35%), high carbs (45%), moderate fat (20%)'
    },
    'maintenance': {
      calories: '1800-2400 calories per day',
      macros: 'Balanced (30% protein, 40% carbs, 30% fat)'
    },
    'heart-healthy': {
      calories: 'Standard for weight',
      macros: 'Low saturated fat, high fiber, omega-3 rich'
    },
    'low-sodium': {
      calories: 'Standard for weight',
      macros: 'Less than 2000mg sodium per day'
    }
  };
  
  return guidance[goal]?.[aspect] || 'Balanced nutrition recommended';
}

function generateScoringWeights(profile) {
  return {
    dietary_compliance: 1.0,
    allergen_safety: 1.0,
    time_feasibility: 0.15,
    skill_appropriateness: 0.20,
    cuisine_preference: 0.25,
    ingredient_availability: 0.20,
    nutritional_alignment: 0.15,
    variety_bonus: 0.10,
    historical_preference: 0.10,
    seasonal_bonus: 0.05
  };
}

function calculateConfidenceScore(profile) {
  let score = 0;
  if (profile.dietaryPreferences?.length > 0) score += 0.2;
  if (profile.allergens?.length > 0) score += 0.2;
  if (profile.cuisinePreferences?.length > 0) score += 0.2;
  if (profile.skillLevel) score += 0.2;
  if (profile.cookingTimePreference) score += 0.1;
  if (profile.preferredMealTypes?.length > 0) score += 0.1;
  return parseFloat(score.toFixed(2));
}

// Example usage:
const exampleProfile = {
  userId: 'user_12345',
  name: 'Sarah Chen',
  dietaryPreferences: ['vegetarian', 'gluten-free'],
  allergens: ['nuts', 'shellfish'],
  cuisinePreferences: ['italian', 'mediterranean', 'indian'],
  preferredMealTypes: ['dinner', 'lunch', 'snacks'],
  cookingTimePreference: 'standard',
  skillLevel: 'intermediate',
  dislikedIngredients: ['cilantro', 'blue cheese'],
  favoriteDishes: ['Margherita Pizza', 'Vegetable Curry', 'Greek Salad'],
  nutritionalGoals: 'maintenance',
  householdSize: 2
};

// Generate the knowledge base entry
// const knowledgeBaseEntry = generateKnowledgeBaseEntry(exampleProfile);
// console.log(knowledgeBaseEntry);