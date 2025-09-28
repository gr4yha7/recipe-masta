import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const WeeklyCalendar = ({ currentWeek, onWeekChange, mealPlan, onMealSelect, onMealRemove }) => {
  const [draggedMeal, setDraggedMeal] = useState(null);

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const mealTypes = ['breakfast', 'lunch', 'dinner'];

  const formatDate = (date) => {
    return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getWeekDates = (startDate) => {
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate);
      date?.setDate(startDate?.getDate() + i);
      dates?.push(date);
    }
    return dates;
  };

  const weekDates = getWeekDates(currentWeek);

  const handleDragStart = (e, meal) => {
    setDraggedMeal(meal);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e?.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, day, mealType) => {
    e?.preventDefault();
    if (draggedMeal) {
      onMealSelect(day, mealType, draggedMeal);
      setDraggedMeal(null);
    }
  };

  const getMealForSlot = (dayIndex, mealType) => {
    const dayKey = `${currentWeek?.getTime()}-${dayIndex}`;
    return mealPlan?.[dayKey]?.[mealType];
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
    <div className="bg-card rounded-lg border border-border shadow-sm">
      {/* Week Navigation */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            iconName="ChevronLeft"
            iconPosition="left"
            onClick={() => onWeekChange(-1)}
          >
            Previous Week
          </Button>
          <h2 className="text-heading-lg font-heading font-semibold text-foreground">
            {formatDate(weekDates?.[0])} - {formatDate(weekDates?.[6])}
          </h2>
          <Button
            variant="outline"
            size="sm"
            iconName="ChevronRight"
            iconPosition="right"
            onClick={() => onWeekChange(1)}
          >
            Next Week
          </Button>
        </div>
        <Button
          variant="secondary"
          size="sm"
          iconName="RotateCcw"
          iconPosition="left"
        >
          Reset Week
        </Button>
      </div>
      {/* Calendar Grid */}
      <div className="p-4">
        <div className="grid grid-cols-8 gap-2">
          {/* Header Row */}
          <div className="font-medium text-muted-foreground text-body-sm"></div>
          {daysOfWeek?.map((day, index) => (
            <div key={day} className="text-center p-2">
              <div className="font-medium text-foreground text-body-md">{day}</div>
              <div className="text-muted-foreground text-caption">
                {formatDate(weekDates?.[index])}
              </div>
            </div>
          ))}

          {/* Meal Rows */}
          {mealTypes?.map((mealType) => (
            <React.Fragment key={mealType}>
              <div className="flex items-center justify-center p-2 bg-muted/50 rounded-md">
                <div className="flex items-center space-x-2">
                  <Icon 
                    name={mealType === 'breakfast' ? 'Coffee' : mealType === 'lunch' ? 'Sandwich' : 'UtensilsCrossed'} 
                    size={16} 
                    color="var(--color-muted-foreground)" 
                  />
                  <span className="font-medium text-muted-foreground text-body-sm capitalize">
                    {mealType}
                  </span>
                </div>
              </div>
              
              {daysOfWeek?.map((day, dayIndex) => {
                const meal = getMealForSlot(dayIndex, mealType);
                return (
                  <div
                    key={`${day}-${mealType}`}
                    className="min-h-24 p-2 border border-border rounded-md bg-background hover:bg-muted/30 transition-colors duration-200"
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, dayIndex, mealType)}
                  >
                    {meal ? (
                      <div
                        className="relative group cursor-move bg-card border border-border rounded-md p-2 h-full shadow-sm hover:shadow-md transition-all duration-200"
                        draggable
                        onDragStart={(e) => handleDragStart(e, meal)}
                      >
                        <div className="flex items-start space-x-2">
                          <Image
                            src={meal?.image}
                            alt={meal?.name}
                            className="w-12 h-12 rounded-md object-cover flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-foreground text-body-sm truncate">
                              {meal?.name}
                            </h4>
                            <div className="flex items-center space-x-2 mt-1">
                              <span className="flex items-center space-x-1 text-caption text-muted-foreground">
                                <Icon name="Clock" size={12} />
                                <span>{meal?.cookTime}</span>
                              </span>
                              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getDifficultyColor(meal?.difficulty)}`}>
                                {meal?.difficulty}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <Button
                          variant="ghost"
                          size="xs"
                          iconName="X"
                          className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-6 h-6"
                          onClick={() => onMealRemove(dayIndex, mealType)}
                        />
                      </div>
                    ) : (
                      <div className="h-full flex items-center justify-center border-2 border-dashed border-border rounded-md text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors duration-200">
                        <div className="text-center">
                          <Icon name="Plus" size={20} className="mx-auto mb-1" />
                          <span className="text-caption">Add meal</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeeklyCalendar;