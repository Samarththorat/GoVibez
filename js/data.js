/* ============================================================
   GoVibez - Demo Data
   Destinations and packages used across the website.
   ============================================================ */

const DESTINATIONS = [
    {
        id: "goa", name: "Goa", state: "Goa", category: "beach",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80"
        ],
        rating: 4.6, reviews: 1240, popularity: 98, startingPrice: 8999,
        description: "Famous for golden beaches, vibrant nightlife, water sports and seafood. Goa is India's favourite beach holiday destination.",
        bestTime: "November to February",
        attractions: ["Baga Beach", "Fort Aguada", "Basilica of Bom Jesus", "Dudhsagar Falls", "Anjuna Flea Market"],
        thingsToDo: ["Beach hopping", "Water sports", "Nightlife", "Seafood dining", "Flea market shopping"],
        reviewsList: [
            { name: "Priya Sharma", rating: 5, text: "Loved the beaches and nightlife. Package was worth every rupee!" },
            { name: "Amit Patel", rating: 4, text: "Great food and fun vibe. Would visit again in monsoon." }
        ]
    },
    {
        id: "manali", name: "Manali", state: "Himachal Pradesh", category: "mountain",
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80"
        ],
        rating: 4.7, reviews: 980, popularity: 95, startingPrice: 11999,
        description: "A hill station in the Himalayas known for snow, adventure sports, trekking and beautiful valleys like Solang and Rohtang.",
        bestTime: "October to June",
        attractions: ["Solang Valley", "Rohtang Pass", "Hadimba Temple", "Mall Road", "Beas River"],
        thingsToDo: ["Trekking", "Paragliding", "Snow activities", "River rafting", "Cafe hopping"],
        reviewsList: [
            { name: "Rahul Verma", rating: 5, text: "Amazing snow experience! The views are absolutely breathtaking." },
            { name: "Sneha Iyer", rating: 4, text: "Great for adventure lovers. Book Solang Valley activities in advance." }
        ]
    },
    {
        id: "agra", name: "Agra", state: "Uttar Pradesh", category: "heritage",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80"
        ],
        rating: 4.8, reviews: 2100, popularity: 99, startingPrice: 7999,
        description: "Home to the world-famous Taj Mahal, Agra showcases stunning Mughal architecture and rich historical heritage.",
        bestTime: "October to March",
        attractions: ["Taj Mahal", "Agra Fort", "Fatehpur Sikri", "Itmad-ud-Daulah Tomb", "Mughal Gardens"],
        thingsToDo: ["Sunrise at Taj Mahal", "Heritage walks", "Mughlai food tasting", "Sound and light show", "Shopping for marble crafts"],
        reviewsList: [
            { name: "Vikram Singh", rating: 5, text: "The Taj at sunrise is something you must see once in a lifetime." },
            { name: "Meera Nair", rating: 5, text: "Well organised trip. The guide was knowledgeable and friendly." }
        ]
    },
    {
        id: "jaipur", name: "Jaipur", state: "Rajasthan", category: "heritage",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80&sat=-40"
        ],
        rating: 4.5, reviews: 1560, popularity: 93, startingPrice: 9999,
        description: "The Pink City of Rajasthan, famous for royal forts, palaces, bazaars and colourful local culture.",
        bestTime: "October to March",
        attractions: ["Amber Fort", "Hawa Mahal", "City Palace", "Jantar Mantar", "Johari Bazaar"],
        thingsToDo: ["Fort touring", "Bazaar shopping", "Rajasthani food", "Block printing", "Elephant safari"],
        reviewsList: [
            { name: "Kavya Reddy", rating: 4, text: "Colourful city with amazing forts. The food was delicious!" },
            { name: "Arjun Malhotra", rating: 5, text: "Amber Fort at sunset was magical. Great package overall." }
        ]
    },
    {
        id: "kerala", name: "Kerala", state: "Kerala", category: "nature",
        image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80&sat=-30",
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
        ],
        rating: 4.9, reviews: 1750, popularity: 97, startingPrice: 10999,
        description: "God's Own Country - serene backwaters, lush greenery, ayurveda and beautiful beaches along the Arabian Sea.",
        bestTime: "September to March",
        attractions: ["Alleppey Backwaters", "Munnar Tea Gardens", "Kovalam Beach", "Periyar Wildlife", "Fort Kochi"],
        thingsToDo: ["Houseboat cruise", "Ayurveda spa", "Tea plantation visits", "Backwater kayaking", "Beach relaxation"],
        reviewsList: [
            { name: "Anjali Gupta", rating: 5, text: "The houseboat stay was magical. Perfect honeymoon destination." },
            { name: "Deepak Menon", rating: 5, text: "Greenery everywhere you look. Kerala is truly paradise." }
        ]
    },
    {
        id: "kashmir", name: "Kashmir", state: "Jammu & Kashmir", category: "mountain",
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80"
        ],
        rating: 4.8, reviews: 890, popularity: 91, startingPrice: 14999,
        description: "Paradise on Earth - Dal Lake houseboats, snow-capped mountains, gardens and pristine valleys of Srinagar.",
        bestTime: "March to October",
        attractions: ["Dal Lake", "Gulmarg", "Mughal Gardens", "Pahalgam Valley", "Sonamarg"],
        thingsToDo: ["Shikara rides", "Gulmarg skiing", "Houseboat stay", "Tulip garden visit", "Treks"],
        reviewsList: [
            { name: "Farhan Ali", rating: 5, text: "Heaven on earth! The shikara ride at sunset was unforgettable." },
            { name: "Divya Kapoor", rating: 4, text: "Beautiful but crowded in peak season. Visit in shoulder season." }
        ]
    },
    {
        id: "rishikesh", name: "Rishikesh", state: "Uttarakhand", category: "spiritual",
        image: "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80"
        ],
        rating: 4.6, reviews: 720, popularity: 82, startingPrice: 6999,
        description: "The yoga capital of the world on the banks of the Ganga - ashrams, rafting, bungee jumping and spiritual vibes.",
        bestTime: "September to June",
        attractions: ["Laxman Jhula", "Triveni Ghat", "Neelkanth Mahadev Temple", "Beatles Ashram", "Ganga Aarti"],
        thingsToDo: ["White water rafting", "Yoga and meditation", "Ganga aarti", "Bungee jumping", "Temple visits"],
        reviewsList: [
            { name: "Yoga Priya", rating: 5, text: "Peaceful and spiritual. The aarti ceremony was deeply moving." },
            { name: "Rohan Desai", rating: 4, text: "Great for rafting and adventure. Very budget friendly." }
        ]
    },
    {
        id: "varanasi", name: "Varanasi", state: "Uttar Pradesh", category: "spiritual",
        image: "https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80&sat=-30",
            "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=1200&q=80"
        ],
        rating: 4.4, reviews: 640, popularity: 78, startingPrice: 6499,
        description: "One of the world's oldest living cities - sacred ghats of the Ganga, evening aarti and timeless spirituality.",
        bestTime: "October to March",
        attractions: ["Dashashwamedh Ghat", "Kashi Vishwanath Temple", "Sarnath", "Manikarnika Ghat", "Banaras Silk"],
        thingsToDo: ["Ganga boat ride", "Evening aarti", "Temple darshan", "Sarnath day trip", "Banarasi food"],
        reviewsList: [
            { name: "Suresh Yadav", rating: 5, text: "A spiritual experience unlike anything else. Must visit." },
            { name: "Neha Joshi", rating: 4, text: "Unique city! The ghats at sunrise are pure magic." }
        ]
    },
    {
        id: "udaipur", name: "Udaipur", state: "Rajasthan", category: "heritage",
        image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=80"
        ],
        rating: 4.7, reviews: 830, popularity: 88, startingPrice: 10499,
        description: "The City of Lakes - romantic palaces, boat rides on Lake Pichola and royal Rajputana heritage.",
        bestTime: "September to March",
        attractions: ["City Palace", "Lake Pichola", "Jag Mandir", "Saheliyon Ki Bari", "Monsoon Palace"],
        thingsToDo: ["Boat rides", "Palace tours", "Rooftop dining", "Craft shopping", "Sunset viewing"],
        reviewsList: [
            { name: "Ishita Bose", rating: 5, text: "So romantic! The lake palace views are postcard perfect." },
            { name: "Manish Rathore", rating: 4, text: "Beautiful city. Great for couples and photography." }
        ]
    },
    {
        id: "jaisalmer", name: "Jaisalmer", state: "Rajasthan", category: "heritage",
        image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80&sat=-40",
            "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=80&hue=30"
        ],
        rating: 4.5, reviews: 560, popularity: 75, startingPrice: 9499,
        description: "The Golden City - a living fort, endless sand dunes, camel safaris and rich desert culture of Rajasthan.",
        bestTime: "November to February",
        attractions: ["Jaisalmer Fort", "Sam Sand Dunes", "Patwon Ki Haveli", "Gadisar Lake", "Bada Bagh"],
        thingsToDo: ["Camel safari", "Desert camping", "Fort exploration", "Folk music nights", "Sunset dune walks"],
        reviewsList: [
            { name: "Tarun Bhatt", rating: 5, text: "The desert night under stars was the highlight of our trip." },
            { name: "Pooja Shah", rating: 4, text: "Unique heritage city. Book the camel safari for sunset." }
        ]
    },
    {
        id: "amritsar", name: "Amritsar", state: "Punjab", category: "spiritual",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=1200&q=80"
        ],
        rating: 4.6, reviews: 690, popularity: 80, startingPrice: 7999,
        description: "Home of the Golden Temple - sacred Sikh pilgrimage site, delicious langar and vibrant Punjabi culture.",
        bestTime: "October to March",
        attractions: ["Harmandir Sahib (Golden Temple)", "Wagah Border", "Jallianwala Bagh", "Ram Bagh Gardens", "Pul Kanjari"],
        thingsToDo: ["Golden Temple darshan", "Langar experience", "Wagah Border ceremony", "Amritsari food tour", "Shopping at Hall Bazaar"],
        reviewsList: [
            { name: "Gurpreet Kaur", rating: 5, text: "The Golden Temple is pure peace. Langar is unforgettable." },
            { name: "Imran Sheikh", rating: 4, text: "Great food and spiritual atmosphere. Very welcoming city." }
        ]
    },
    {
        id: "ladakh", name: "Ladakh", state: "Jammu & Kashmir", category: "adventure",
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80"
        ],
        rating: 4.9, reviews: 780, popularity: 89, startingPrice: 18999,
        description: "Land of high passes - stark moonscapes, ancient monasteries, Pangong Lake and the ultimate road-trip adventure.",
        bestTime: "May to September",
        attractions: ["Pangong Lake", "Nubra Valley", "Magnetic Hill", "Thiksey Monastery", "Khardung La Pass"],
        thingsToDo: ["Motorbike expedition", "Lake camping", "Monastery visits", "Star gazing", "River camping"],
        reviewsList: [
            { name: "Zoya Khan", rating: 5, text: "The most surreal landscapes in India. Pangong at sunset!" },
            { name: "Vikash Negi", rating: 5, text: "Challenging but absolutely worth it. Go prepared for altitude." }
        ]
    },
    {
        id: "andaman", name: "Andaman", state: "Andaman & Nicobar", category: "beach",
        image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80"
        ],
        rating: 4.7, reviews: 510, popularity: 84, startingPrice: 16499,
        description: "Pristine turquoise islands - white sand beaches, coral reefs, cellular jail and adventure water sports.",
        bestTime: "October to May",
        attractions: ["Radhanagar Beach", "Cellular Jail", "Havelock Island", "Coral reefs", "Mount Harriet"],
        thingsToDo: ["Snorkelling", "Scuba diving", "Island hopping", "Light and sound show", "Seafood feasts"],
        reviewsList: [
            { name: "Ritika Sen", rating: 5, text: "Beaches like no other in India! Crystal clear water." },
            { name: "Karan Gill", rating: 4, text: "Great for divers and beach lovers. Plan ferry bookings early." }
        ]
    },
    {
        id: "ooty", name: "Ooty", state: "Tamil Nadu", category: "nature",
        image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80"
        ],
        rating: 4.5, reviews: 940, popularity: 86, startingPrice: 8499,
        description: "Queen of the Nilgiris - misty tea gardens, botanical gardens, toy train rides and pleasant hill station weather.",
        bestTime: "March to June, September to November",
        attractions: ["Botanical Gardens", "Ooty Lake", "Doddabetta Peak", "Nilgiri Mountain Railway", "Pykara Falls"],
        thingsToDo: ["Toy train ride", "Tea garden walks", "Boating", "Trekking", "Chocolate shopping"],
        reviewsList: [
            { name: "Lakshmi Rao", rating: 4, text: "Charming hill station. The toy train is a must-do experience." },
            { name: "Aditya Kulkarni", rating: 5, text: "Perfect weekend getaway. Beautiful and cool throughout." }
        ]
    },
    {
        id: "kutch", name: "Kutch", state: "Gujarat", category: "nature",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=80&sat=-20",
            "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80"
        ],
        rating: 4.4, reviews: 430, popularity: 68, startingPrice: 8999,
        description: "The white Rann under a full moon - vast salt deserts, traditional crafts and vibrant Kutchi culture.",
        bestTime: "November to February",
        attractions: ["Rann of Kutch", "Kutch Museum", "Dholavira", "Wild Ass Sanctuary", "Bhujia Hill"],
        thingsToDo: ["Rann camping", "Craft village visits", "Full moon walks", "Traditional dance", "Photography"],
        reviewsList: [
            { name: "Mehul Bhatt", rating: 5, text: "The white desert at night is surreal. An experience of a lifetime." },
            { name: "Sana Qureshi", rating: 4, text: "Unique destination. Go during Rann Utsav for the best experience." }
        ]
    }
];

