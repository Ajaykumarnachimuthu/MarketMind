import React, { useEffect, useState } from 'react';

export default function CountdownTimer({ initialSeconds, onTimeout }) {
    const [seconds, setSeconds] = useState(initialSeconds);

    useEffect(() => {
        if (seconds <= 0) {
            onTimeout();
            return;
        }

        const timer = setTimeout(() => {
            setSeconds(seconds - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [seconds, onTimeout]);

    return (
        <div className="text-center text-2xl font-bold">
            Time remaining: {seconds}s
        </div>
    );
}