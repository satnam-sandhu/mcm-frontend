import { useEffect, useState, useCallback } from 'react';

const SessionTimeout = ({ onTimeout }: any): null => {
	const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout | null>(null);

	const resetTimeout = useCallback(() => {
		if (timeoutId) {
			clearTimeout(timeoutId);
		}

		const newTimeoutId = setTimeout(() => {
			onTimeout();
		}, 1 * 60 * 1000);

		setTimeoutId(newTimeoutId);
	}, [timeoutId, onTimeout]);

	const handleActivity = useCallback(() => {
		resetTimeout();
	}, [resetTimeout]);

	useEffect(() => {
		resetTimeout();

		// Attach event listeners for user activity
		window.addEventListener('mousemove', handleActivity);
		window.addEventListener('keydown', handleActivity);

		// Cleanup event listeners on component unmount
		return () => {
			if (timeoutId) {
				clearTimeout(timeoutId);
			}

			window.removeEventListener('mousemove', handleActivity);
			window.removeEventListener('keydown', handleActivity);
		};
	}, [timeoutId, handleActivity, resetTimeout]);

	// Returning `null` explicitly
	return null;
};

export default SessionTimeout;
