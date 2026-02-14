// src/routes/order/success/+page.ts
import type { PageLoad } from './$types';

export const load: PageLoad = ({ url }) => {
	const orderId = url.searchParams.get('orderId') || '';
	return {
		orderId
	};
};
