import { useState, useEffect } from 'react';
import { api } from '../api';
import type { Make, Model } from '../api';

interface CarSearchProps {
    onAddCar: (car: { year: string; make: string; model: string }) => void;
}

export function CarSearch({ onAddCar }: CarSearchProps) {
    const [years] = useState(api.getYears());
    const [makes, setMakes] = useState<Make[]>([]);
    const [models, setModels] = useState<Model[]>([]);

    const [selectedYear, setSelectedYear] = useState('');
    const [selectedMake, setSelectedMake] = useState('');
    const [selectedModel, setSelectedModel] = useState('');

    const [loadingMakes, setLoadingMakes] = useState(false);
    const [loadingModels, setLoadingModels] = useState(false);

    useEffect(() => {
        setLoadingMakes(true);
        api.getMakes().then((data) => {
            // Sort makes alphabetically
            const sorted = data.sort((a, b) => a.Make_Name.localeCompare(b.Make_Name));
            setMakes(sorted);
            setLoadingMakes(false);
        });
    }, []);

    useEffect(() => {
        if (selectedMake && selectedYear) {
            setLoadingModels(true);
            setModels([]);
            api.getModels(selectedMake, selectedYear).then((data) => {
                const sorted = data.sort((a, b) => a.Model_Name.localeCompare(b.Model_Name));
                setModels(sorted);
                setLoadingModels(false);
            });
        } else {
            setModels([]);
        }
    }, [selectedMake, selectedYear]);

    const handleAdd = () => {
        if (selectedYear && selectedMake && selectedModel) {
            onAddCar({ year: selectedYear, make: selectedMake, model: selectedModel });
            // Optional: Reset model but keep year/make? for now reset nothing or reset model
            setSelectedModel('');
        }
    };

    const selectStyle = {
        width: '100%',
        padding: '0.8rem',
        marginBottom: '1rem',
        background: 'rgba(255, 255, 255, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '8px',
        color: '#fff',
        fontSize: '1rem',
        outline: 'none',
        cursor: 'pointer'
    };

    const buttonStyle: React.CSSProperties = {
        width: '100%',
        padding: '1rem',
        background: 'var(--accent-primary)',
        border: 'none',
        borderRadius: '8px',
        color: '#fff',
        fontWeight: 'bold',
        fontSize: '1rem',
        cursor: 'pointer',
        marginTop: '0.5rem',
        opacity: (selectedYear && selectedMake && selectedModel) ? 1 : 0.5,
        pointerEvents: (selectedYear && selectedMake && selectedModel) ? 'auto' : 'none'
    };

    return (
        <div className="glass-panel fade-in" style={{ padding: '2rem', maxWidth: '400px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Add Car</h2>

            <select
                style={selectStyle}
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
            >
                <option value="" style={{ color: '#000' }}>Select Year</option>
                {years.map(y => (
                    <option key={y} value={y} style={{ color: '#000' }}>{y}</option>
                ))}
            </select>

            <select
                style={selectStyle}
                value={selectedMake}
                onChange={(e) => { setSelectedMake(e.target.value); setSelectedModel(''); }}
                disabled={!selectedYear || loadingMakes}
            >
                <option value="" style={{ color: '#000' }}>{loadingMakes ? 'Loading Makes...' : 'Select Make'}</option>
                {makes.map(m => (
                    <option key={m.Make_ID} value={m.Make_Name} style={{ color: '#000' }}>{m.Make_Name}</option>
                ))}
            </select>

            <select
                style={selectStyle}
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                disabled={!selectedMake || loadingModels}
            >
                <option value="" style={{ color: '#000' }}>{loadingModels ? 'Loading Models...' : 'Select Model'}</option>
                {models.map(m => (
                    <option key={m.Model_ID} value={m.Model_Name} style={{ color: '#000' }}>{m.Model_Name}</option>
                ))}
            </select>

            <button style={buttonStyle} onClick={handleAdd}>
                Compare this Car
            </button>
        </div>
    );
}