/* ---------- Destination seasons & travel tips ---------- */
const DEST_SEASONS = {
    goa: ["winter"], manali: ["summer", "winter", "monsoon"], agra: ["winter"],
    jaipur: ["winter"], kerala: ["winter", "monsoon"], kashmir: ["summer", "monsoon"],
    rishikesh: ["summer", "winter", "monsoon"], varanasi: ["winter"], udaipur: ["winter"],
    jaisalmer: ["winter"], amritsar: ["winter"], ladakh: ["summer", "monsoon"],
    andaman: ["winter"], ooty: ["summer", "monsoon"]
};
const DEST_TIPS = {
    beach: ["Book water sports in advance for better prices and slots.", "Carry sunscreen, hats and flip-flops.", "Try local seafood shacks for authentic flavours.", "Keep evenings free for beach walks and sunsets."],
    mountain: ["Acclimatise for a day if travelling above 2500m.", "Carry woollens even in summer months.", "Book permits (Rohtang, etc.) well in advance.", "Keep buffer days for road closures in winter."],
    heritage: ["Visit monuments at sunrise to avoid crowds and heat.", "Hire a local guide for richer historical context.", "Wear comfortable walking shoes for fort exploration.", "Respect photography rules inside religious sites."],
    adventure: ["Check fitness requirements before booking activities.", "Carry motion-sickness tablets for mountain roads.", "Keep buffer days since weather can change plans.", "Always use licensed operators for water/air sports."],
    nature: ["Carry insect repellent and a basic first-aid kit.", "Wear waterproof shoes for treks and trails.", "Respect local wildlife rules and do not feed animals.", "Carry refillable water bottles to reduce plastic."],
    spiritual: ["Dress modestly at religious sites.", "Remove footwear where required and keep silence in prayer halls.", "Learn a few local greetings - it goes a long way.", "Participate respectfully in rituals and aarti."],
    default: ["Check weather forecasts a week before departure.", "Keep digital and photocopies of ID proofs.", "Book popular trains and internal flights early.", "Keep emergency contacts saved offline."]
};
DESTINATIONS.forEach(function (d) {
    d.seasons = DEST_SEASONS[d.id] || ["winter"];
    d.tips = DEST_TIPS[d.category] || DEST_TIPS.default;
});

