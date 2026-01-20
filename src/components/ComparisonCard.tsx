import React from 'react';

interface CarData {
    id: string;
    year: string;
    make: string;
    model: string;
    // Mock specs for demo as API is limited without VIN
    engine?: string;
    horsepower?: string;
    transmission?: string;
    drivetrain?: string;
}

interface ComparisonCardProps {
    car: CarData;
    onRemove: (id: string) => void;
}

export const ComparisonCard: React.FC<ComparisonCardProps> = ({ car, onRemove }) => {
    return (
        <div className="glass-panel fade-in" style={{ padding: '1.5rem', position: 'relative', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <button
                onClick={() => onRemove(car.id)}
                style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: 'rgba(255,50,50,0.2)',
                    border: 'none',
                    color: '#ff6b6b',
                    borderRadius: '50%',
                    width: '24px',
                    height: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    fontSize: '12px'
                }}
            >
                ✕
            </button>

            <div style={{ textAlign: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--accent-primary)' }}>{car.year} {car.make}</h3>
                <p style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{car.model}</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <SpecRow label="Engine" value={car.engine || 'N/A'} />
                <SpecRow label="Horsepower" value={car.horsepower || 'N/A'} />
                <SpecRow label="Transmission" value={car.transmission || 'N/A'} />
                <SpecRow label="Drivetrain" value={car.drivetrain || 'N/A'} />
            </div>
        </div>
    );
};

const SpecRow = ({ label, value }: { label: string, value: string }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
        <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
        <span style={{ fontWeight: '500' }}>{value}</span>
    </div>
);
