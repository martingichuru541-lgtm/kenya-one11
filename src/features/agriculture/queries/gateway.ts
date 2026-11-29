import { useState, useEffect, useCallback } from 'react';
import { previews } from '../lib/data';

export interface ListingItem {
  id: string;
  title: string;
  sector: string;
  county: string;
  quantity: string;
  price: number;
  unit: string;
  description: string;
  image?: string;
  status?: 'pending' | 'approved' | 'rejected';
  createdAt?: string;
  sellerId?: string;
}

export interface EnquiryItem {
  id: string;
  listingId: string;
  message: string;
  senderId: string;
  createdAt: string;
  phone?: string;
}

export interface SavedItem {
  id: string;
  title: string;
  url: string;
  savedAt: string;
}

export interface DeliveryItem {
  id: string;
  origin: string;
  destination: string;
  cargo: string;
  quantity: string;
  date: string;
  status: string;
}

export interface AuditItem {
  id: string;
  createdAt: string;
  action: string;
  target: string;
}

export interface ProfileData {
  name: string;
  phone: string;
  county: string;
  role: string;
  sector: string;
  bio: string;
}

export interface DashboardData {
  profile: ProfileData;
  listings: ListingItem[];
  enquiries: EnquiryItem[];
  saved: SavedItem[];
  deliveries: DeliveryItem[];
  admin: boolean;
}

const STORAGE_LISTINGS = 'kenya_ag_listings_v1';
const STORAGE_ENQUIRIES = 'kenya_ag_enquiries_v1';
const STORAGE_SAVED = 'kenya_ag_saved_v1';
const STORAGE_DELIVERIES = 'kenya_ag_deliveries_v1';
const STORAGE_PROFILE = 'kenya_ag_profile_v1';
const STORAGE_AUDIT = 'kenya_ag_audit_v1';

const INITIAL_LISTINGS: ListingItem[] = previews.map((p) => ({
  ...p,
  status: 'approved',
  createdAt: new Date().toISOString(),
  sellerId: 'user_farmer_01'
}));

const INITIAL_PROFILE: ProfileData = {
  name: 'Wanjiku Kamau',
  phone: '+254 712 345 678',
  county: 'Kericho',
  role: 'Farmer',
  sector: 'Tea',
  bio: 'Specialty high-altitude tea grower and value-addition cooperative member in Kericho County.'
};

const INITIAL_AUDIT: AuditItem[] = [
  {
    id: 'audit_01',
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString().split('T')[0],
    action: 'Listing Approved',
    target: 'Purple Tea Orthodox Leaves (Kericho)'
  },
  {
    id: 'audit_02',
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString().split('T')[0],
    action: 'Listing Approved',
    target: 'Hass Avocados GlobalGAP Export (Murang’a)'
  }
];

function getStored<T>(key: string, fallback: T): T {
  try {
    const val = localStorage.getItem(key);
    if (val) return JSON.parse(val);
  } catch {}
  return fallback;
}

function setStored<T>(key: string, val: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {}
}

const listeners = new Set<() => void>();
function notifyAll() {
  listeners.forEach((fn) => fn());
}

export interface MutationState<TArgs, TResult> {
  mutateAsync: (data: TArgs) => Promise<TResult>;
  mutate: (data: TArgs) => void;
  isPending: boolean;
  error: { message: string } | null;
  reset: () => void;
}

export function useListings() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const sync = () => setTick((t) => t + 1);
    listeners.add(sync);
    return () => {
      listeners.delete(sync);
    };
  }, []);

  const listings = getStored<ListingItem[]>(STORAGE_LISTINGS, INITIAL_LISTINGS);

  return {
    data: listings,
    isLoading: false,
    isError: false,
    error: null as { message: string } | null,
    refetch: () => setTick((t) => t + 1)
  };
}

