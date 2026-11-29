import express from 'express';
import { GoogleGenAI } from '@google/genai';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Initialize Gemini AI SDK if API key available
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key' });

// In-Memory Database State for KenyaOne
let migrationInventory = [
  {
    id: 'app-01',
    name: 'Kenya Agriculture Gateway',
    originalFunctionality: 'Crop advisory, fertilizer subsidy tracking, livestock auction, commodity market pricing (NCPB/EAGC), soil testing requests.',
    sourceAvailability: 'Fully Integrated',
    dbRequirements: 'Crops, market prices, livestock, farmer profiles',
    destination: 'KenyaOne Agriculture Section',
    status: 'Migrated & Active'
  },
  {
    id: 'app-02',
    name: 'FostChef (Food & Hospitality)',
    originalFunctionality: 'AI recipe generator tailored to Kenyan ingredients, restaurant table booking, meal delivery orders, chef community.',
    sourceAvailability: 'Fully Integrated',
    dbRequirements: 'Recipes, restaurants, menus, orders',
    destination: 'KenyaOne Food & Hospitality (Marketplace & Community)',
    status: 'Migrated & Active'
  },
  {
    id: 'app-03',
    name: 'Kenya Fitness & Wellness Hub',
    originalFunctionality: 'Swahili workout guides, Iten marathon training camps, local nutrition tracker (Ugali, Omena, Sukuma Wiki calories), fitness challenges.',
    sourceAvailability: 'Fully Integrated',
    dbRequirements: 'Workouts, nutrition logs, user fitness metrics',
    destination: 'KenyaOne User Workspace & Community',
    status: 'Migrated & Active'
  },
  {
    id: 'app-04',
    name: 'eCitizen & Gov Services Assistant',
    originalFunctionality: 'Step-by-step guides for KRA iTax, Passport renewal, Good Conduct (CID), Business Registration (BRS), NTSA TIMS.',
    sourceAvailability: 'Fully Integrated',
    dbRequirements: 'Government service directories, application guides',
    destination: 'KenyaOne Government Section',
    status: 'Migrated & Active'
  },
  {
    id: 'app-05',
    name: 'Magical Kenya Travel Planner',
    originalFunctionality: 'Destination guides (Maasai Mara, Diani, Amboseli), eTA visa application guide, hotel & lodge bookings, safari itineraries.',
    sourceAvailability: 'Fully Integrated',
    dbRequirements: 'Destinations, hotels, tours, bookings',
    destination: 'KenyaOne Travel Section',
    status: 'Migrated & Active'
  },
  {
    id: 'app-06',
    name: 'Safaricom M-Pesa & Paystack Engine',
    originalFunctionality: 'Daraja STK push simulation, Paystack multi-currency card processing, escrow protection, merchant fee distribution.',
    sourceAvailability: 'Fully Integrated',
    dbRequirements: 'Transactions, escrow ledgers, merchant accounts',
    destination: 'KenyaOne Financial Infrastructure',
    status: 'Migrated & Active'
  }
];

let agricultureData = {
  commodities: [
    { name: 'Maize (90kg bag)', price: 'KES 4,200', change: '+2.4%', market: 'Nairobi (Wakulima)' },
    { name: 'Beans (Rosecoco)', price: 'KES 8,500', change: '-1.1%', market: 'Eldoret' },
    { name: 'Irish Potatoes (110kg)', price: 'KES 3,800', change: '+5.0%', market: 'Nyandarua' },
    { name: 'Coffee (Grade AA)', price: 'KES 110/kg', change: '+3.8%', market: 'Nyeri Exchange' },
    { name: 'Tea (Green Leaf)', price: 'KES 28/kg', change: 'Stable', market: 'Kericho KTDA' },
    { name: 'Tomatoes (Box)', price: 'KES 5,500', change: '+8.2%', market: 'Kongowea (Mombasa)' }
  ],
  services: [
    { title: 'Government Fertilizer Subsidy', desc: 'Redeem subsidized DAP and CAN at your nearest NCPB depot using your ID.', status: 'Active (2 bags remaining)' },
    { title: 'Kilimo Digital Soil Testing', desc: 'Request mobile soil testing kit delivery to your farm in 48 hours.', status: 'Available' },
    { title: 'Agri-Insurance (Kilimo Salama)', desc: 'Protect your maize and wheat against drought and excessive rainfall.', status: 'Partnered with UAP Old Mutual' }
  ]
};

let recipesData = [
  {
    id: 'rec-1',
    title: 'Traditional Ugali na Omena wa Fry',
    category: 'Swahili & Traditional',
    prepTime: '25 mins',
    calories: '480 kcal',
    ingredients: ['Maize flour (Unga wa Ugali)', 'Sun-dried Omena (Silver cyprinid)', 'Ripe tomatoes & onions', 'Dhania & Royco mchuzi mix'],
    instructions: 'Boil water, gradually add maize flour while stirring with a wooden stick (mwiko) until firm. For Omena, wash in warm water to remove bitterness, fry onions and tomatoes until thick, add Omena and simmer with coriander.',
    image: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'rec-2',
    title: 'Swahili Coconut Pilau na Kachumbari',
    category: 'Coast Special',
    prepTime: '45 mins',
    calories: '620 kcal',
    ingredients: ['Basmati rice', 'Fresh coconut milk', 'Pilau masala spices', 'Beef chunks', 'Garlic & ginger paste'],
    instructions: 'Fry onions until golden brown. Add garlic, ginger and pilau masala. Add beef and sear, then add coconut milk and washed rice. Cook on low heat until fluffy. Serve with fresh tomato kachumbari.',
    image: 'https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'rec-3',
    title: 'Sukuma Wiki na Nyama Choma Bites',
    category: 'Everyday Kenyan',
    prepTime: '30 mins',
    calories: '510 kcal',
    ingredients: ['Collard greens (Sukuma Wiki)', 'Grilled beef cubes (Nyama Choma)', 'Onions, tomatoes, cooking oil'],
    instructions: 'Chop collard greens finely. Sauté onions and tomatoes in a sufuria, add Sukuma Wiki and stir-fry for 5 minutes until tender. Pair with freshly grilled Nyama Choma bites and ugali.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80'
  }
];

let fitnessData = {
  workouts: [
    { title: 'Iten High-Altitude Endurance Run', level: 'Advanced', duration: '45 mins', focus: 'Cardio & Stamina', calories: '550 kcal' },
    { title: 'Swahili Core & Sufuria Strength', level: 'Intermediate', duration: '30 mins', focus: 'Abs & Glutes', calories: '320 kcal' },
    { title: 'Safari Yoga & Mobility Flow', level: 'Beginner', duration: '20 mins', focus: 'Flexibility & Recovery', calories: '180 kcal' }
  ],
  nutritionLog: [
    { food: 'Ugali na Sukuma', calories: '350 kcal', protein: '12g', carbs: '65g' },
    { food: 'Maziwa Mala (500ml)', calories: '290 kcal', protein: '16g', carbs: '22g' }
  ]
};

let governmentServices = [
  { code: 'eCit-01', name: 'eCitizen Portal Services', category: 'Citizen Identity', desc: 'Access passport applications, birth certificates, and driving licenses.', link: 'https://ecitizen.go.ke' },
  { code: 'kra-02', name: 'KRA iTax & PIN Registration', category: 'Revenue & Tax', desc: 'File monthly/annual returns, apply for Tax Compliance Certificate.', link: 'https://itax.kra.go.ke' },
  { code: 'ntsa-03', name: 'NTSA TIMS Vehicle Transfer', category: 'Transport', desc: 'Logbook transfer, vehicle inspection booking, and DL renewal.', link: 'https://tims.ntsa.go.ke' },
  { code: 'brs-04', name: 'Business Registration Service (BRS)', category: 'Business', desc: 'Register a company, partnership or business name in 24 hours.', link: 'https://brs.go.ke' },
  { code: 'police-05', name: 'Police Clearance Certificate (Good Conduct)', category: 'Security', desc: 'Apply for DCI police clearance certificate online.', link: 'https://ecitizen.go.ke' }
];

