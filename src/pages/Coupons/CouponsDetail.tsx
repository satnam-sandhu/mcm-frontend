import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';

import { Box, Button, Text } from 'atoms';
import { AskConfirmation, BodyContainer, PageHeader } from 'molecules';
import { urlQueryToObj } from 'utils/buildQuery';

import { CouponForm } from './CouponForm';
import { ViewCouponDetails } from './ViewCouponDetails';

import useCoupons from './context/coupons';

export interface TagsDetailProps {}

export const CouponsDetail: React.FC<TagsDetailProps> = (_props: TagsDetailProps) => {
	const { id, mode }: any = useParams();
	const navigate = useNavigate();
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);

	const {
		state: { currentCoupon },
		actions: { getOne, createOne, updateOne, deleteCoupon },
	} = useCoupons();

	useEffect(() => {
		if (id) getOne(id);
	}, []);

	return (
		<>
			<PageHeader
				title={
					id
						? mode === 'view'
							? 'Discount code detail'
							: 'Edit Discount code'
						: 'Add New Discount Code'
				}
				pl="10px"
			>
				{mode === 'view' && (
					<Box>
						<Button
							id="view"
							variant="primary"
							cursor="pointer"
							ml="1.6rem"
							onClick={() => navigate(`/admin/coupons/edit/${id}`)}
						>
							Edit
						</Button>
					</Box>
				)}
			</PageHeader>

			<BodyContainer bg="transparent" width={{ xs: '100%', md: '50%' }}>
				<Box
					background="white.0"
					borderRadius="0.5rem"
					boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
				>
					{mode === 'view' ? (
						<ViewCouponDetails defaultValue={currentCoupon || {}} />
					) : (
						<CouponForm
							onSubmit={(coupons) => {
								if (id) {
									let query: any = urlQueryToObj(window.location.search);
									updateOne(id, coupons, () => {
										//navigate('/admin/coupons');
										if (query?.previousPage)
											window.location.href = query?.previousPage;
										else navigate(query?.previousPage || '/admin/coupons');
									});
								} else {
									createOne(coupons, () => {
										navigate('/admin/coupons');
									});
								}
							}}
							defaultValue={id && currentCoupon?._id ? currentCoupon : {}}
						/>
					)}
				</Box>
				<AskConfirmation
					title={'Delete Coupon?'}
					message={
						<Text>
							Are you sure you wish to delete this coupon? This action is
							irreversible.
						</Text>
					}
					visible={askDeleteConfirmation}
					onClose={() => {
						setAskDeleteConfirmation(false);
					}}
					onOk={() => {
						deleteCoupon(id, false, () => {
							navigate('/admin/coupons');
						});
						setAskDeleteConfirmation(false);
					}}
					onOkText={'Delete'}
				/>
			</BodyContainer>
		</>
	);
};
