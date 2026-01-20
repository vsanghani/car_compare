import { useState } from 'react'
import { CarSearch } from './components/CarSearch'
import { ComparisonCard } from './components/ComparisonCard'

interface CarSelection {
  id: string;
  year: string;
  make: string;
  model: string;
}

function App() {
  const [selectedCars, setSelectedCars] = useState<CarSelection[]>([]);

  const addCar = (car: { year: string; make: string; model: string }) => {
    const newCar = {
      ...car,
      id: crypto.randomUUID(),
      // Mocking extra specs for visual demo since open API is limited
      engine: '2.0L Inline-4 Turbo',
      horsepower: `${Math.floor(Math.random() * (400 - 150) + 150)} HP`,
      transmission: '8-Speed Automatic',
      drivetrain: 'AWD'
    };
    setSelectedCars([...selectedCars, newCar]);
  };

  const removeCar = (id: string) => {
    setSelectedCars(selectedCars.filter(c => c.id !== id));
  };

  return (
    <div className="container" style={{ paddingTop: '2rem', minHeight: '100vh', paddingBottom: '4rem' }}>
      <header className="glass-panel" style={{ padding: '2rem', textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Car Specs</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Compare vehicle specifications side-by-side</p>
      </header>

      <main>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'start' }}>
          <section style={{ maxWidth: '400px', margin: '0 auto', width: '100%' }}>
            <CarSearch onAddCar={addCar} />
          </section>

          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem', width: '100%' }}>
            {selectedCars.length === 0 ? (
              <div className="glass-panel" style={{ padding: '2rem', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', gridColumn: '1/-1' }}>
                <p style={{ color: 'var(--text-secondary)' }}>Select cars to compare</p>
              </div>
            ) : (
              selectedCars.map(car => (
                <ComparisonCard key={car.id} car={car} onRemove={removeCar} />
              ))
            )}
          </section>
        </div>
      </main>
    </div>
  )
}

export default App
