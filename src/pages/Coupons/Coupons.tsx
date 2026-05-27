import { FC } from 'react';
import { Routes, Route } from 'react-router-dom';

import { CouponsDetail } from './CouponsDetail';
import { CouponsList } from './CouponsList';

import { CouponProvider } from './context/coupons';

export interface CouponsProps {}

export const CouponsPage: FC<CouponsProps> = (_props: CouponsProps) => {
	return (
		<CouponProvider>
			<Routes>
				<Route path={`/add`} element={<CouponsDetail />} />
				<Route path={`/:mode/:id`} element={<CouponsDetail />} />
				<Route path={`/`} element={<CouponsList />} />
			</Routes>
		</CouponProvider>
	);
};
