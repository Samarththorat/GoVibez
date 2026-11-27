/* ============================================================
   GoVibez - Demo Data
   Destinations and packages used across the website.
   ============================================================ */

const DESTINATIONS = [
    {
        id: "goa",
        name: "Goa",
        state: "Goa",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
        rating: 4.6,
        reviews: 1240,
        description: "Famous for golden beaches, vibrant nightlife, water sports and seafood. Goa is India's favourite beach holiday destination.",
        startingPrice: 8999
    },
    {
        id: "manali",
        name: "Manali",
        state: "Himachal Pradesh",
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        reviews: 980,
        description: "A hill station in the Himalayas known for snow, adventure sports, trekking and beautiful valleys like Solang and Rohtang.",
        startingPrice: 11999
    },
    {
        id: "agra",
        name: "Agra",
        state: "Uttar Pradesh",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        reviews: 2100,
        description: "Home to the world-famous Taj Mahal, Agra showcases stunning Mughal architecture and rich historical heritage.",
        startingPrice: 7999
    },
    {
        id: "jaipur",
        name: "Jaipur",
        state: "Rajasthan",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80",
        rating: 4.5,
        reviews: 1560,
        description: "The Pink City of Rajasthan, famous for royal forts, palaces, bazaars and colourful local culture.",
        startingPrice: 9999
    },
    {
        id: "kerala",
        name: "Kerala",
        state: "Kerala",
        image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
        rating: 4.9,
        reviews: 1750,
        description: "God's Own Country - serene backwaters, lush greenery, ayurveda and beautiful beaches along the Arabian Sea.",
        startingPrice: 10999
    },
    {
        id: "kashmir",
        name: "Kashmir",
        state: "Jammu & Kashmir",
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        reviews: 890,
        description: "Paradise on Earth - Dal Lake houseboats, snow-capped mountains, gardens and pristine valleys of Srinagar.",
        startingPrice: 14999
    }
];

const PACKAGES = [
    {
        id: "pkg-goa",
        name: "Goa Beach Package",
        destination: "Goa",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
        duration: "5 Days / 4 Nights",
        price: 15999,
        rating: 4.6,
        hotel: "3-Star Beach Resort",
        food: "Breakfast + Dinner",
        transport: "AC Train / Bus + Local Cab",
        description: "Relax on beautiful beaches, enjoy water sports and explore Goa's vibrant nightlife and food scene."
    },
    {
        id: "pkg-manali",
        name: "Manali Adventure Package",
        destination: "Manali",
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
        duration: "6 Days / 5 Nights",
        price: 18499,
        rating: 4.7,
        hotel: "Deluxe Mountain View Hotel",
        food: "All Meals Included",
        transport: "AC Bus + Tempo Traveller",
        description: "Adventure-packed trip with Solang Valley, Rohtang Pass, snow activities and scenic Himalayan views."
    },
    {
        id: "pkg-agra",
        name: "Golden Triangle Package",
        destination: "Agra",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
        duration: "4 Days / 3 Nights",
        price: 11999,
        rating: 4.8,
        hotel: "4-Star Heritage Hotel",
        food: "Breakfast + Dinner",
        transport: "AC Car with Driver",
        description: "Visit the Taj Mahal at sunrise, explore Agra Fort and experience Mughal history in style."
    },
    {
        id: "pkg-jaipur",
        name: "Jaipur Heritage Package",
        destination: "Jaipur",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80",
        duration: "4 Days / 3 Nights",
        price: 9999,
        rating: 4.5,
        hotel: "3-Star City Hotel",
        food: "Breakfast + Lunch",
        transport: "AC Bus + Local Transport",
        description: "Discover Amber Fort, City Palace, Hawa Mahal and vibrant bazaars of the Pink City."
    },
    {
        id: "pkg-kerala",
        name: "Kerala Backwater Package",
        destination: "Kerala",
        image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
        duration: "5 Days / 4 Nights",
        price: 13999,
        rating: 4.9,
        hotel: "Houseboat + 3-Star Resort",
        food: "All Meals Included",
        transport: "AC Train + Private Cab",
        description: "Cruise through serene backwaters, explore tea gardens and relax on pristine beaches."
    },
    {
        id: "pkg-kashmir",
        name: "Kashmir Paradise Package",
        destination: "Kashmir",
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
        duration: "6 Days / 5 Nights",
        price: 22999,
        rating: 4.8,
        hotel: "4-Star Lakeside Hotel",
        food: "All Meals Included",
        transport: "AC Car + Shikara Ride",
        description: "Stay in a houseboat on Dal Lake, visit Mughal Gardens and enjoy Gulmarg's snow beauty."
    }
];

/* Helper: get a package by its id */
function getPackageById(id) {
    return PACKAGES.find(function (p) { return p.id === id; }) || null;
}

/* Helper: get a destination by its id */
function getDestinationById(id) {
    return DESTINATIONS.find(function (d) { return d.id === id; }) || null;
}
