import React from 'react';
import Icon from '../../../components/AppIcon';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const NutritionalAnalysis = ({ mealPlan }) => {
  // Mock nutritional data calculation
  const calculateNutrition = () => {
    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;
    let mealCount = 0;

    Object.values(mealPlan)?.forEach(dayMeals => {
      Object.values(dayMeals)?.forEach(meal => {
        if (meal) {
          mealCount++;
          totalCalories += meal?.calories || 0;
          // Mock nutritional values based on meal type and calories
          totalProtein += Math.round((meal?.calories || 0) * 0.15 / 4); // 15% protein
          totalCarbs += Math.round((meal?.calories || 0) * 0.50 / 4); // 50% carbs
          totalFat += Math.round((meal?.calories || 0) * 0.35 / 9); // 35% fat
        }
      });
    });

    const avgCalories = mealCount > 0 ? Math.round(totalCalories / mealCount) : 0;
    const avgProtein = mealCount > 0 ? Math.round(totalProtein / mealCount) : 0;
    const avgCarbs = mealCount > 0 ? Math.round(totalCarbs / mealCount) : 0;
    const avgFat = mealCount > 0 ? Math.round(totalFat / mealCount) : 0;

    return {
      totalCalories,
      avgCalories,
      totalProtein,
      avgProtein,
      totalCarbs,
      avgCarbs,
      totalFat,
      avgFat,
      mealCount
    };
  };

  const nutrition = calculateNutrition();

  // Macronutrient distribution data for pie chart
  const macroData = [
    { name: 'Protein', value: nutrition?.totalProtein * 4, color: '#4A7C59' },
    { name: 'Carbs', value: nutrition?.totalCarbs * 4, color: '#E67E22' },
    { name: 'Fat', value: nutrition?.totalFat * 9, color: '#8B4513' }
  ];

  // Daily nutrition goals vs actual (mock data)
  const dailyData = [
    { day: 'Mon', calories: 1850, protein: 120, carbs: 200, fat: 65, goal: 2000 },
    { day: 'Tue', calories: 1920, protein: 115, carbs: 220, fat: 70, goal: 2000 },
    { day: 'Wed', calories: 1780, protein: 125, carbs: 180, fat: 68, goal: 2000 },
    { day: 'Thu', calories: 2050, protein: 130, carbs: 240, fat: 75, goal: 2000 },
    { day: 'Fri', calories: 1890, protein: 118, carbs: 210, fat: 72, goal: 2000 },
    { day: 'Sat', calories: 2100, protein: 135, carbs: 250, fat: 78, goal: 2000 },
    { day: 'Sun', calories: 1950, protein: 122, carbs: 225, fat: 70, goal: 2000 }
  ];

  const nutritionGoals = [
    {
      label: 'Daily Calories',
      current: nutrition?.avgCalories,
      target: 2000,
      unit: 'kcal',
      icon: 'Flame',
      color: 'text-accent'
    },
    {
      label: 'Protein',
      current: nutrition?.avgProtein,
      target: 120,
      unit: 'g',
      icon: 'Beef',
      color: 'text-success'
    },
    {
      label: 'Carbohydrates',
      current: nutrition?.avgCarbs,
      target: 225,
      unit: 'g',
      icon: 'Wheat',
      color: 'text-warning'
    },
    {
      label: 'Fat',
      current: nutrition?.avgFat,
      target: 70,
      unit: 'g',
      icon: 'Droplet',
      color: 'text-primary'
    }
  ];

  const getProgressPercentage = (current, target) => {
    return Math.min(Math.round((current / target) * 100), 100);
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 90) return 'bg-success';
    if (percentage >= 70) return 'bg-warning';
    return 'bg-error';
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-heading-md font-heading font-semibold text-foreground">
          Nutritional Analysis
        </h3>
        <div className="flex items-center space-x-2 text-caption text-muted-foreground">
          <Icon name="Target" size={14} />
          <span>Weekly Goals</span>
        </div>
      </div>
      {/* Nutrition Goals Progress */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {nutritionGoals?.map((goal, index) => {
          const percentage = getProgressPercentage(goal?.current, goal?.target);
          return (
            <div key={index} className="bg-background rounded-lg border border-border p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Icon name={goal?.icon} size={16} color={`var(--color-${goal?.color?.replace('text-', '')})`} />
                  <span className="text-body-sm font-medium text-foreground">{goal?.label}</span>
                </div>
                <span className={`text-body-sm font-semibold ${goal?.color}`}>
                  {goal?.current}/{goal?.target} {goal?.unit}
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className={`${getProgressColor(percentage)} h-2 rounded-full transition-all duration-300`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <div className="flex justify-between mt-2 text-caption text-muted-foreground">
                <span>{percentage}% of goal</span>
                <span className={percentage >= 90 ? 'text-success' : percentage >= 70 ? 'text-warning' : 'text-error'}>
                  {percentage >= 90 ? 'Excellent' : percentage >= 70 ? 'Good' : 'Needs improvement'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Macronutrient Distribution */}
        <div className="bg-background rounded-lg border border-border p-4">
          <h4 className="text-body-md font-medium text-foreground mb-4 flex items-center space-x-2">
            <Icon name="PieChart" size={16} color="var(--color-primary)" />
            <span>Macronutrient Distribution</span>
          </h4>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={macroData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {macroData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${Math.round(value)} cal`, 'Calories']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-4 mt-2">
            {macroData?.map((entry, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: entry?.color }}
                />
                <span className="text-caption text-muted-foreground">{entry?.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Calorie Tracking */}
        <div className="bg-background rounded-lg border border-border p-4">
          <h4 className="text-body-md font-medium text-foreground mb-4 flex items-center space-x-2">
            <Icon name="BarChart3" size={16} color="var(--color-secondary)" />
            <span>Daily Calorie Tracking</span>
          </h4>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis 
                  dataKey="day" 
                  tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
                />
                <YAxis 
                  tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="calories" fill="var(--color-secondary)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="goal" fill="var(--color-muted)" radius={[4, 4, 0, 0]} opacity={0.3} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      {/* Nutritional Insights */}
      <div className="mt-6 bg-muted/30 rounded-lg p-4">
        <h4 className="text-body-md font-medium text-foreground mb-3 flex items-center space-x-2">
          <Icon name="Brain" size={16} color="var(--color-accent)" />
          <span>AI Nutritional Insights</span>
        </h4>
        <div className="space-y-2 text-body-sm text-muted-foreground">
          {nutrition?.avgCalories < 1800 && (
            <p className="flex items-start space-x-2">
              <Icon name="TrendingDown" size={14} color="var(--color-warning)" className="mt-0.5 flex-shrink-0" />
              <span>Your average daily calories are below recommended levels. Consider adding healthy snacks.</span>
            </p>
          )}
          {nutrition?.avgProtein < 100 && (
            <p className="flex items-start space-x-2">
              <Icon name="Beef" size={14} color="var(--color-error)" className="mt-0.5 flex-shrink-0" />
              <span>Protein intake could be higher. Try adding lean meats, legumes, or protein shakes.</span>
            </p>
          )}
          {nutrition?.mealCount >= 15 && (
            <p className="flex items-start space-x-2">
              <Icon name="CheckCircle" size={14} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
              <span>Great job planning most of your meals! This helps maintain consistent nutrition.</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default NutritionalAnalysis;