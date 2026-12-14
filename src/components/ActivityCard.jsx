import { Users, Tag, Accessibility } from 'lucide-react';
import { HashLoader } from 'react-spinners';
import Typewriter from 'typewriter-effect';
import './ActivityCard.css';

// Return accessibility label based on the accessibility value
function getAccessibilityLabel(value) {
    if (value <= 0.33) {
        return 'Easy';
    }

    if (value <= 0.66) {
        return 'Moderate';
    }

    return 'Challenging';
}

function ActivityCard({ 
    activity, 
    isLoading, 
    isError,
    isNoResults
}) {
    // Trigger loading spinner until API response is fetched
    if (isLoading) {
        return (
            <div className="activity-card activity-loader">
                <HashLoader color="#6366f1" />
                <h2>
                    Finding something fun
                    <Typewriter
                        component="span"
                        style={{
                            display: 'inline-block',
                            width: '3ch',
                            textAlign: 'left'
                        }}
                        options={{
                            strings: ['.', '..', '...'],
                            autoStart: true,
                            loop: true,
                            delay: 150,
                            deleteSpeed: 80,
                            pauseFor: 200,
                            cursor: ''
                        }}
                    />
                </h2>
            </div>
        );
    }

    // Display error message if API fails or doesn't return any data
    if (isError) {
        return (
            <div className="activity-card activity-error">
                <div className="activity-image">
                    <img src='/images/failed-icon.png' />
                </div>
                <h2>Oops! The server said 'nah'!<br/>Try again in some time.</h2>
            </div>    
        );
    }

    if (isNoResults) {
        return (
            <div className="activity-card activity-error">
                <div className="activity-image">
                    <img src='/images/failed-icon.png' />
                </div>
                <h2>No activities found!<br/>Try changing your filters.</h2>
            </div>
        );
    }

    if (!activity) return null; 
        
    const activityIcons = {
        education: '/images/education-icon.png',
        recreational: '/images/recreational-icon.png',
        social: '/images/social-icon.png',
        charity: '/images/charity-icon.png',
        cooking: '/images/cooking-icon.png',
        relaxation: '/images/relaxation-icon.png',
        busywork: '/images/busywork-icon.png'
    }

    const imageSrc = activityIcons[activity.type] ?? '/images/target-icon.png'

    return (
        <div className="activity-card">
            <div className="activity-image">
                <img src={imageSrc} />
            </div>
            <div className="activity-content">
                <h2>{activity.activity}</h2>

                <span className="activity-type">
                    {activity.type}
                </span>

                <div className="activity-details">
                    <div className="detail-item">
                        <Users size={24} />
                        <span>
                            {activity.participants} {activity.participants === 1 ? 'person' : 'people' }
                        </span>
                    </div>

                    <div className="detail-item">
                        <Tag size={24} />
                        <span>
                            {activity.price === 0 ? 'Free' : 'Paid'}
                        </span>
                    </div>

                    <div className="detail-item">
                        <Accessibility size={24} />
                        <span>
                            Accessibility: {getAccessibilityLabel(activity.accessibility)}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ActivityCard;
