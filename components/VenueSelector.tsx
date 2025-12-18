import React from 'react';
import styles from './VenueSelector.module.css';
import { venues } from '../lib/mockData';

interface VenueSelectorProps {
    selectedVenueId: string;
    onSelect: (venueId: string) => void;
}

const VenueSelector: React.FC<VenueSelectorProps> = ({ selectedVenueId, onSelect }) => {
    return (
        <div className={styles.container}>
            <select
                value={selectedVenueId}
                onChange={(e) => onSelect(e.target.value)}
                className={styles.select}
            >
                <option value="all">All Venues</option>
                {venues.map((venue) => (
                    <option key={venue.id} value={venue.id}>
                        {venue.name}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default VenueSelector;
