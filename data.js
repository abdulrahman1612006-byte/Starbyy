// Starby Mock Data - Expanded

const MENU = {
    favorites: [
        { id: 'fav1', name: 'Iced Spanish Latte', size: 'Grande', milk: 'Oat Milk', price: 26, calories: 180, tags: ['sweet', 'cold', 'caffeine'] },
    ],
    drinks: [
        { id: 'd1', name: 'Iced Spanish Latte', basePrice: 24, calories: 210, tags: ['sweet', 'cold', 'caffeine', 'popular'] },
        { id: 'd2', name: 'Toffee Nut Latte', basePrice: 26, calories: 240, tags: ['sweet', 'warm', 'caffeine', 'seasonal'] },
        { id: 'd3', name: 'Hibiscus Tea', basePrice: 18, calories: 90, tags: ['refreshing', 'cold', 'caffeine-free', 'pregnancy-safe'] },
        { id: 'd4', name: 'Caramel Macchiato', basePrice: 22, calories: 190, tags: ['sweet', 'warm', 'caffeine'] },
        { id: 'd5', name: 'Decaf Pike Place', basePrice: 16, calories: 5, tags: ['warm', 'caffeine-free', 'insomnia-safe', 'anxiety-safe', 'pregnancy-safe'] },
        { id: 'd6', name: 'Matcha Latte', basePrice: 24, calories: 160, tags: ['warm', 'tea', 'caffeine'] },
        { id: 'd7', name: 'Cold Brew', basePrice: 20, calories: 5, tags: ['strong', 'cold', 'caffeine', 'low-cal'] }
    ],
    modifiers: [
        { name: 'Oat Milk', price: 4, calories: 20 },
        { name: 'Almond Milk', price: 4, calories: 15 },
        { name: 'Sugar Free Syrup', price: 2, calories: 0 }
    ]
};

const STORES = [
    { id: 's1', name: 'Starbucks Dubai Mall', distance: '5 mins' },
    { id: 's2', name: 'Starbucks DIFC Gate', distance: '8 mins' },
    { id: 's3', name: 'Starbucks City Walk', distance: '12 mins' }
];

const DELIVERY_PROVIDERS = [
    { id: 'talabat', name: 'Talabat', fee: 7, eta: '25-30 mins' },
    { id: 'deliveroo', name: 'Deliveroo', fee: 8, eta: '20-25 mins' },
    { id: 'noon', name: 'Noon Food', fee: 5, eta: '30-40 mins' }
];

const CONTEXT = {
    time: 'Morning',
    weather: 'Hot (41°C)',
    user: {
        name: 'Ahmed',
        isReturning: true
    }
};

const SPOTIFY_MOCK = [
    { mood: 'chill', song: 'Lo-Fi Beats', drinkId: 'd1' },
    { mood: 'party', song: 'Pop Hits', drinkId: 'd7' },
    { mood: 'focus', song: 'Classical', drinkId: 'd3' }
];
