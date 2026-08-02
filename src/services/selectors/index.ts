import { RootState } from '../store';

export const selectIngredientsState = (state: RootState) => state.ingredients;
export const selectIngredients = (state: RootState) =>
  state.ingredients.ingredients;
export const selectBuns = (state: RootState) =>
  state.ingredients.ingredients.filter(
    (ingredient) => ingredient.type === 'bun'
  );
export const selectMains = (state: RootState) =>
  state.ingredients.ingredients.filter(
    (ingredient) => ingredient.type === 'main'
  );
export const selectSauces = (state: RootState) =>
  state.ingredients.ingredients.filter(
    (ingredient) => ingredient.type === 'sauce'
  );
export const selectIngredientById = (id?: string) => (state: RootState) =>
  state.ingredients.ingredients.find((ingredient) => ingredient._id === id);

export const selectConstructorItems = (state: RootState) =>
  state.burgerConstructor.constructorItems;
export const selectConstructorState = (state: RootState) =>
  state.burgerConstructor;

export const selectFeed = (state: RootState) => state.feed;
export const selectFeedOrders = (state: RootState) => state.feed.orders;

export const selectOrderDetails = (state: RootState) => state.orderDetails;
export const selectOrderByNumber = (number?: number) => (state: RootState) =>
  [...state.feed.orders, ...state.profileOrders.orders].find(
    (order) => order.number === number
  ) ||
  (state.orderDetails.order?.number === number
    ? state.orderDetails.order
    : null);

export const selectProfileOrders = (state: RootState) => state.profileOrders;

export const selectAuth = (state: RootState) => state.auth;
export const selectUser = (state: RootState) => state.auth.user;
export const selectIsAuth = (state: RootState) => Boolean(state.auth.user);
export const selectIsAuthChecked = (state: RootState) =>
  state.auth.isAuthChecked;
