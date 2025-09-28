import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import MealPlanner from './pages/meal-planner';
import Login from './pages/login';
import AIChatInterface from './pages/ai-chat-interface';
import RecipeDetails from './pages/recipe-details';
import UserProfile from './pages/user-profile';
import Register from './pages/register';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AIChatInterface />} />
        <Route path="/meal-planner" element={<MealPlanner />} />
        <Route path="/login" element={<Login />} />
        <Route path="/ai-chat-interface" element={<AIChatInterface />} />
        <Route path="/recipe-details" element={<RecipeDetails />} />
        <Route path="/user-profile" element={<UserProfile />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
