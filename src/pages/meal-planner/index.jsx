import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import WeeklyCalendar from './components/WeeklyCalendar';
import RecipeSidebar from './components/RecipeSidebar';
import WeeklyStats from './components/WeeklyStats';
import NutritionalAnalysis from './components/NutritionalAnalysis';
import QuickActions from './components/QuickActions';

const MealPlanner = () => {
  const [currentWeek, setCurrentWeek] = useState(() => {
    const today = new Date();
    const monday = new Date(today);
    monday?.setDate(today?.getDate() - today?.getDay() + 1);
    return monday;
  });
  
  const [mealPlan, setMealPlan] = useState({});
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('calendar');

  // Load saved meal plan from localStorage on component mount
  useEffect(() => {
    const savedMealPlan = localStorage.getItem('recipemasta-meal-plan');
    if (savedMealPlan) {
      try {
        setMealPlan(JSON.parse(savedMealPlan));
      } catch (error) {
        console.error('Error loading meal plan:', error);
      }
    }
  }, []);

  // Save meal plan to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('recipemasta-meal-plan', JSON.stringify(mealPlan));
  }, [mealPlan]);

  const handleWeekChange = (direction) => {
    const newWeek = new Date(currentWeek);
    newWeek?.setDate(currentWeek?.getDate() + (direction * 7));
    setCurrentWeek(newWeek);
  };

  const handleMealSelect = (dayIndex, mealType, recipe) => {
    const dayKey = `${currentWeek?.getTime()}-${dayIndex}`;
    setMealPlan(prev => ({
      ...prev,
      [dayKey]: {
        ...prev?.[dayKey],
        [mealType]: recipe
      }
    }));
  };

  const handleMealRemove = (dayIndex, mealType) => {
    const dayKey = `${currentWeek?.getTime()}-${dayIndex}`;
    setMealPlan(prev => {
      const updated = { ...prev };
      if (updated?.[dayKey]) {
        delete updated?.[dayKey]?.[mealType];
        if (Object.keys(updated?.[dayKey])?.length === 0) {
          delete updated?.[dayKey];
        }
      }
      return updated;
    });
  };

  const handleRecipeSelect = (recipe) => {
    // Close sidebar on mobile after selection
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
    console.log('Recipe selected:', recipe);
  };

  const handleGenerateShoppingList = () => {
    console.log('Generating shopping list from meal plan:', mealPlan);
  };

  const handleCopyWeek = () => {
    const previousWeek = new Date(currentWeek);
    previousWeek?.setDate(currentWeek?.getDate() - 7);
    const previousWeekKey = previousWeek?.getTime();
    
    // Copy meals from previous week to current week
    const updatedMealPlan = { ...mealPlan };
    for (let i = 0; i < 7; i++) {
      const prevDayKey = `${previousWeekKey}-${i}`;
      const currentDayKey = `${currentWeek?.getTime()}-${i}`;
      if (mealPlan?.[prevDayKey]) {
        updatedMealPlan[currentDayKey] = { ...mealPlan?.[prevDayKey] };
      }
    }
    setMealPlan(updatedMealPlan);
  };

  const handleClearWeek = () => {
    const currentWeekKey = currentWeek?.getTime();
    const updatedMealPlan = { ...mealPlan };
    
    // Remove all meals for current week
    for (let i = 0; i < 7; i++) {
      const dayKey = `${currentWeekKey}-${i}`;
      delete updatedMealPlan?.[dayKey];
    }
    setMealPlan(updatedMealPlan);
  };

  const viewOptions = [
    { id: 'calendar', label: 'Calendar', icon: 'Calendar' },
    { id: 'stats', label: 'Stats', icon: 'BarChart3' },
    { id: 'nutrition', label: 'Nutrition', icon: 'Activity' },
    { id: 'actions', label: 'Actions', icon: 'Zap' }
  ];

  const renderActiveView = () => {
    switch (activeView) {
      case 'stats':
        return <WeeklyStats mealPlan={mealPlan} currentWeek={currentWeek} />;
      case 'nutrition':
        return <NutritionalAnalysis mealPlan={mealPlan} />;
      case 'actions':
        return (
          <QuickActions
            mealPlan={mealPlan}
            onGenerateShoppingList={handleGenerateShoppingList}
            onCopyWeek={handleCopyWeek}
            onClearWeek={handleClearWeek}
          />
        );
      default:
        return (
          <WeeklyCalendar
            currentWeek={currentWeek}
            onWeekChange={handleWeekChange}
            mealPlan={mealPlan}
            onMealSelect={handleMealSelect}
            onMealRemove={handleMealRemove}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Main Content */}
      <div className="pt-16 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6">
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <div>
              <h1 className="text-heading-xl font-heading font-bold text-foreground mb-2">
                Meal Planner
              </h1>
              <p className="text-body-md text-muted-foreground">
                Organize your weekly meals and create balanced nutrition plans with AI assistance
              </p>
            </div>
            
            <div className="flex items-center space-x-3 mt-4 lg:mt-0">
              <Button
                variant="outline"
                iconName="Menu"
                iconPosition="left"
                className="lg:hidden"
                onClick={() => setIsSidebarOpen(true)}
              >
                Recipe Library
              </Button>
              
              <Button
                variant="secondary"
                iconName="Calendar"
                iconPosition="left"
              >
                Today
              </Button>
            </div>
          </div>

          {/* View Navigation */}
          <div className="flex space-x-1 mb-6 bg-muted p-1 rounded-lg overflow-x-auto">
            {viewOptions?.map((view) => (
              <button
                key={view?.id}
                className={`
                  flex items-center space-x-2 px-4 py-2 rounded-md text-body-sm font-medium whitespace-nowrap
                  transition-all duration-200
                  ${activeView === view?.id
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
                  }
                `}
                onClick={() => setActiveView(view?.id)}
              >
                <Icon name={view?.icon} size={16} />
                <span>{view?.label}</span>
              </button>
            ))}
          </div>

          {/* Main Layout */}
          <div className="flex gap-6">
            {/* Main Content Area */}
            <div className="flex-1 min-w-0">
              {renderActiveView()}
            </div>

            {/* Desktop Sidebar */}
            <div className="hidden lg:block w-80 flex-shrink-0">
              <RecipeSidebar
                isOpen={true}
                onToggle={() => {}}
                onRecipeSelect={handleRecipeSelect}
              />
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Recipe Sidebar */}
      <RecipeSidebar
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        onRecipeSelect={handleRecipeSelect}
      />
      {/* Floating Action Button (Mobile) */}
      <div className="fixed bottom-20 right-4 lg:hidden z-30">
        <Button
          variant="default"
          size="icon"
          iconName="Plus"
          className="w-14 h-14 rounded-full shadow-lg"
          onClick={() => setIsSidebarOpen(true)}
        />
      </div>
    </div>
  );
};

export default MealPlanner;