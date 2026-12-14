import { useState } from 'react'; 
import axios from 'axios';
import Header from './components/Header.jsx';
import MainContent from './components/MainContent.jsx';
import './App.css';

function App() {
    const [darkMode, setDarkMode] = useState(false);
    const [activityType, setActivityType] = useState('');
    const [participants, setParticipants] = useState('');
    const [priceRange, setPriceRange] = useState('any');
    const [activity, setActivity] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);
    const [isNoResults, setIsNoResults] = useState(false);

    // Toggle dark mode
    function toggleTheme() {
        setDarkMode(darkMode => !darkMode);
    }

    // Fetch API call
    async function fetchActivity() {
        setIsLoading(true);
        setIsError(false);
        setIsNoResults(false);

        try {
            // Force a delay for loading spinner animation (testing only)
            await new Promise(resolve => setTimeout(resolve, 3000));

            // Set up query string parameters
            const params = {};

            if (activityType) {
                params.type = activityType;
            }

            if (participants) {
                params.participants = participants;
            }

            if (priceRange === 'free') {
                params.minprice = 0;
                params.maxprice = 0;
            } else if (priceRange === 'paid') {
                params.minprice = 0.01;
                params.maxprice = 1;
            }

            // Call the bored API to fetch the activity based on the params
            const response = await axios.get(
                'https://www.boredapi.com/api/activity',
                { params }
            );

            const data = response.data;

            if (data?.error === 'No activity found with the specified parameters') {
                setIsNoResults(true);
                return;
            }

            setActivity(data);
        } catch (error) {
            if (error.response?.data?.error === 'No activity found with the specified parameters') {
                setIsNoResults(true);
            } else {
                setIsError(true);
                setActivity(null);
                console.error('Error fetching activity:', error);
            }
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className={`app-container ${darkMode ? "dark" : "light" }`}>
            <Header darkMode={darkMode} toggleTheme={toggleTheme} />
            <MainContent
                activityType={activityType}
                setActivityType={setActivityType}
                participants={participants}
                setParticipants={setParticipants}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                fetchActivity={fetchActivity}
                activity={activity}
                isLoading={isLoading}
                isError={isError}
                isNoResults={isNoResults}
            />
            <footer className="app-footer">
                <p>• Powered by Bored API ✨</p>
            </footer>
        </div>
    );
}

export default App;
