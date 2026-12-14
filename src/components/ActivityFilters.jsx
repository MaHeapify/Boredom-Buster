import './ActivityFilters.css';

function ActivityFilters({
    activityType,
    setActivityType,
    participants,
    setParticipants,
    priceRange,
    setPriceRange
}) {
    return (
        <div className='activity-filters-section'>
            <div className="filter-group">
                <label>Activity type</label>
                <select
                    value={activityType}
                    onChange={(event) => setActivityType(event.target.value)}
                >
                    <option value="">Any type</option>
                    <option value="education">Education</option>
                    <option value="recreational">Recreational</option>
                    <option value="social">Social</option>
                    <option value="charity">Charity</option>
                    <option value="cooking">Cooking</option>
                    <option value="relaxation">Relaxation</option>
                    <option value="busywork">Busywork</option>
                </select>
            </div>

            <div className="filter-group">
                <label>Budget</label>
                <select
                    value={priceRange}
                    onChange={(event) => setPriceRange(event.target.value)}
                >
                    <option value="any">Any budget</option>
                    <option value="free">Free</option>
                    <option value="paid">Paid</option>
                </select>
            </div>

            <div className="filter-group">
                <label>Participants</label>
                <select
                    value={participants}
                    onChange={(event) => setParticipants(event.target.value)}
                >
                    <option value="">Any number</option>
                    <option value="1">1 person</option>
                    <option value="2">2 people</option>
                    <option value="3">3 people</option>
                    <option value="4">4 people</option>
                    <option value="5">5 people</option>
                    <option value="6">6 people</option>
                    <option value="8">8 people</option>
                </select>
            </div>
        </div>
    );
}

export default ActivityFilters;
