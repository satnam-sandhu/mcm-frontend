import React, { useEffect } from 'react';

export const FreshdeskWidgetIntegration = () => {
	useEffect(() => {
		// Load the Freshdesk widget script dynamically
		const freshdeskScript = document.createElement('script');
		freshdeskScript.type = 'text/javascript';
		freshdeskScript.async = true;
		freshdeskScript.src = 'https://wekan.freshdesk.com/widget.js';
		document.body.appendChild(freshdeskScript);
	}, []);

	return (
		<div>
			<div id="freshwidget" aria-hidden="true"></div>
		</div>
	);
};
