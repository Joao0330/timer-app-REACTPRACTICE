import { useEffect, useRef, useState } from 'react';

export const useTimer = (initialTime: number) => {
	const [time, setTime] = useState(initialTime);
	const [isRunning, setIsRunning] = useState(false);

	const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

	const start = () => {
		if (intervalRef.current) return;

		setIsRunning(true);

		intervalRef.current = setInterval(() => {
			console.log(intervalRef.current);
			setTime(prev => {
				if (prev <= 1) {
					if (intervalRef.current !== null) {
						clearInterval(intervalRef.current);
					}
					intervalRef.current = null;
					setIsRunning(false);
					return 0;
				}
				return prev - 1;
			});
		}, 1000);
	};

	const pause = () => {
		if (intervalRef.current !== null) {
			clearInterval(intervalRef.current);
		}
		intervalRef.current = null;
		setIsRunning(false);
	};

	const reset = () => {
		pause();
		setTime(initialTime);
	};

	useEffect(() => {
		return () => {
			if (intervalRef.current !== null) {
				clearInterval(intervalRef.current);
			}
		};
	}, []);

	return { time, isRunning, start, pause, reset };
};
