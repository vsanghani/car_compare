export interface Make {
    Make_ID: number;
    Make_Name: string;
}

export interface Model {
    Model_ID: number;
    Model_Name: string;
}

const BASE_URL = 'https://vpic.nhtsa.dot.gov/api/vehicles';

export const api = {
    async getMakes() {
        try {
            // Fetching makes for passenger cars to limit the list size and relevance
            const response = await fetch(`${BASE_URL}/GetMakesForVehicleType/car?format=json`);
            const data = await response.json();
            return data.Results as Make[];
        } catch (error) {
            console.error('Error fetching makes:', error);
            return [];
        }
    },

    async getModels(make: string, year: string) {
        try {
            const response = await fetch(`${BASE_URL}/GetModelsForMakeYear/make/${make}/modelyear/${year}?format=json`);
            const data = await response.json();
            return data.Results as Model[];
        } catch (error) {
            console.error('Error fetching models:', error);
            return [];
        }
    },

    // Helper to generate years range
    getYears() {
        const currentYear = new Date().getFullYear() + 1; // +1 for upcoming models
        const startYear = 1990;
        const years = [];
        for (let y = currentYear; y >= startYear; y--) {
            years.push(y.toString());
        }
        return years;
    }
};
