import { useEffect } from 'react';
import ActivityFilters from './ActivityFilters.jsx';
import GenerateButton from './GenerateButton.jsx';
import ActivityCard from './ActivityCard.jsx';
import Typewriter from 'typewriter-effect';
import './MainContent.css';

function MainContent({
    activityType,
    setActivityType,
    participants,
    setParticipants,
    priceRange,
    setPriceRange,
    fetchActivity,
    activity,
    isLoading,
    isError,
    isNoResults
}) {
    // Scroll to the bottom of the page upon activity generation
    useEffect(() => {
        if (!isLoading && !activity && !isError) return;

        window.scrollTo({
            top: document.documentElement.scrollHeight,
            behavior: 'smooth'
        });
    }, [isLoading, activity, isError]);

    return (
        <>
            <main className="main-section">
                <h1>
                    <Typewriter
                        component="span"
                        options={{
                            strings: ['Feeling bored?'],
                            autoStart: true,
                            loop: true,
                            delay: 'natural',
                            deleteSpeed: 'natural',
                            cursor: '_',
                            cursorBlink: true,
                            keepLastString: true
                        }}
                    />
                </h1>
                <p>Let's find something to do.</p>
            </main>
            <ActivityFilters
                activityType={activityType}
                setActivityType={setActivityType}
                participants={participants}
                setParticipants={setParticipants}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
            />
            <GenerateButton fetchActivity={fetchActivity} />
            <ActivityCard
                activity={activity}
                isLoading={isLoading}
                isError={isError}
                isNoResults={isNoResults}
            />
        </>
    );
}

export default MainContent;