export function useDashboard(_enabled = true) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const sync = () => setTick((t) => t + 1);
    listeners.add(sync);
    return () => {
      listeners.delete(sync);
    };
  }, []);

  const profile = getStored<ProfileData>(STORAGE_PROFILE, INITIAL_PROFILE);
  const listings = getStored<ListingItem[]>(STORAGE_LISTINGS, INITIAL_LISTINGS);
  const enquiries = getStored<EnquiryItem[]>(STORAGE_ENQUIRIES, [
    {
      id: 'enq_demo_01',
      listingId: listings[0]?.id || 'item_1',
      message: 'Hello, what is your minimum order quantity for direct delivery to Nairobi depot?',
      senderId: 'buyer_global_01',
      createdAt: new Date().toISOString()
    }
  ]);
  const saved = getStored<SavedItem[]>(STORAGE_SAVED, [
    {
      id: 'save_demo_01',
      title: 'Agricultural Finance Corporation (AFC) Development Loan',
      url: '/finance',
      savedAt: new Date().toISOString()
    }
  ]);
  const deliveries = getStored<DeliveryItem[]>(STORAGE_DELIVERIES, [
    {
      id: 'del_demo_01',
      origin: 'Kericho Town',
      destination: 'Mombasa Port CFS',
      cargo: 'Orthodox Tea Packets (20ft Container)',
      quantity: '12 Tonnes',
      date: '2026-11-15',
      status: 'Scheduled'
    }
  ]);

  const dashboardData: DashboardData = {
    profile,
    listings,
    enquiries,
    saved,
    deliveries,
    admin: true
  };

  return {
    data: dashboardData,
    isLoading: false,
    isError: false,
    error: null as { message: string } | null,
    refetch: () => setTick((t) => t + 1)
  };
}

export function useReviewQueue() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const sync = () => setTick((t) => t + 1);
    listeners.add(sync);
    return () => {
      listeners.delete(sync);
    };
  }, []);

  const listings = getStored<ListingItem[]>(STORAGE_LISTINGS, INITIAL_LISTINGS);
  const pending = listings.filter((l) => l.status === 'pending');
  const audit = getStored<AuditItem[]>(STORAGE_AUDIT, INITIAL_AUDIT);

  return {
    data: { listings: pending, audit },
    isLoading: false,
    isError: false,
    error: null as { message: string } | null,
    refetch: () => setTick((t) => t + 1)
  };
}

export function useGatewayActions() {
  const [pendingListing, setPendingListing] = useState(false);
  const [pendingEnquiry, setPendingEnquiry] = useState(false);
  const [pendingSave, setPendingSave] = useState(false);
  const [pendingDelivery, setPendingDelivery] = useState(false);
  const [pendingProfile, setPendingProfile] = useState(false);
  const [pendingReview, setPendingReview] = useState(false);

  const [errorState, setErrorState] = useState<{ message: string } | null>(null);

  const createListing = useCallback(async (data: Omit<ListingItem, 'id'>) => {
    setPendingListing(true);
    try {
      const all = getStored<ListingItem[]>(STORAGE_LISTINGS, INITIAL_LISTINGS);
      const newItem: ListingItem = {
        ...data,
        id: 'item_' + Date.now().toString(36),
        status: 'approved',
        createdAt: new Date().toISOString(),
        sellerId: 'user_farmer_01'
      };
      setStored(STORAGE_LISTINGS, [newItem, ...all]);
      notifyAll();
      return newItem;
    } finally {
      setPendingListing(false);
    }
  }, []);

  const createEnquiry = useCallback(async (data: { listingId: string; message: string; phone?: string }) => {
    setPendingEnquiry(true);
    try {
      const all = getStored<EnquiryItem[]>(STORAGE_ENQUIRIES, []);
      const newEnq: EnquiryItem = {
        id: 'enq_' + Date.now().toString(36),
        listingId: data.listingId,
        message: data.message,
        phone: data.phone,
        senderId: 'user_farmer_01',
        createdAt: new Date().toISOString()
      };
      setStored(STORAGE_ENQUIRIES, [newEnq, ...all]);
      notifyAll();
      return newEnq;
    } finally {
      setPendingEnquiry(false);
    }
  }, []);

  const saveItem = useCallback(async (data: { title: string; url: string; id?: string }) => {
    setPendingSave(true);
    try {
      const all = getStored<SavedItem[]>(STORAGE_SAVED, []);
      const newItem: SavedItem = {
        id: data.id || 'save_' + Date.now().toString(36),
        title: data.title,
        url: data.url,
        savedAt: new Date().toISOString()
      };
      const filtered = all.filter((s) => s.url !== data.url);
      setStored(STORAGE_SAVED, [newItem, ...filtered]);
      notifyAll();
      return newItem;
    } finally {
      setPendingSave(false);
    }
  }, []);

  const unsaveItem = useCallback(async ({ id, url }: { id?: string; url?: string }) => {
    setPendingSave(true);
    try {
      const all = getStored<SavedItem[]>(STORAGE_SAVED, []);
      const updated = all.filter((s) => (id ? s.id !== id : s.url !== url));
      setStored(STORAGE_SAVED, updated);
      notifyAll();
    } finally {
      setPendingSave(false);
    }
  }, []);

  const updateProfile = useCallback(async (data: any) => {
    setPendingProfile(true);
    try {
      const prev = getStored<ProfileData>(STORAGE_PROFILE, INITIAL_PROFILE);
      const updated: ProfileData = { ...prev, ...data };
      setStored(STORAGE_PROFILE, updated);
      notifyAll();
      return updated;
    } finally {
      setPendingProfile(false);
    }
  }, []);

  const requestDelivery = useCallback(async (data: Omit<DeliveryItem, 'id' | 'status'>) => {
    setPendingDelivery(true);
    try {
      const all = getStored<DeliveryItem[]>(STORAGE_DELIVERIES, []);
      const newItem: DeliveryItem = {
        ...data,
        id: 'del_' + Date.now().toString(36),
        status: 'Scheduled Pickup'
      };
      setStored(STORAGE_DELIVERIES, [newItem, ...all]);
      notifyAll();
      return newItem;
    } finally {
      setPendingDelivery(false);
    }
  }, []);

  const reviewListing = useCallback(async ({ id, status }: { id: string; status: 'approved' | 'rejected' }) => {
    setPendingReview(true);
    try {
      const all = getStored<ListingItem[]>(STORAGE_LISTINGS, INITIAL_LISTINGS);
      const target = all.find((l) => l.id === id);
      const updated = all.map((l) => (l.id === id ? { ...l, status } : l));
      setStored(STORAGE_LISTINGS, updated);

      if (target) {
        const audit = getStored<AuditItem[]>(STORAGE_AUDIT, INITIAL_AUDIT);
        const newAudit: AuditItem = {
          id: 'audit_' + Date.now().toString(36),
          createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
          action: status === 'approved' ? 'Listing Approved' : 'Listing Rejected',
          target: `${target.title} (${target.county})`
        };
        setStored(STORAGE_AUDIT, [newAudit, ...audit]);
      }
      notifyAll();
    } finally {
      setPendingReview(false);
    }
  }, []);

  const reset = useCallback(() => setErrorState(null), []);

  return {
    listing: {
      mutateAsync: createListing,
      mutate: (data: Omit<ListingItem, 'id'>) => { void createListing(data); },
      isPending: pendingListing,
      error: errorState,
      reset
    },
    enquiry: {
      mutateAsync: createEnquiry,
      mutate: (data: { listingId: string; message: string; phone?: string }) => { void createEnquiry(data); },
      isPending: pendingEnquiry,
      error: errorState,
      reset
    },
    save: {
      mutateAsync: saveItem,
      mutate: (data: { title: string; url: string; id?: string }) => { void saveItem(data); },
      isPending: pendingSave,
      error: errorState,
      reset
    },
    unsave: {
      mutateAsync: unsaveItem,
      mutate: (data: { id?: string; url?: string }) => { void unsaveItem(data); },
      isPending: pendingSave,
      error: errorState,
      reset
    },
    profile: {
      mutateAsync: updateProfile,
      mutate: (data: any) => { void updateProfile(data); },
      isPending: pendingProfile,
      error: errorState,
      reset
    },
    delivery: {
      mutateAsync: requestDelivery,
      mutate: (data: Omit<DeliveryItem, 'id' | 'status'>) => { void requestDelivery(data); },
      isPending: pendingDelivery,
      error: errorState,
      reset
    },
    review: {
      mutateAsync: reviewListing,
      mutate: (data: { id: string; status: 'approved' | 'rejected' }) => { void reviewListing(data); },
      isPending: pendingReview,
      error: errorState,
      reset
    }
  };
}

