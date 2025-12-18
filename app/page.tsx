"use client";

import React, { useState, useEffect } from 'react';
import CustomerWidget from '../components/CustomerWidget';
import { getVenueData, venues, TimeRange } from '../lib/mockData';
import styles from './page.module.css';

export default function Home() {
  const [selectedVenueId, setSelectedVenueId] = useState<string>('all');
  const [selectedTimeRange, setSelectedTimeRange] = useState<TimeRange>('1m');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentData = getVenueData(selectedVenueId, selectedTimeRange);

  const getVenueName = (id: string) => {
    if (id === 'all') return 'All Group Venues';
    return venues.find(v => v.id === id)?.name || 'Unknown Venue';
  };

  if (!mounted) return null;

  return (
    <main className={styles.main}>
      <header className={styles.navbar}>
        <div className={styles.brand}>nollie.</div>
        <div className={styles.userProfile}>JF</div>
      </header>

      <div className={styles.content}>
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Dashboard</h1>
          <p className={styles.pageSubtitle}>Welcome back, Jordan.</p>
        </div>

        <section className={styles.widgets}>
          <CustomerWidget
            data={currentData}
            venueName={getVenueName(selectedVenueId)}
            selectedVenueId={selectedVenueId}
            onVenueSelect={setSelectedVenueId}
            selectedTimeRange={selectedTimeRange}
            onTimeRangeSelect={setSelectedTimeRange}
          />
        </section>
      </div>
    </main>
  );
}
