import { ProfileOrdersUI } from '@ui-pages';
import { Preloader } from '@ui';
import { FC, useEffect } from 'react';
import { useDispatch, useSelector } from '../../services/store';
import { fetchProfileOrders } from '../../services/slices/profileOrdersSlice';
import { selectProfileOrders } from '../../services/selectors';

export const ProfileOrders: FC = () => {
  const dispatch = useDispatch();
  const { orders, isLoading, error } = useSelector(selectProfileOrders);

  useEffect(() => {
    dispatch(fetchProfileOrders());

    const intervalId = window.setInterval(() => {
      dispatch(fetchProfileOrders());
    }, 15000);

    return () => window.clearInterval(intervalId);
  }, [dispatch]);

  if (isLoading && !orders.length) {
    return <Preloader />;
  }

  if (error) {
    return <p className='text text_type_main-medium pt-10'>{error}</p>;
  }

  return <ProfileOrdersUI orders={orders} />;
};
