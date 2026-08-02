import styles from './constructor-page.module.css';

import { BurgerIngredients } from '../../components';
import { BurgerConstructor } from '../../components';
import { Preloader } from '../../components/ui';
import { FC } from 'react';
import { useSelector } from '../../services/store';
import { selectIngredientsState } from '../../services/selectors';

export const ConstructorPage: FC = () => {
  const { ingredients, isLoading, error } = useSelector(selectIngredientsState);

  if (isLoading) {
    return <Preloader />;
  }

  if (error) {
    return (
      <div className={`${styles.title} text text_type_main-medium pt-4`}>
        {error}
      </div>
    );
  }

  if (!ingredients.length) {
    return (
      <div className={`${styles.title} text text_type_main-medium pt-4`}>
        Нет ингредиентов
      </div>
    );
  }

  return (
    <main className={styles.containerMain}>
      <h1
        className={`${styles.title} text text_type_main-large mt-10 mb-5 pl-5`}
      >
        Соберите бургер
      </h1>
      <div className={`${styles.main} pl-5 pr-5`}>
        <BurgerIngredients />
        <BurgerConstructor />
      </div>
    </main>
  );
};
