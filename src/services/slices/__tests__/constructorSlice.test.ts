import constructorReducer, {
  addIngredient,
  clearOrderModal,
  createOrder,
  moveIngredient,
  removeIngredient
} from '../constructorSlice';
import { TConstructorIngredient, TIngredient, TOrder } from '@utils-types';

const bun: TIngredient = {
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
};

const main: TIngredient = {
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
};

const sauce: TConstructorIngredient = {
  _id: '643d69a5c3f7b9001cfa0942',
  name: 'Соус Spicy-X',
  type: 'sauce',
  proteins: 30,
  fat: 20,
  carbohydrates: 40,
  calories: 30,
  price: 90,
  image: '/images/sauce.png',
  image_large: '/images/sauce-large.png',
  image_mobile: '/images/sauce-mobile.png',
  id: 'sauce-id'
};

const mainWithId: TConstructorIngredient = {
  ...main,
  id: 'main-id'
};

const order: TOrder = {
  _id: 'order-id',
  status: 'done',
  name: 'Краторный бургер',
  createdAt: '2026-08-08T00:00:00.000Z',
  updatedAt: '2026-08-08T00:00:00.000Z',
  number: 777,
  ingredients: [bun._id, main._id, bun._id]
};

describe('burgerConstructor reducer', () => {
  test('returns initial state for an unknown action', () => {
    expect(constructorReducer(undefined, { type: 'UNKNOWN' })).toEqual({
      constructorItems: {
        bun: null,
        ingredients: []
      },
      orderRequest: false,
      orderModalData: null,
      orderError: null
    });
  });

  test('handles addIngredient for buns', () => {
    const state = constructorReducer(undefined, addIngredient(bun));

    expect(state.constructorItems.bun).toEqual(
      expect.objectContaining({
        _id: bun._id,
        name: bun.name,
        id: expect.any(String)
      })
    );
    expect(state.constructorItems.ingredients).toEqual([]);
  });

  test('handles addIngredient for fillings', () => {
    const state = constructorReducer(undefined, addIngredient(main));

    expect(state.constructorItems.bun).toBeNull();
    expect(state.constructorItems.ingredients).toEqual([
      expect.objectContaining({
        _id: main._id,
        name: main.name,
        id: expect.any(String)
      })
    ]);
  });

  test('handles removeIngredient', () => {
    const state = constructorReducer(
      {
        constructorItems: {
          bun,
          ingredients: [mainWithId, sauce]
        },
        orderRequest: false,
        orderModalData: null,
        orderError: null
      },
      removeIngredient(mainWithId.id)
    );

    expect(state.constructorItems.ingredients).toEqual([sauce]);
  });

  test('handles moveIngredient', () => {
    const state = constructorReducer(
      {
        constructorItems: {
          bun,
          ingredients: [mainWithId, sauce]
        },
        orderRequest: false,
        orderModalData: null,
        orderError: null
      },
      moveIngredient({ fromIndex: 0, toIndex: 1 })
    );

    expect(state.constructorItems.ingredients).toEqual([sauce, mainWithId]);
  });

  test('handles clearOrderModal', () => {
    const state = constructorReducer(
      {
        constructorItems: {
          bun,
          ingredients: [mainWithId]
        },
        orderRequest: false,
        orderModalData: order,
        orderError: 'Ошибка'
      },
      clearOrderModal()
    );

    expect(state.orderModalData).toBeNull();
    expect(state.orderError).toBeNull();
    expect(state.constructorItems.ingredients).toEqual([mainWithId]);
  });

  test('handles createOrder.pending', () => {
    const state = constructorReducer(
      {
        constructorItems: {
          bun,
          ingredients: [mainWithId]
        },
        orderRequest: false,
        orderModalData: null,
        orderError: 'Ошибка'
      },
      createOrder.pending('', [bun._id, main._id, bun._id])
    );

    expect(state.orderRequest).toBe(true);
    expect(state.orderError).toBeNull();
  });

  test('handles createOrder.fulfilled', () => {
    const state = constructorReducer(
      {
        constructorItems: {
          bun,
          ingredients: [mainWithId]
        },
        orderRequest: true,
        orderModalData: null,
        orderError: null
      },
      createOrder.fulfilled(order, '', order.ingredients)
    );

    expect(state).toEqual({
      constructorItems: {
        bun: null,
        ingredients: []
      },
      orderRequest: false,
      orderModalData: order,
      orderError: null
    });
  });

  test('handles createOrder.rejected', () => {
    const state = constructorReducer(
      {
        constructorItems: {
          bun,
          ingredients: [mainWithId]
        },
        orderRequest: true,
        orderModalData: null,
        orderError: null
      },
      createOrder.rejected(
        new Error('Не удалось оформить заказ'),
        '',
        order.ingredients
      )
    );

    expect(state.orderRequest).toBe(false);
    expect(state.orderError).toBe('Не удалось оформить заказ');
  });
});
