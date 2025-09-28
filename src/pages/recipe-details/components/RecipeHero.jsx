import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RecipeHero = ({ recipe, servings, onServingsChange, onFavorite, onShare, isFavorited }) => {
  const adjustServings = (increment) => {
    const newServings = Math.max(1, servings + increment);
    onServingsChange(newServings);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy': return 'text-success bg-success/10';
      case 'medium': return 'text-warning bg-warning/10';
      case 'hard': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-soft overflow-hidden">
      <div className="relative h-64 md:h-80">
        <Image
          src={recipe?.image}
          alt={recipe?.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute top-4 right-4 flex space-x-2">
          <Button
            variant="ghost"
            size="icon"
            className="bg-white/20 backdrop-blur-sm hover:bg-white/30"
            onClick={onFavorite}
          >
            <Icon 
              name={isFavorited ? "Heart" : "Heart"} 
              size={20} 
              color={isFavorited ? "#C0392B" : "white"} 
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="bg-white/20 backdrop-blur-sm hover:bg-white/30"
            onClick={onShare}
          >
            <Icon name="Share2" size={20} color="white" />
          </Button>
        </div>
      </div>
      <div className="p-6">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(recipe?.difficulty)}`}>
            {recipe?.difficulty}
          </span>
          <div className="flex items-center text-muted-foreground">
            <Icon name="Clock" size={16} className="mr-1" />
            <span className="text-sm">{recipe?.cookTime} min</span>
          </div>
          <div className="flex items-center text-muted-foreground">
            <Icon name="Users" size={16} className="mr-1" />
            <span className="text-sm">{recipe?.originalServings} servings</span>
          </div>
        </div>
        
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
          {recipe?.title}
        </h1>
        
        <p className="text-muted-foreground mb-6 leading-relaxed">
          {recipe?.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-foreground">Servings:</span>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => adjustServings(-1)}
                disabled={servings <= 1}
              >
                <Icon name="Minus" size={16} />
              </Button>
              <span className="w-12 text-center font-medium">{servings}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => adjustServings(1)}
              >
                <Icon name="Plus" size={16} />
              </Button>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="flex items-center">
              {[1, 2, 3, 4, 5]?.map((star) => (
                <Icon
                  key={star}
                  name="Star"
                  size={16}
                  color={star <= recipe?.rating ? "#FF6B35" : "#E8E0D6"}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              ({recipe?.reviewCount} reviews)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeHero;