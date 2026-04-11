const sampleListings = [

{
  title: "Cozy Beachfront Cottage",
  description: "Relax in a peaceful beachfront cottage with stunning ocean views.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
  price: 1500,
  location: "Malibu",
  country: "United States",
  category: "Trending"
},

{
  title: "Modern Loft in Downtown",
  description: "Enjoy a stylish loft in the heart of the city.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470" },
  price: 1200,
  location: "New York City",
  country: "United States",
  category: "Iconic Cities"
},

{
  title: "Mountain Retreat",
  description: "Peaceful retreat surrounded by mountains and nature.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d" },
  price: 1000,
  location: "Aspen",
  country: "United States",
  category: "Mountains"
},

{
  title: "Historic Villa in Tuscany",
  description: "Experience historic charm in beautiful Tuscany.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1566073771259-6a8506099945" },
  price: 2500,
  location: "Florence",
  country: "Italy",
  category: "Castles"
},

{
  title: "Secluded Treehouse Getaway",
  description: "Stay among trees in this unique treehouse.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4" },
  price: 800,
  location: "Portland",
  country: "United States",
  category: "Camping"
},

{
  title: "Beachfront Paradise",
  description: "Luxury stay right next to crystal-clear waters.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9" },
  price: 2000,
  location: "Cancun",
  country: "Mexico",
  category: "Amazing pools"
},

{
  title: "Rustic Cabin by the Lake",
  description: "Perfect for peaceful lakeside living.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b" },
  price: 900,
  location: "Lake Tahoe",
  country: "United States",
  category: "Farms"
},

{
  title: "Luxury Penthouse with City Views",
  description: "Enjoy luxury and skyline views from above.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd" },
  price: 3500,
  location: "Los Angeles",
  country: "United States",
  category: "Rooms"
},

{
  title: "Ski-In/Ski-Out Chalet",
  description: "Perfect winter stay near snowy slopes.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb" },
  price: 3000,
  location: "Switzerland",
  country: "Switzerland",
  category: "Arctic"
},

{
  title: "Safari Lodge",
  description: "Experience wildlife in luxury safari lodge.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e" },
  price: 4000,
  location: "Tanzania",
  country: "Tanzania",
  category: "Camping"
},

{
  title: "Canal House",
  description: "Charming stay near Amsterdam canals.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4" },
  price: 1800,
  location: "Amsterdam",
  country: "Netherlands",
  category: "Iconic Cities"
},

{
  title: "Private Island Retreat",
  description: "Ultimate luxury on your own island.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1618140052121-39fc6db33972" },
  price: 10000,
  location: "Fiji",
  country: "Fiji",
  category: "Trending"
},

{
  title: "Cotswolds Cottage",
  description: "Peaceful countryside escape.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1602088113235-229c19758e9f" },
  price: 1200,
  location: "UK",
  country: "United Kingdom",
  category: "Rooms"
},

{
  title: "Boston Brownstone",
  description: "Historic home in Boston.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1533619239233-6280475a633a" },
  price: 2200,
  location: "Boston",
  country: "United States",
  category: "Iconic Cities"
},

{
  title: "Bali Beach Bungalow",
  description: "Tropical vibes in Bali.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1602391833977-358a52198938" },
  price: 1800,
  location: "Bali",
  country: "Indonesia",
  category: "Trending"
},

{
  title: "Banff Cabin",
  description: "Mountain views in Canada.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb" },
  price: 1500,
  location: "Canada",
  country: "Canada",
  category: "Mountains"
},

{
  title: "Miami Apartment",
  description: "Modern apartment near beach.",
  image: { filename: "listingimage", url: "https://plus.unsplash.com/premium_photo-1670963964797-942df1804579" },
  price: 1600,
  location: "Miami",
  country: "United States",
  category: "Rooms"
},

{
  title: "Phuket Villa",
  description: "Luxury tropical villa.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1470165301023-58dab8118cc9" },
  price: 3000,
  location: "Thailand",
  country: "Thailand",
  category: "Trending"
},

{
  title: "Scottish Castle",
  description: "Live like royalty.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1585543805890-6051f7829f98" },
  price: 4000,
  location: "Scotland",
  country: "UK",
  category: "Castles"
},

{
  title: "Dubai Oasis",
  description: "Luxury desert villa with pool.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1518684079-3c830dcef090" },
  price: 5000,
  location: "Dubai",
  country: "UAE",
  category: "Amazing pools"
},

{
  title: "Montana Cabin",
  description: "Rustic cabin in nature.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f" },
  price: 1100,
  location: "Montana",
  country: "United States",
  category: "Mountains"
},

{
  title: "Greece Villa",
  description: "Sea view luxury villa.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f" },
  price: 2500,
  location: "Greece",
  country: "Greece",
  category: "Trending"
},

{
  title: "Treehouse Costa Rica",
  description: "Eco-friendly jungle stay.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1488462237308-ecaa28b729d7" },
  price: 750,
  location: "Costa Rica",
  country: "Costa Rica",
  category: "Camping"
},

{
  title: "Tokyo Apartment",
  description: "Modern city life in Tokyo.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1480796927426-f609979314bd" },
  price: 2000,
  location: "Tokyo",
  country: "Japan",
  category: "Iconic Cities"
},

{
  title: "Maldives Villa",
  description: "Overwater luxury villa.",
  image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1439066615861-d1af74d74000" },
  price: 6000,
  location: "Maldives",
  country: "Maldives",
  category: "Amazing pools"
}

];

module.exports = { data: sampleListings };