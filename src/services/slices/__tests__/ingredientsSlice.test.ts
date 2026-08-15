import ingredientsReducer, { fetchIngredients } from '../ingredientsSlice';
import { TIngredient } from '@utils-types';

const mockIngredients: TIngredient[] = [
  {
    _id: '643d69a5c3f7b9001cfa093c',
    name: 'Краторная булка N-200i',
    type: 'bun',
    proteins: 80,
    fat: 24,
    carbohydrates: 53,
    calories: 420,
    price: 1255,
    image: '/images/bun.png',
    image_large: '/images/bun-large.png',
    image_mobile: '/images/bun-mobile.png'
  },
  {
    _id: '643d69a5c3f7b9001cfa0941',
    name: 'Биокотлета из марсианской Магнолии',
    type: 'main',
    proteins: 420,
    fat: 142,
    carbohydrates: 242,
    calories: 4242,
    price: 424,
    image: '/images/main.png',
    image_large: '/images/main-large.png',
    image_mobile: '/images/main-mobile.png'
  }
];

describe('ingredients reducer', () => {
  test('returns initial state for an unknown action', () => {
    expect(ingredientsReducer(undefined, { type: 'UNKNOWN' })).toEqual({
      ingredients: [],
      isLoading: false,
      error: null
    });
  });

  test('handles fetchIngredients.pending', () => {
    const state = ingredientsReducer(
      {
        ingredients: mockIngredients,
        isLoading: false,
        error: 'Ошибка'
      },
      fetchIngredients.pending('')
    );

    expect(state).toEqual({
      ingredients: mockIngredients,
      isLoading: true,
      error: null
    });
  });

  test('handles fetchIngredients.fulfilled', () => {
    const state = ingredientsReducer(
      {
        ingredients: [],
        isLoading: true,
        error: null
      },
      fetchIngredients.fulfilled(mockIngredients, '')
    );

    expect(state).toEqual({
      ingredients: mockIngredients,
      isLoading: false,
      error: null
    });
  });

  test('handles fetchIngredients.rejected', () => {
    const state = ingredientsReducer(
      {
        ingredients: [],
        isLoading: true,
        error: null
      },
      fetchIngredients.rejected(new Error('Сервер недоступен'), '')
    );

    expect(state).toEqual({
      ingredients: [],
      isLoading: false,
      error: 'Сервер недоступен'
    });
  });
});
