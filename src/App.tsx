import { useTimer } from './hooks/useTimer';

function App() {
	const { time, isRunning, start, pause, reset } = useTimer(60 * 5); //! <-- Use of a custom hook

	const displayMinutes = Math.floor(time / 60)
		.toString()
		.padStart(2, '0');

	const displaySeconds = (time % 60).toString().padStart(2, '0');

	const formattedTime = `${displayMinutes}:${displaySeconds}`;

	return (
		<div className='min-h-dvh flex flex-col items-center justify-center gap-15'>
			<h1 className='text-6xl'>{formattedTime}</h1>

			<div className='flex gap-6'>
				<button className='cursor-pointer py-2 px-8 border' onClick={start} disabled={isRunning}>
					Start
				</button>
				<button className='cursor-pointer py-2 px-8 border' onClick={pause} disabled={!isRunning}>
					Stop
				</button>
				<button className='cursor-pointer py-2 px-8 border' onClick={reset}>
					Reset
				</button>
			</div>
		</div>
	);
}

export default App;
