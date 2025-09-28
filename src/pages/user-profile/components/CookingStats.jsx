import React from 'react';
import Icon from '../../../components/AppIcon';

const CookingStats = ({ stats }) => {
  const achievements = [
    { 
      id: 'firstRecipe', 
      title: 'First Recipe', 
      description: 'Cooked your first AI-recommended recipe',
      icon: 'ChefHat',
      earned: true,
      earnedDate: '2024-01-15'
    },
    { 
      id: 'weekStreak', 
      title: 'Week Streak', 
      description: 'Cooked for 7 consecutive days',
      icon: 'Calendar',
      earned: true,
      earnedDate: '2024-02-10'
    },
    { 
      id: 'healthyChoice', 
      title: 'Healthy Choice', 
      description: 'Cooked 25 healthy recipes',
      icon: 'Heart',
      earned: true,
      earnedDate: '2024-03-05'
    },
    { 
      id: 'cuisineExplorer', 
      title: 'Cuisine Explorer', 
      description: 'Tried recipes from 10 different cuisines',
      icon: 'Globe',
      earned: false,
      progress: 7,
      target: 10
    },
    { 
      id: 'masterChef', 
      title: 'Master Chef', 
      description: 'Cooked 100 recipes successfully',
      icon: 'Award',
      earned: false,
      progress: 67,
      target: 100
    },
    { 
      id: 'quickCook', 
      title: 'Quick Cook', 
      description: 'Completed 50 recipes under 30 minutes',
      icon: 'Zap',
      earned: false,
      progress: 32,
      target: 50
    }
  ];

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
          <Icon name="BarChart3" size={24} color="var(--color-secondary-foreground)" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">Cooking Statistics</h2>
          <p className="text-sm text-muted-foreground">Your culinary journey and achievements</p>
        </div>
      </div>
      <div className="space-y-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-muted/50 rounded-lg">
            <div className="text-2xl font-bold text-primary">{stats?.totalRecipes}</div>
            <div className="text-sm text-muted-foreground">Recipes Cooked</div>
          </div>
          <div className="text-center p-4 bg-muted/50 rounded-lg">
            <div className="text-2xl font-bold text-success">{stats?.favoriteRecipes}</div>
            <div className="text-sm text-muted-foreground">Favorites</div>
          </div>
          <div className="text-center p-4 bg-muted/50 rounded-lg">
            <div className="text-2xl font-bold text-accent">{stats?.currentStreak}</div>
            <div className="text-sm text-muted-foreground">Day Streak</div>
          </div>
          <div className="text-center p-4 bg-muted/50 rounded-lg">
            <div className="text-2xl font-bold text-warning">{stats?.avgCookingTime}</div>
            <div className="text-sm text-muted-foreground">Avg Time (min)</div>
          </div>
        </div>

        {/* Favorite Cuisines */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-medium text-foreground mb-4 flex items-center space-x-2">
            <Icon name="Globe" size={20} />
            <span>Favorite Cuisines</span>
          </h3>
          <div className="space-y-3">
            {stats?.favoriteCuisines?.map((cuisine, index) => (
              <div key={cuisine?.name} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-primary">#{index + 1}</span>
                  <span className="text-sm font-medium text-foreground">{cuisine?.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(cuisine?.count / stats?.favoriteCuisines?.[0]?.count) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-muted-foreground w-8 text-right">{cuisine?.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Most Cooked Recipes */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-medium text-foreground mb-4 flex items-center space-x-2">
            <Icon name="Star" size={20} />
            <span>Most Cooked Recipes</span>
          </h3>
          <div className="space-y-3">
            {stats?.mostCookedRecipes?.map((recipe, index) => (
              <div key={recipe?.name} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-primary">#{index + 1}</span>
                  <div>
                    <div className="text-sm font-medium text-foreground">{recipe?.name}</div>
                    <div className="text-xs text-muted-foreground">Last cooked: {formatDate(recipe?.lastCooked)}</div>
                  </div>
                </div>
                <div className="text-sm font-medium text-accent">{recipe?.count}x</div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-medium text-foreground mb-4 flex items-center space-x-2">
            <Icon name="Trophy" size={20} />
            <span>Achievements</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements?.map((achievement) => (
              <div 
                key={achievement?.id} 
                className={`
                  p-4 rounded-lg border transition-all duration-200
                  ${achievement?.earned 
                    ? 'border-success bg-success/5' :'border-border bg-muted/30'
                  }
                `}
              >
                <div className="flex items-start space-x-3">
                  <div className={`
                    w-10 h-10 rounded-lg flex items-center justify-center
                    ${achievement?.earned ? 'bg-success' : 'bg-muted'}
                  `}>
                    <Icon 
                      name={achievement?.icon} 
                      size={20} 
                      color={achievement?.earned ? 'var(--color-success-foreground)' : 'var(--color-muted-foreground)'}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium text-foreground">{achievement?.title}</h4>
                      {achievement?.earned && (
                        <Icon name="Check" size={16} color="var(--color-success)" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{achievement?.description}</p>
                    
                    {achievement?.earned ? (
                      <div className="text-xs text-success">
                        Earned on {formatDate(achievement?.earnedDate)}
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="text-primary">{achievement?.progress}/{achievement?.target}</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-1.5">
                          <div 
                            className="bg-primary h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${(achievement?.progress / achievement?.target) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookingStats;