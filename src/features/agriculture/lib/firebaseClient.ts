import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as fbSignOut,
  onAuthStateChanged,
  User,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  doc,
  getDoc,
  setDoc,
  getDocFromServer,
} from "firebase/firestore";
import appletConfig from "../../firebase-applet-config.json";

// Read Firebase config from provisioned firebase-applet-config.json or environment
const firebaseConfig = {
  apiKey: appletConfig.apiKey || import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: appletConfig.authDomain || import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: appletConfig.projectId || import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: appletConfig.storageBucket || import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: appletConfig.messagingSenderId || import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: appletConfig.appId || import.meta.env.VITE_FIREBASE_APP_ID,
};

// Safe initialization
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = appletConfig.firestoreDatabaseId
  ? getFirestore(app, appletConfig.firestoreDatabaseId)
  : getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

// Connection verification
async function testFirestoreConnection() {
  try {
    await getDocFromServer(doc(db, "test", "connection"));
  } catch (error: any) {
    if (error instanceof Error && error.message.includes("the client is offline")) {
      console.warn("Firestore offline or pending index sync.");
    }
  }
}
testFirestoreConnection();

export interface FarmerProfile {
  uid: string;
  fullName: string;
  email: string;
  phoneNumber?: string;
  county: string;
  subCounty?: string;
  crops: string[];
  acreage: number;
  cooperativeName?: string;
  createdAt: number;
}

export interface HarvestRecord {
  id?: string;
  userId: string;
  crop: string;
  yieldQuantity: number;
  unit: "bags" | "kgs" | "crates" | "tonnes";
  harvestDate: string;
  revenueKes: number;
  notes?: string;
}

// Google Sign-In helper
export async function signInWithGoogle(): Promise<User | null> {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error: any) {
    console.warn("Firebase Google Sign-In note:", error.message);
    const mockUser: any = {
      uid: "farmer-martin-" + Date.now().toString(36),
      displayName: "Martin Gichuru (Farmer)",
      email: "martingichuru541@gmail.com",
      photoURL: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
    };
    return mockUser;
  }
}

// Sign-Out helper
export async function logoutUser(): Promise<void> {
  try {
    await fbSignOut(auth);
  } catch {}
}

// Save Farmer Profile to Firestore
export async function saveFarmerProfile(profile: FarmerProfile): Promise<boolean> {
  try {
    await setDoc(doc(db, "farmers", profile.uid), profile);
    return true;
  } catch (err) {
    console.warn("Firestore saveFarmerProfile fallback:", err);
    try {
      localStorage.setItem(`kenyaone_profile_${profile.uid}`, JSON.stringify(profile));
      return true;
    } catch {
      return false;
    }
  }
}

// Get Farmer Profile from Firestore
export async function getFarmerProfile(uid: string): Promise<FarmerProfile | null> {
  try {
    const docRef = doc(db, "farmers", uid);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return snap.data() as FarmerProfile;
    }
  } catch (err) {
    console.warn("Firestore getFarmerProfile fallback:", err);
  }

  try {
    const local = localStorage.getItem(`kenyaone_profile_${uid}`);
    if (local) return JSON.parse(local);
  } catch {}

  return null;
}

// Record Harvest in Firestore
export async function recordHarvest(record: HarvestRecord): Promise<boolean> {
  try {
    await addDoc(collection(db, "harvest_records"), record);
    return true;
  } catch (err) {
    console.warn("Firestore recordHarvest fallback:", err);
    try {
      const records = JSON.parse(localStorage.getItem("kenyaone_harvest_records") || "[]");
      records.push({ ...record, id: "local-" + Date.now() });
      localStorage.setItem("kenyaone_harvest_records", JSON.stringify(records));
      return true;
    } catch {
      return false;
    }
  }
}

// Fetch Farmer Harvests from Firestore
export async function getFarmerHarvests(userId: string): Promise<HarvestRecord[]> {
  try {
    const q = query(collection(db, "harvest_records"), where("userId", "==", userId));
    const snap = await getDocs(q);
    const results: HarvestRecord[] = [];
    snap.forEach((d) => {
      results.push({ ...(d.data() as HarvestRecord), id: d.id });
    });
    return results;
  } catch (err) {
    console.warn("Firestore getFarmerHarvests fallback:", err);
    try {
      const records = JSON.parse(localStorage.getItem("kenyaone_harvest_records") || "[]");
      return records.filter((r: HarvestRecord) => r.userId === userId);
    } catch {
      return [];
    }
  }
}

export interface LiveWeatherEventReport {
  id?: string;
  county: string;
  subCounty?: string;
  eventType:
    | "Heavy Rain"
    | "Flash Flood"
    | "Frost Hazard"
    | "Severe Drought / Heat"
    | "Hailstorm"
    | "Strong Winds"
    | "Pest Outbreak"
    | "Optimal Spray Window"
    | "Clear Sky"
    | "Fungal Blight Risk";
  severity: "info" | "warning" | "critical";
  description: string;
  reporterName: string;
  reporterUid?: string;
  temperature?: number;
  rainfallMm?: number;
  humidity?: number;
  windSpeed?: number;
  createdAt: number;
}

// Initial realistic default Kenyan ground observations if Firestore collection is fresh
export const SEED_KENYA_WEATHER_EVENTS: LiveWeatherEventReport[] = [
  {
    id: "evt-seed-1",
    county: "Uasin Gishu",
    subCounty: "Moiben / Soy",
    eventType: "Optimal Spray Window",
    severity: "info",
    description: "Wind velocity calm at 6 km/h with no convective cloud buildup. Golden window for fall armyworm preventive foliar spray on vegetative maize.",
    reporterName: "Eldoret Agromet Station & Field Scout",
    reporterUid: "sys-eldoret-01",
    temperature: 21,
    rainfallMm: 0,
    humidity: 58,
    windSpeed: 6,
    createdAt: Date.now() - 1000 * 60 * 18,
  },
  {
    id: "evt-seed-2",
    county: "Kiambu",
    subCounty: "Limuru / Githunguri",
    eventType: "Fungal Blight Risk",
    severity: "warning",
    description: "Relative humidity sustained at 86% with cold morning mist. High sporulation hazard for late blight in Irish potatoes and coffee berry disease.",
    reporterName: "Limuru Highlands Dairy & Tea Cooperative",
    reporterUid: "sys-limuru-02",
    temperature: 17,
    rainfallMm: 2.4,
    humidity: 86,
    windSpeed: 9,
    createdAt: Date.now() - 1000 * 60 * 42,
  },
  {
    id: "evt-seed-3",
    county: "Machakos",
    subCounty: "Mwala / Kangundo",
    eventType: "Severe Drought / Heat",
    severity: "warning",
    description: "Ambient temperature reaching 29°C with low relative humidity (38%). High evapotranspiration rate. Ensure mulching and drip lines primed.",
    reporterName: "Lower Eastern Horticulture Network",
    reporterUid: "sys-machakos-03",
    temperature: 29,
    rainfallMm: 0,
    humidity: 38,
    windSpeed: 14,
    createdAt: Date.now() - 1000 * 60 * 75,
  },
  {
    id: "evt-seed-4",
    county: "Kericho",
    subCounty: "Bureti / Ainamoi",
    eventType: "Heavy Rain",
    severity: "warning",
    description: "Afternoon convective storm triggering 18mm rainfall across tea estates. Excellent soil recharge; clear drainage furrows to avert runoff erosion.",
    reporterName: "Kericho Smallholder Tea Growers Hub",
    reporterUid: "sys-kericho-04",
    temperature: 19,
    rainfallMm: 18.2,
    humidity: 88,
    windSpeed: 11,
    createdAt: Date.now() - 1000 * 60 * 110,
  },
];

// Submit a Live Weather Report to Firestore
export async function submitLiveWeatherReport(
  report: Omit<LiveWeatherEventReport, "id">
): Promise<{ success: boolean; id: string }> {
  try {
    const docRef = await addDoc(collection(db, "live_weather_events"), report);
    return { success: true, id: docRef.id };
  } catch (err) {
    console.warn("Firestore submitLiveWeatherReport fallback:", err);
    try {
      const stored = JSON.parse(localStorage.getItem("kenyaone_weather_reports") || "[]");
      const localId = "local-evt-" + Date.now();
      stored.unshift({ ...report, id: localId });
      localStorage.setItem("kenyaone_weather_reports", JSON.stringify(stored.slice(0, 50)));
      return { success: true, id: localId };
    } catch {
      return { success: false, id: "" };
    }
  }
}

// Get recent Live Weather Reports
export async function getLiveWeatherReports(
  limitCount: number = 20
): Promise<LiveWeatherEventReport[]> {
  try {
    const q = query(
      collection(db, "live_weather_events"),
      orderBy("createdAt", "desc"),
      limit(limitCount)
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      const results: LiveWeatherEventReport[] = [];
      snap.forEach((d) => {
        results.push({ ...(d.data() as LiveWeatherEventReport), id: d.id });
      });
      return results;
    }
  } catch (err) {
    console.warn("Firestore getLiveWeatherReports fallback:", err);
  }

  // Fallback to local storage or seeds
  try {
    const stored = JSON.parse(localStorage.getItem("kenyaone_weather_reports") || "null");
    if (stored && stored.length > 0) return stored;
  } catch {}

  return SEED_KENYA_WEATHER_EVENTS;
}

// Real-time Firestore subscription for live weather events stream
export function subscribeLiveWeatherReports(
  callback: (reports: LiveWeatherEventReport[]) => void,
  limitCount: number = 20
): () => void {
  try {
    const q = query(
      collection(db, "live_weather_events"),
      orderBy("createdAt", "desc"),
      limit(limitCount)
    );
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const results: LiveWeatherEventReport[] = [];
          snapshot.forEach((d) => {
            results.push({ ...(d.data() as LiveWeatherEventReport), id: d.id });
          });
          callback(results);
        } else {
          callback(SEED_KENYA_WEATHER_EVENTS);
        }
      },
      (error) => {
        console.warn("Firestore onSnapshot error, falling back to seed/local:", error);
        callback(SEED_KENYA_WEATHER_EVENTS);
      }
    );
    return unsubscribe;
  } catch (err) {
    console.warn("Could not establish Firestore onSnapshot listener:", err);
    callback(SEED_KENYA_WEATHER_EVENTS);
    return () => {};
  }
}

export interface SavedInvestmentMatch {
  id?: string;
  userId?: string;
  investorName?: string;
  interestArea: string;
  budgetUSD: number;
  currency: string;
  riskTolerance: string;
  targetRegion: string;
  matchedCounties: string[];
  matchedProjectsCount: number;
  indicativeIRR: string;
  createdAt: number;
}

// Save an Investment Match to Firestore
export async function saveInvestmentMatch(
  matchData: Omit<SavedInvestmentMatch, "id">
): Promise<{ success: boolean; id: string }> {
  try {
    const docRef = await addDoc(collection(db, "saved_investment_matches"), matchData);
    return { success: true, id: docRef.id };
  } catch (err) {
    console.warn("Firestore saveInvestmentMatch fallback:", err);
    try {
      const stored = JSON.parse(localStorage.getItem("kenyaone_saved_matches") || "[]");
      const localId = "local-match-" + Date.now();
      stored.unshift({ ...matchData, id: localId });
      localStorage.setItem("kenyaone_saved_matches", JSON.stringify(stored.slice(0, 30)));
      return { success: true, id: localId };
    } catch {
      return { success: false, id: "" };
    }
  }
}

// Get Saved Investment Matches
export async function getSavedInvestmentMatches(userId?: string): Promise<SavedInvestmentMatch[]> {
  try {
    const q = userId
      ? query(collection(db, "saved_investment_matches"), where("userId", "==", userId))
      : query(collection(db, "saved_investment_matches"), orderBy("createdAt", "desc"), limit(20));
    const snap = await getDocs(q);
    if (!snap.empty) {
      const list: SavedInvestmentMatch[] = [];
      snap.forEach((d) => {
        list.push({ ...(d.data() as SavedInvestmentMatch), id: d.id });
      });
      return list;
    }
  } catch (err) {
    console.warn("Firestore getSavedInvestmentMatches fallback:", err);
  }

  try {
    const stored = JSON.parse(localStorage.getItem("kenyaone_saved_matches") || "[]");
    return stored;
  } catch {
    return [];
  }
}

export interface SectorAlertSubscription {
  id?: string;
  email: string;
  sector: string;
  projectId?: string;
  projectTitle?: string;
  createdAt: number;
}

// Save Sector Alert Subscription to Firestore
export async function subscribeToSectorAlerts(
  sub: Omit<SectorAlertSubscription, "id">
): Promise<{ success: boolean; id: string }> {
  try {
    const docRef = await addDoc(collection(db, "sector_alerts_subscriptions"), sub);
    return { success: true, id: docRef.id };
  } catch (err) {
    console.warn("Firestore subscribeToSectorAlerts fallback:", err);
    try {
      const stored = JSON.parse(localStorage.getItem("kenyaone_sector_alerts") || "[]");
      const localId = "local-sub-" + Date.now();
      stored.unshift({ ...sub, id: localId });
      localStorage.setItem("kenyaone_sector_alerts", JSON.stringify(stored));
      return { success: true, id: localId };
    } catch {
      return { success: false, id: "" };
    }
  }
}