let travelDestinations = [
  { id: 'dest-1', name: 'Maasai Mara National Reserve', region: 'Rift Valley', type: 'Wildlife Safari', priceFrom: '$150 / night', image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80', description: 'Witness the Great Wildebeest Migration and Big Five in their natural savannah habitat.' },
  { id: 'dest-2', name: 'Diani Beach, Ukunda', region: 'Coast', type: 'Beach & Marine', priceFrom: '$90 / night', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80', description: 'Pristine white powdery sands, crystal turquoise Indian Ocean waters, and coral reefs.' },
  { id: 'dest-3', name: 'Mount Kenya National Park', region: 'Central', type: 'Mountain Climbing', priceFrom: '$120 / trek', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80', description: 'Africa second-highest peak with breathtaking alpine scenery, glacial tarns, and unique flora.' }
];

let marketplaceProducts = [
  { id: 'prod-1', name: 'Kenyan AA Specialty Coffee Beans (1kg)', category: 'Agriculture & Food', price: 'KES 1,450', vendor: 'Kericho Highland Farmers', rating: 4.9, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80' },
  { id: 'prod-2', name: 'Handcrafted Maasai Kikoi & Beaded Sandals', category: 'Fashion & Craft', price: 'KES 2,800', vendor: 'Kitengela Artisans Collective', rating: 4.8, image: 'https://images.unsplash.com/photo-1590736969955-71cc94901fa5?auto=format&fit=crop&w=800&q=80' },
  { id: 'prod-3', name: 'Kisii Soapstone Hand-Carved Chess Set', category: 'Art & Decor', price: 'KES 4,500', vendor: 'Tabaka Carvers Co-op', rating: 4.7, image: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=800&q=80' }
];

let businessDirectory = [
  { id: 'biz-1', name: 'Savannah Tech Solutions Ltd', sector: 'Software & Fintech', location: 'Nairobi Garage, Westlands', employees: '45', verified: true },
  { id: 'biz-2', name: 'Greenfields Agri-Exports EA', sector: 'Agribusiness', location: 'Nakuru Industrial Park', employees: '120', verified: true },
  { id: 'biz-3', name: 'Swahili Spice & Coffee Traders', sector: 'Global Export', location: 'Mombasa Old Town', employees: '30', verified: true }
];

let communityEvents = [
  { id: 'evt-1', name: 'Nairobi Tech & AI Summit 2026', date: 'Dec 15, 2026', venue: 'KICC, Nairobi', category: 'Technology', price: 'KES 1,000' },
  { id: 'evt-2', name: 'Koroga Music Festival', date: 'Dec 31, 2026', venue: 'Ngong Racecourse', category: 'Entertainment', price: 'KES 2,500' },
  { id: 'evt-3', name: 'Safaricom Lewa Marathon', date: 'Jun 20, 2027', venue: 'Lewa Wildlife Conservancy', category: 'Sports & Charity', price: 'KES 3,500' }
];

let transportSaccos = [
  { name: 'Lopha Sacco (Nairobi - Nakuru)', type: 'Matatu & PSV', route: 'Nairobi CBD - Nakuru - Eldoret', fleet: '140 vehicles' },
  { name: 'Easy Coach Intercity Fleet', type: 'Bus & Courier', route: 'Nationwide Inter-County Express', fleet: '85 buses' },
  { name: 'Super Metro Commuter Sacco', type: 'Urban Transit', route: 'Kitengela / Juja / Ngong - Nairobi', fleet: '320 buses' }
];

let featureProposals: any[] = [
  { id: 'prop-1', title: 'Smart Livestock RFID Tracking for Pastoralists', submitter: 'Dr. Kiprop Korir (Garissa)', sector: 'Agriculture', status: 'Under Review', votes: 142, date: '2026-11-20' },
  { id: 'prop-2', title: 'Diaspora Real Estate Escrow & Title Verification', submitter: 'Amina Wanjiru (Atlanta, USA)', sector: 'Business & Real Estate', status: 'Approved for Development', votes: 289, date: '2026-11-18' }
];

let transactionsLog: any[] = [
  { id: 'tx-1001', service: 'Maize Seeds & Fertilizer Order', amount: 'KES 6,400', method: 'M-Pesa STK Push', status: 'Completed', timestamp: '2026-11-23 14:20' },
  { id: 'tx-1002', service: 'Maasai Mara Safari Lodge Booking', amount: 'KES 38,000', method: 'Paystack Card', status: 'Completed', timestamp: '2026-11-23 11:05' }
];

// API Endpoints

app.get('/api/audit-inventory', (req, res) => {
  res.json({ inventory: migrationInventory });
});

app.get('/api/agriculture', (req, res) => {
  res.json(agricultureData);
});

app.get('/api/recipes', (req, res) => {
  res.json(recipesData);
});

app.post('/api/recipes', (req, res) => {
  const newRecipe = { id: `rec-${Date.now()}`, ...req.body };
  recipesData.unshift(newRecipe);
  res.json({ success: true, recipe: newRecipe });
});

app.get('/api/fitness', (req, res) => {
  res.json(fitnessData);
});

app.get('/api/government', (req, res) => {
  res.json({ services: governmentServices });
});

app.get('/api/travel', (req, res) => {
  res.json({ destinations: travelDestinations });
});

app.get('/api/marketplace', (req, res) => {
  res.json({ products: marketplaceProducts });
});

app.get('/api/business', (req, res) => {
  res.json({ businesses: businessDirectory });
});

app.get('/api/community', (req, res) => {
  res.json({ events: communityEvents });
});

app.get('/api/transport', (req, res) => {
  res.json({ saccos: transportSaccos });
});

app.get('/api/proposals', (req, res) => {
  res.json({ proposals: featureProposals });
});

app.post('/api/proposals', (req, res) => {
  const { title, submitter, sector, description } = req.body;
  const newProp = {
    id: `prop-${Date.now()}`,
    title,
    submitter: submitter || 'Anonymous Citizen',
    sector: sector || 'General',
    description,
    status: 'Under Review',
    votes: 1,
    date: new Date().toISOString().split('T')[0]
  };
  featureProposals.unshift(newProp);
  res.json({ success: true, proposal: newProp });
});

app.post('/api/payments/checkout', (req, res) => {
  const { serviceName, amount, method, userPhone } = req.body;
  const newTx = {
    id: `tx-${Math.floor(1000 + Math.random() * 9000)}`,
    service: serviceName || 'KenyaOne Service',
    amount: amount || 'KES 1,000',
    method: method || 'M-Pesa',
    status: 'Completed',
    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16)
  };
  transactionsLog.unshift(newTx);
  res.json({ success: true, transaction: newTx });
});

app.get('/api/admin/dashboard', (req, res) => {
  res.json({
    metrics: {
      totalUsers: '2,458,920',
      activeServices: '42 Digital Services',
      dailyTransactions: 'KES 142.8M',
      systemHealth: '99.98% Operational (Nairobi DC)'
    },
    transactions: transactionsLog,
    proposals: featureProposals,
    inventory: migrationInventory
  });
});

// Gemini AI Assistant Endpoint
app.post('/api/ai/chat', async (req, res) => {
  try {
    const { prompt, language = 'English' } = req.body;
    
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      return res.json({
        reply: `[KenyaOne AI (${language} Mode)]: Habari! I am your KenyaOne digital assistant. Regarding your query "${prompt}", KenyaOne unites all national services, agriculture, FostChef recipes, eCitizen, and travel.`
      });
    }

    const model = ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: `You are KenyaOne AI, the official intelligent digital front door to Kenya. You assist citizens, farmers, tourists, businesses, and the diaspora in English, Kiswahili, and Sheng. Be helpful, concise, authoritative, and warm. User prompt: "${prompt}". Preferred language: ${language}.`
            }
          ]
        }
      ]
    });

    const response = await model;
    res.json({ reply: response.text });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ reply: 'Error connecting to KenyaOne AI service. Please try again.' });
  }
});

// Vite middleware in development
if (process.env.NODE_ENV !== 'production') {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true, hmr: process.env.DISABLE_HMR !== 'true' }
  });
  app.use(vite.middlewares);
} else {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

app.listen(Number(PORT), '0.0.0.0', () => {
  console.log(`🚀 KenyaOne running at http://0.0.0.0:${PORT}`);
});
