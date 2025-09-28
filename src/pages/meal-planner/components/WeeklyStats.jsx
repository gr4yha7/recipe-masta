import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WeeklyStats = ({ mealPlan, currentWeek }) => {
  // Calculate weekly statistics from meal plan
  const calculateStats = () => {
    let totalMeals = 0;
    let totalCookTime = 0;
    let totalCalories = 0;
    let cuisineCount = {};
    let difficultyCount = { easy: 0, medium: 0, hard: 0 };

    Object.values(mealPlan)?.forEach(dayMeals => {
      Object.values(dayMeals)?.forEach(meal => {
        if (meal) {
          totalMeals++;
          totalCookTime += parseInt(meal?.cookTime) || 0;
          totalCalories += meal?.calories || 0;
          
          // Count cuisines
          if (meal?.cuisine) {
            cuisineCount[meal.cuisine] = (cuisineCount?.[meal?.cuisine] || 0) + 1;
          }
          
          // Count difficulty
          const difficulty = meal?.difficulty?.toLowerCase();
          if (difficultyCount?.hasOwnProperty(difficulty)) {
            difficultyCount[difficulty]++;
          }
        }
      });
    });

    const avgCookTime = totalMeals > 0 ? Math.round(totalCookTime / totalMeals) : 0;
    const avgCalories = totalMeals > 0 ? Math.round(totalCalories / totalMeals) : 0;
    const topCuisine = Object.keys(cuisineCount)?.reduce((a, b) => 
      cuisineCount?.[a] > cuisineCount?.[b] ? a : b, 'Mixed'
    );

    return {
      totalMeals,
      totalCookTime,
      avgCookTime,
      totalCalories,
      avgCalories,
      topCuisine,
      difficultyCount,
      plannedDays: Math.ceil(totalMeals / 3)
    };
  };

  const stats = calculateStats();

  const statCards = [
    {
      label: 'Planned Meals',
      value: `${stats?.totalMeals}/21`,
      icon: 'UtensilsCrossed',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      label: 'Total Cook Time',
      value: `${Math.floor(stats?.totalCookTime / 60)}h ${stats?.totalCookTime % 60}m`,
      icon: 'Clock',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10'
    },
    {
      label: 'Avg. Calories',
      value: `${stats?.avgCalories}`,
      icon: 'Flame',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      label: 'Top Cuisine',
      value: stats?.topCuisine,
      icon: 'Globe',
      color: 'text-success',
      bgColor: 'bg-success/10'
    }
  ];

  const getDifficultyPercentage = (difficulty) => {
    return stats?.totalMeals > 0 ? Math.round((stats?.difficultyCount?.[difficulty] / stats?.totalMeals) * 100) : 0;
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-heading-md font-heading font-semibold text-foreground">
          Weekly Overview
        </h3>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
          >
            Export
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Share2"
            iconPosition="left"
          >
            Share
          </Button>
        </div>
      </div>
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statCards?.map((stat, index) => (
          <div key={index} className="bg-background rounded-lg border border-border p-4">
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-lg ${stat?.bgColor} flex items-center justify-center`}>
                <Icon name={stat?.icon} size={20} color={`var(--color-${stat?.color?.replace('text-', '')})`} />
              </div>
              <div>
                <p className="text-caption text-muted-foreground">{stat?.label}</p>
                <p className={`text-heading-sm font-heading font-semibold ${stat?.color}`}>
                  {stat?.value}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Difficulty Distribution */}
      <div className="mb-6">
        <h4 className="text-body-md font-medium text-foreground mb-3">Cooking Difficulty</h4>
        <div className="space-y-3">
          {[
            { key: 'easy', label: 'Easy', color: 'bg-success', textColor: 'text-success' },
            { key: 'medium', label: 'Medium', color: 'bg-warning', textColor: 'text-warning' },
            { key: 'hard', label: 'Hard', color: 'bg-error', textColor: 'text-error' }
          ]?.map((difficulty) => {
            const percentage = getDifficultyPercentage(difficulty?.key);
            return (
              <div key={difficulty?.key} className="flex items-center space-x-3">
                <span className={`text-body-sm font-medium ${difficulty?.textColor} w-16`}>
                  {difficulty?.label}
                </span>
                <div className="flex-1 bg-muted rounded-full h-2">
                  <div
                    className={`${difficulty?.color} h-2 rounded-full transition-all duration-300`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-caption text-muted-foreground w-12 text-right">
                  {percentage}%
                </span>
              </div>
            );
          })}
        </div>
      </div>
      {/* Quick Insights */}
      <div className="bg-muted/30 rounded-lg p-4">
        <h4 className="text-body-md font-medium text-foreground mb-3 flex items-center space-x-2">
          <Icon name="Lightbulb" size={16} color="var(--color-primary)" />
          <span>Weekly Insights</span>
        </h4>
        <div className="space-y-2 text-body-sm text-muted-foreground">
          {stats?.totalMeals < 15 && (
            <p className="flex items-start space-x-2">
              <Icon name="AlertCircle" size={14} color="var(--color-warning)" className="mt-0.5 flex-shrink-0" />
              <span>You have {21 - stats?.totalMeals} meals left to plan this week.</span>
            </p>
          )}
          {stats?.avgCookTime > 45 && (
            <p className="flex items-start space-x-2">
              <Icon name="Clock" size={14} color="var(--color-secondary)" className="mt-0.5 flex-shrink-0" />
              <span>Consider adding some quick meals to balance your cooking time.</span>
            </p>
          )}
          {stats?.difficultyCount?.easy === stats?.totalMeals && stats?.totalMeals > 0 && (
            <p className="flex items-start space-x-2">
              <Icon name="TrendingUp" size={14} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
              <span>Great week for beginners! All meals are easy to prepare.</span>
            </p>
          )}
          {stats?.totalMeals === 21 && (
            <p className="flex items-start space-x-2">
              <Icon name="CheckCircle" size={14} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
              <span>Perfect! Your entire week is planned.</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default WeeklyStats;