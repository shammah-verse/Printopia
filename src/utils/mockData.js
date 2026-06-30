const imagesMap = import.meta.glob('../assets/*.{jpg,png,jpeg}', { eager: true, query: '?url', import: 'default' });
import img1 from '../assets/art23.jpg';
import img2 from '../assets/art22.jpg';
import img3 from '../assets/art25.jpg';
import img4 from '../assets/15teen.jpg';
import img5 from '../assets/five.jpg';
import img6 from '../assets/art26.jpg';
import img7 from '../assets/seven.jpg';
import img8 from '../assets/eight.jpg';
import img9 from '../assets/nine.jpg';
import img10 from '../assets/art10.jpg';

const explicitImages = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10];
const otherImages = Object.values(imagesMap).filter(url => typeof url === 'string' && !url.includes('hero.png') && !explicitImages.includes(url));

export const allAssets = [...explicitImages, ...otherImages];

const artists = ["Amara Okafor", "Chidi Eze", "Nneka Diallo", "Kwame Mensah", "Zainab Ali"];
const categories = ["Normal Print Art", "Own Photo Print", "Pencil & Painted Arts", "Framed African Culture Art"];
const prices = [1200, 2500, 3500, 5000];
const descriptions = [
  "A breathtaking exploration of texture and light, bringing a vibrant cultural story to life on canvas.",
  "This piece captures a fleeting moment of serene beauty, immortalized through masterful technique.",
  "An evocative representation of heritage, seamlessly blending traditional motifs with contemporary styling.",
  "Bold, dynamic, and unapologetic. This artwork commands the room and invites deep contemplation.",
  "A subtle yet powerful composition that reflects the quiet strength of its subjects."
];
const dimensions = [
  '40cm x 50cm',
  '60cm x 80cm',
  '100cm x 120cm',
  'A4 Standard',
  'A3 Standard'
];
const creativeTitles = [
  "Echoes of Eternity", "Silent Whispers", "Golden Horizon", 
  "Urban Rhythm", "Ancestral Voices", "Crimson Dawn", 
  "Midnight Serenade", "Azure Dreams", "Desert Mirage", 
  "Ethereal Glow", "Hidden Treasures", "Sacred Geometry",
  "Winds of Change", "Mystic Harmony", "Radiant Soul",
  "Shadows and Light", "Timeless Beauty", "Vibrant Tapestry",
  "Celestial Dance", "Earthly Roots", "Ocean's Song",
  "Spiritual Journey", "Modern Genesis", "Abstract Vision",
  "Cultural Heritage", "Nature's Palette"
];

export const allProducts = allAssets.map((assetUrl, index) => {
  const i = index + 1;
  const catIndex = i % categories.length;
  const descIndex = i % descriptions.length;
  const dimIndex = i % dimensions.length;

  return {
    id: `art-00${i}`,
    title: creativeTitles[i % creativeTitles.length],
    artist: artists[i % artists.length],
    category: categories[catIndex],
    price: prices[catIndex],
    currency: "KES",
    inStock: i % 5 !== 0,
    images: [assetUrl],
    description: descriptions[descIndex],
    dimensions: dimensions[dimIndex],
    medium: categories[catIndex].includes('Print') ? 'High-quality Archival Print' : 'Mixed Media / Canvas'
  };
});

export const getProductById = (id) => {
  return allProducts.find(product => product.id === id) || null;
};