export function useShamba() {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<{ message: string } | null>(null);

  const ask = useCallback(async ({ question, language }: { question: string; language: 'English' | 'Kiswahili' }) => {
    setIsPending(true);
    setError(null);
    try {
      await new Promise((res) => setTimeout(res, 900));

      const q = question.toLowerCase();
      let response = '';

      if (language === 'Kiswahili') {
        if (q.includes('mahindi') || q.includes('maize') || q.includes('mbegu')) {
          response = 'Kwa upandaji wa mahindi nchini Kenya (eneo la Bonde la Ufa na Magharibi), inashauriwa kutumia mbegu zilizoidhinishwa na KEPHIS kama vile H614 au H628 kwa maeneo ya mwinuko wa juu. Tumia mbolea ya DAP/CAN kulingana na vipimo vya udongo kutoka KALRO kabla ya mvua za masika.';
        } else if (q.includes('parachichi') || q.includes('avocado')) {
          response = 'Parachichi aina ya Hass hustawi vyema katika kaunti za Murang’a, Kisii, na Nyeri. Hakikisha miche imepandikizwa (grafted) na shamba lina mteremko au mifereji mizuri kuzuia mizizi kuoza (phytophthora). Kwa mauzo ya nje, wasiliana na HCD na KEPHIS kwa cheti cha GlobalGAP.';
        } else if (q.includes('chai') || q.includes('kahawa')) {
          response = 'Chai na kahawa ni nguzo kuu ya uchumi. Kwa chai ya zambarau (Purple Tea) na majani ya orthodox, soko la ongezeko la thamani (value addition) linakua kwa kasi kupitia viwanda vya KTDA na wazalishaji binafsi huko Kericho na Nandi.';
        } else {
          response = `Asante kwa swali lako kuhusu "${question}". Kilimo cha kisasa nchini Kenya kinahitaji mbinu sahihi za udongo, mbegu bora, na upatikanaji wa soko la uhakika. Unaweza pia kuangalia soko letu la mazao (Marketplace) au kuwasiliana na maafisa wa ugani wa kaunti yako kwa ushauri wa kitaalamu.`;
        }
      } else {
        if (q.includes('avocado') || q.includes('hass')) {
          response = 'For Hass avocado cultivation in Kenya (Murang’a, Nyeri, Kisii, Nakuru), plant grafted seedlings at 5m x 5m spacing (approx. 160 trees per acre). Avocados require well-drained volcanic soils with pH 5.5–6.5. For export to EU, China, and Middle East, register with HCD (Horticultural Crops Directorate) and ensure GlobalGAP phytosanitary certification.';
        } else if (q.includes('tea') || q.includes('purple')) {
          response = 'Kenya is the world’s leading exporter of black CTC tea, with growing demand for high-value Purple Tea (TRFK 306/1) and artisanal orthodox teas in Kericho, Nandi, and Bomet. Value addition yields 3x margins compared to bulk auction sales.';
        } else if (q.includes('loan') || q.includes('finance') || q.includes('fund') || q.includes('capital')) {
          response = 'Key funding options in Kenya include the Agricultural Finance Corporation (AFC) loans starting at 10% p.a., the Youth Enterprise Development Fund (YEDF) agribusiness window, and Hustler Fund Agri-Group credit lines. Visit our Finance section for accredited contact details.';
        } else if (q.includes('dairy') || q.includes('cow') || q.includes('milk')) {
          response = 'For dairy farming in high-density areas, zero-grazing with silage preparation (Napier grass, Boma Rhodes, Desmodium protein supplement) significantly boosts milk output. In Kiambu, Meru, and Uasin Gishu, farmer cooperatives provide cold-chain chilling and bulk collection points.';
        } else {
          response = `Regarding "${question}": In Kenya’s agro-ecological zones, sustainable farming pairs certified inputs (certified by KEPHIS and KALRO) with proactive water harvesting and value-addition. Explore our Agricultural Sectors guide or County Agricultural Maps for localized insights and commercial aggregator contacts.`;
        }
      }

      return { text: response };
    } catch (err: any) {
      const e = { message: err?.message || 'Error communicating with Shamba intelligence service.' };
      setError(e);
      throw e;
    } finally {
      setIsPending(false);
    }
  }, []);

  return {
    mutateAsync: ask,
    mutate: (data: { question: string; language: 'English' | 'Kiswahili' }) => { void ask(data); },
    isPending,
    error,
    reset: () => setError(null)
  };
}
