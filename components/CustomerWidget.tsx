import React from 'react';
import styles from './CustomerWidget.module.css';
import { CustomerStats, TimeRange } from '../lib/mockData';
import VenueSelector from './VenueSelector';

interface CustomerWidgetProps {
    data: CustomerStats;
    venueName: string;
    selectedVenueId: string;
    onVenueSelect: (id: string) => void;
    selectedTimeRange: TimeRange;
    onTimeRangeSelect: (range: TimeRange) => void;
}

const TrendIcon = ({ trend }: { trend: 'up' | 'down' | 'neutral' }) => {
    if (trend === 'up') return <span className={styles.trendUp}>↑</span>;
    if (trend === 'down') return <span className={styles.trendDown}>↓</span>;
    return null;
};

const StatBlock = ({ label, value, trend, subtext }: { label: string; value: string | number; trend?: 'up' | 'down' | 'neutral'; subtext?: string }) => (
    <div className={styles.statBlock}>
        <div className={styles.statHeader}>{label}</div>
        <div className={styles.statValueRow}>
            {trend && <TrendIcon trend={trend} />}
            <span className={styles.statValue}>{value}</span>
        </div>
        {subtext && <div className={styles.statSubtext}>{subtext}</div>}
    </div>
);

const DetailRow = ({ label, value }: { label: string; value: string | number }) => (
    <div className={styles.detailRow}>
        <span className={styles.detailLabel}>{label}</span>
        <span className={styles.detailValue}>{value}</span>
    </div>
);

const CustomerWidget: React.FC<CustomerWidgetProps> = ({
    data,
    selectedVenueId,
    onVenueSelect,
    selectedTimeRange,
    onTimeRangeSelect
}) => {
    return (
        <div className={styles.container}>
            <div className={styles.headerRow}>
                <h3 className={styles.header}>Key Stats</h3>
                <VenueSelector selectedVenueId={selectedVenueId} onSelect={onVenueSelect} />
            </div>

            <div className={styles.controlsRow}>
                <div className={styles.segmentedControl}>
                    <button
                        className={`${styles.segmentBtn} ${selectedTimeRange === '1m' ? styles.active : ''}`}
                        onClick={() => onTimeRangeSelect('1m')}
                    >
                        1 month
                    </button>
                    <button
                        className={`${styles.segmentBtn} ${selectedTimeRange === '1y' ? styles.active : ''}`}
                        onClick={() => onTimeRangeSelect('1y')}
                    >
                        1 year
                    </button>
                    <button
                        className={`${styles.segmentBtn} ${selectedTimeRange === 'all' ? styles.active : ''}`}
                        onClick={() => onTimeRangeSelect('all')}
                    >
                        All time
                    </button>
                </div>
            </div>

            <div className={styles.section}>
                <StatBlock
                    label="Total visits"
                    value={data.totalVisits.value}
                    trend={data.totalVisits.trend}
                    subtext={`Last visit on ${data.totalVisits.lastDate}`}
                />
                <div className={styles.detailsGroup}>
                    <DetailRow label="Cancellation rate" value={data.cancellationRate} />
                    <DetailRow label="No-show rate" value={data.noShowRate} />
                    <DetailRow label="Average group size" value={data.avgGroupSize} />
                </div>
            </div>

            <div className={styles.separator} />

            <div className={styles.section}>
                <StatBlock
                    label="Average spend"
                    value={`$${data.averageSpend.value.toFixed(2)}`}
                    trend={data.averageSpend.trend}
                    subtext={`Last spend $${data.averageSpend.lastSpend || 0}.00`}
                />
                <DetailRow label="Total spend" value={`$${data.totalSpend.value.toFixed(2)}`} />
            </div>

            <div className={styles.separator} />

            <div className={styles.section}>
                <div className={styles.listHeader}>Most ordered food items</div>
                <div className={styles.itemList}>
                    {data.mostOrderedFood.map((item, i) => (
                        <span key={i} className={styles.item}>{item.name}{i < data.mostOrderedFood.length - 1 ? ', ' : ''}</span>
                    ))}
                </div>
            </div>

            <div className={styles.section}>
                <div className={styles.listHeader}>Most ordered beverages</div>
                <div className={styles.itemList}>
                    {data.mostOrderedBeverages.map((item, i) => (
                        <span key={i} className={styles.item}>{item.name}{i < data.mostOrderedBeverages.length - 1 ? ', ' : ''}</span>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default CustomerWidget;