/* ---------- Packages ---------- */
const PACKAGES = [
    {
        id: "pkg-goa", name: "Goa Beach Package", destination: "Goa",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
        duration: "5 Days / 4 Nights", durationDays: 5,
        price: 15999, originalPrice: 19999, discount: 20,
        rating: 4.6, ratingCount: 340, category: "beach",
        hotel: "3-Star Beach Resort", food: "Breakfast + Dinner",
        transport: "AC Train / Bus + Local Cab",
        description: "Relax on beautiful beaches, enjoy water sports and explore Goa's vibrant nightlife and food scene.",
        itinerary: [
            { day: 1, title: "Arrival in Goa", detail: "Airport pickup, check-in at beach resort, evening beach walk." },
            { day: 2, title: "North Goa Exploration", detail: "Baga Beach, water sports, Fort Aguada, flea market." },
            { day: 3, title: "South Goa", detail: "Colva Beach, Old Goa churches, Dudhsagar Falls excursion." },
            { day: 4, title: "Leisure & Nightlife", detail: "Beach day, casino visit, pub hopping in Tito's Lane." },
            { day: 5, title: "Departure", detail: "Souvenir shopping, breakfast, transfer to airport." }
        ],
        inclusions: ["AC transport", "3-star hotel (4 nights)", "Daily breakfast & dinner", "Water sports (2 activities)", "Airport transfers"],
        exclusions: ["Flights", "Lunch & snacks", "Personal expenses", "Travel insurance", "Entry fees at monuments"],
        reviewsList: [
            { name: "Priya Sharma", rating: 5, text: "Perfect package! Everything was well organised." },
            { name: "Amit Patel", rating: 4, text: "Great value. Only food could have been slightly better." }
        ]
    },
    {
        id: "pkg-manali", name: "Manali Adventure Package", destination: "Manali",
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
        duration: "6 Days / 5 Nights", durationDays: 6,
        price: 18499, originalPrice: 22499, discount: 18,
        rating: 4.7, ratingCount: 285, category: "mountain",
        hotel: "Deluxe Mountain View Hotel", food: "All Meals Included",
        transport: "AC Bus + Tempo Traveller",
        description: "Adventure-packed trip with Solang Valley, Rohtang Pass, snow activities and scenic Himalayan views.",
        itinerary: [
            { day: 1, title: "Journey to Manali", detail: "Scenic drive through hills, check-in, Mall Road evening." },
            { day: 2, title: "Solang Valley", detail: "Paragliding, zorbing, river rafting, snow point." },
            { day: 3, title: "Rohtang Pass", detail: "Snow activities, cafes at high altitude, photography." },
            { day: 4, title: "Old Manali & Cafes", detail: "Hidimba Temple, cafe hopping, riverside walks." },
            { day: 5, title: "Free Day", detail: "Optional trek or local sightseeing." },
            { day: 6, title: "Return Journey", detail: "Breakfast, depart for home." }
        ],
        inclusions: ["AC transport both ways", "Deluxe hotel (5 nights)", "All meals", "Solang & Rohtang permits", "Local sightseeing"],
        exclusions: ["Personal expenses", "Adventure activity extras", "Travel insurance", "Any optional tours"],
        reviewsList: [
            { name: "Rahul Verma", rating: 5, text: "Best adventure package! Saw snow and tried paragliding." },
            { name: "Sneha Iyer", rating: 4, text: "Well paced itinerary. Hotel had great mountain views." }
        ]
    },
    {
        id: "pkg-agra", name: "Golden Triangle Package", destination: "Agra",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
        duration: "4 Days / 3 Nights", durationDays: 4,
        price: 11999, originalPrice: 13999, discount: 14,
        rating: 4.8, ratingCount: 410, category: "heritage",
        hotel: "4-Star Heritage Hotel", food: "Breakfast + Dinner",
        transport: "AC Car with Driver",
        description: "Visit the Taj Mahal at sunrise, explore Agra Fort and experience Mughal history in style.",
        itinerary: [
            { day: 1, title: "Arrival in Agra", detail: "Check-in, evening at Mehtab Bagh for Taj views." },
            { day: 2, title: "Taj Mahal Day", detail: "Sunrise visit, Agra Fort, Itmad-ud-Daulah tomb." },
            { day: 3, title: "Fatehpur Sikri", detail: "Mughal capital excursion, local shopping." },
            { day: 4, title: "Departure", detail: "Breakfast, transfer out." }
        ],
        inclusions: ["AC car with driver", "4-star hotel (3 nights)", "Breakfast & dinner", "Entry tickets", "Taj sunrise tour"],
        exclusions: ["Flights/rail", "Lunch", "Personal expenses", "Camera fees at monuments"],
        reviewsList: [
            { name: "Vikram Singh", rating: 5, text: "The sunrise Taj visit was worth everything. Superb!" },
            { name: "Meera Nair", rating: 5, text: "Excellent guide and smooth travel. Highly recommended." }
        ]
    },
    {
        id: "pkg-jaipur", name: "Jaipur Heritage Package", destination: "Jaipur",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80",
        duration: "4 Days / 3 Nights", durationDays: 4,
        price: 9999, originalPrice: 12499, discount: 20,
        rating: 4.5, ratingCount: 225, category: "heritage",
        hotel: "3-Star City Hotel", food: "Breakfast + Lunch",
        transport: "AC Bus + Local Transport",
        description: "Discover Amber Fort, City Palace, Hawa Mahal and vibrant bazaars of the Pink City.",
        itinerary: [
            { day: 1, title: "Arrival in Jaipur", detail: "Check-in, evening at Nahargarh Fort for city views." },
            { day: 2, title: "Fort Day", detail: "Amber Fort with elephant/jeep ride, Jal Mahal." },
            { day: 3, title: "City Palace & Bazaars", detail: "City Palace, Hawa Mahal, Johari & Bapu bazaars." },
            { day: 4, title: "Departure", detail: "Breakfast, Jantar Mantar visit, transfer out." }
        ],
        inclusions: ["AC transport", "3-star hotel (3 nights)", "Breakfast & lunch", "Fort entry tickets", "Local transport"],
        exclusions: ["Flights/rail", "Dinner", "Personal shopping", "Travel insurance"],
        reviewsList: [
            { name: "Kavya Reddy", rating: 4, text: "Great value package. The forts are spectacular." },
            { name: "Arjun Malhotra", rating: 4, text: "Well organised. Jaipur in 4 days is perfect." }
        ]
    },
    {
        id: "pkg-kerala", name: "Kerala Backwater Package", destination: "Kerala",
        image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
        duration: "5 Days / 4 Nights", durationDays: 5,
        price: 13999, originalPrice: 16999, discount: 18,
        rating: 4.9, ratingCount: 380, category: "nature",
        hotel: "Houseboat + 3-Star Resort", food: "All Meals Included",
        transport: "AC Train + Private Cab",
        description: "Cruise through serene backwaters, explore tea gardens and relax on pristine beaches.",
        itinerary: [
            { day: 1, title: "Arrival in Kochi", detail: "Airport pickup, Fort Kochi walk, Chinese fishing nets." },
            { day: 2, title: "Munnar Journey", detail: "Tea garden drive, Mattupetty Dam, viewpoint stops." },
            { day: 3, title: "Backwaters", detail: "Transfer to Alleppey, houseboat boarding, sunset cruise." },
            { day: 4, title: "Houseboat Day", detail: "Full day on backwaters - villages, canoe rides, fresh meals." },
            { day: 5, title: "Kovalam Beach", detail: "Beach relaxation, lighthouse visit, departure." }
        ],
        inclusions: ["AC transport", "Houseboat stay (1 night)", "3-star resort (3 nights)", "All meals", "Backwater cruise"],
        exclusions: ["Flights", "Water sports extras", "Ayurveda treatments", "Personal expenses"],
        reviewsList: [
            { name: "Anjali Gupta", rating: 5, text: "The houseboat experience was the best part of our life!" },
            { name: "Deepak Menon", rating: 5, text: "Perfectly planned Kerala trip. Highly recommended." }
        ]
    },
    {
        id: "pkg-kashmir", name: "Kashmir Paradise Package", destination: "Kashmir",
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
        duration: "6 Days / 5 Nights", durationDays: 6,
        price: 22999, originalPrice: 27999, discount: 18,
        rating: 4.8, ratingCount: 195, category: "mountain",
        hotel: "4-Star Lakeside Hotel", food: "All Meals Included",
        transport: "AC Car + Shikara Ride",
        description: "Stay in a houseboat on Dal Lake, visit Mughal Gardens and enjoy Gulmarg's snow beauty.",
        itinerary: [
            { day: 1, title: "Arrival Srinagar", detail: "Houseboat check-in, evening shikara ride on Dal Lake." },
            { day: 2, title: "Mughal Gardens", detail: "Nishat, Shalimar, Chashma Shahi gardens." },
            { day: 3, title: "Gulmarg", detail: "Gondola ride, snow point, adventure activities." },
            { day: 4, title: "Pahalgam", detail: "Betaab Valley, Lidder River, pony rides." },
            { day: 5, title: "Sonamarg", detail: "Thajiwas Glacier, river rafting." },
            { day: 6, title: "Departure", detail: "Houseboat checkout, transfer to airport." }
        ],
        inclusions: ["AC car with driver", "Houseboat + hotel (5 nights)", "All meals", "Shikara & Gondola rides", "All entry tickets"],
        exclusions: ["Flights", "Adventure activity extras", "Personal shopping", "Travel insurance"],
        reviewsList: [
            { name: "Farhan Ali", rating: 5, text: "Paradise! The houseboat stay was unforgettable." },
            { name: "Divya Kapoor", rating: 4, text: "Excellent coverage of Kashmir's best spots." }
        ]
    },
    {
        id: "pkg-rishikesh", name: "Rishikesh Spiritual Retreat", destination: "Rishikesh",
        image: "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=800&q=80",
        duration: "3 Days / 2 Nights", durationDays: 3,
        price: 7999, originalPrice: 9999, discount: 20,
        rating: 4.6, ratingCount: 160, category: "spiritual",
        hotel: "Riverside Ashram Guesthouse", food: "All Meals Included",
        transport: "AC Bus + Local Auto",
        description: "Find inner peace with yoga, meditation, Ganga aarti and riverside camping in the yoga capital.",
        itinerary: [
            { day: 1, title: "Arrival & Ganga Aarti", detail: "Check-in, Triveni Ghat, evening aarti ceremony." },
            { day: 2, title: "Yoga & Rafting", detail: "Morning yoga class, white water rafting, Beatles Ashram." },
            { day: 3, title: "Departure", detail: "Sunrise meditation, breakfast, depart." }
        ],
        inclusions: ["AC transport", "Guesthouse stay (2 nights)", "All meals (satvik)", "Yoga classes", "Rafting"],
        exclusions: ["Flights/rail", "Personal expenses", "Additional adventure activities"],
        reviewsList: [
            { name: "Yoga Priya", rating: 5, text: "So peaceful and rejuvenating. Came back a better person." },
            { name: "Rohan Desai", rating: 4, text: "Great budget spiritual getaway. Rafting was thrilling." }
        ]
    },
    {
        id: "pkg-ladakh", name: "Ladakh Expedition Package", destination: "Ladakh",
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
        duration: "8 Days / 7 Nights", durationDays: 8,
        price: 29999, originalPrice: 35999, discount: 17,
        rating: 4.9, ratingCount: 145, category: "adventure",
        hotel: "Camps + 3-Star Hotels", food: "All Meals Included",
        transport: "Inner Line Permit + SUV",
        description: "The ultimate Himalayan road trip - Pangong Lake, Nubra Valley, monasteries and starry camps.",
        itinerary: [
            { day: 1, title: "Arrival Leh", detail: "Acclimatisation day, Shanti Stupa visit." },
            { day: 2, title: "Magnetic Hill & Sangam", detail: "Confluence of Indus & Zanskar rivers." },
            { day: 3, title: "Pangong Lake", detail: "Over Khardung La, lakeside camping." },
            { day: 4, title: "Pangong to Leh", detail: "Chang La pass, Hemis monastery, return." },
            { day: 5, title: "Nubra Valley", detail: "Diskit monastery, sand dunes, double-humped camels." },
            { day: 6, title: "Leh Local", detail: "Thiksey & Shey monasteries, local markets." },
            { day: 7, title: "Alchi & Likir", detail: "Ancient monasteries, scenic drives." },
            { day: 8, title: "Departure", detail: "Transfer to airport." }
        ],
        inclusions: ["SUV transfers", "All permits (ILP)", "Hotels + camps (7 nights)", "All meals", "Monastery visits"],
        exclusions: ["Flights", "Personal expenses", "Optional adventure sports", "Travel insurance"],
        reviewsList: [
            { name: "Zoya Khan", rating: 5, text: "Once in a lifetime trip! Pangong was breathtaking." },
            { name: "Vikash Negi", rating: 5, text: "Perfectly organised expedition. Go in July-August." }
        ]
    }
];

/* ---------- Coupons ---------- */
const COUPONS = {
    "WELCOME10": { type: "percent", value: 10, label: "10% off" },
    "TRAVEL500": { type: "flat", value: 500, label: "₹500 off" },
    "GOVIBEZ20": { type: "percent", value: 20, label: "20% off" }
};

/* ---------- Helpers ---------- */
function getPackageById(id) {
    return PACKAGES.find(function (p) { return p.id === id; }) || null;
}
function getDestinationById(id) {
    return DESTINATIONS.find(function (d) { return d.id === id; }) || null;
}
function getPackagesForDestination(destName) {
    return PACKAGES.filter(function (p) { return p.destination === destName; });
}
function formatINR(n) {
    return "₹" + Number(n).toLocaleString("en-IN");
}
