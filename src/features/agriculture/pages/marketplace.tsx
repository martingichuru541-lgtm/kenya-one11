import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import {
  Search,
  MapPin,
  ArrowUpRight,
  X,
  SlidersHorizontal,
  Package,
  ShieldCheck,
} from "lucide-react";
import { useListings, useGatewayActions } from "../queries/gateway";
import { previews, sectors } from "../lib/data";
import { counties } from "../lib/counties";
import { PageHero, ButtonLink, Notice } from "../components/layout";
import { authClient } from "../lib/auth";
type MarketItem = {
  id: string;
  title: string;
  sector: string;
  county: string;
  quantity: string;
  price: number;
  unit: string;
  description: string;
  image?: string;
  status?: string;
};
export default function Marketplace() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const q = useListings();
  const actions = useGatewayActions();
  const [search, setSearch] = useState("");
  const [sector, setSector] = useState("All sectors");
  const [county, setCounty] = useState("All counties");
  const [showSample, setShowSample] = useState(true);
  const [chosen, setChosen] = useState<MarketItem | null>(
    previews.find((p) => p.id === new URLSearchParams(window.location.search).get("preview")) ||
      null,
  );
  const [sent, setSent] = useState(false);
  useEffect(() => {
    if (chosen && dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal();
  }, [chosen]);
  const { data: session } = authClient.useSession();
  const [, navigate] = useLocation();
  const rawList: MarketItem[] = [...(q.data || []), ...(showSample ? previews : [])];
  const list: MarketItem[] = Array.from(new Map(rawList.map(item => [item.id, item])).values());
  const filtered = list.filter(
    (p) =>
      (sector === "All sectors" || p.sector === sector) &&
      (county === "All counties" || p.county === county) &&
      `${p.title} ${p.description} ${p.county}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <PageHero
        eyebrow="THE AGRICULTURAL MARKETPLACE"
        title="Good produce. Better connections."
        description="Discover products, connect directly and build relationships across Kenya’s agricultural economy."
      >
        <ButtonLink href="/dashboard?tab=listings">List your products</ButtonLink>
      </PageHero>
      <section className="section">
        <div className="container">
          <Notice>
            Real submissions require moderation. No seller identity verification, payments, escrow
            or shipment tracking are currently available. Sample listings cannot receive enquiries.
          </Notice>
          <div className="filter-bar">
            <div className="filter-search">
              <Search size={18} />
              <input
                aria-label="Search products"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search produce, inputs, equipment…"
              />
            </div>
            <select
              aria-label="Filter by sector"
              value={sector}
              onChange={(e) => setSector(e.target.value)}
            >
              <option>All sectors</option>
              {sectors.map((s) => (
                <option key={s.slug}>{s.name}</option>
              ))}
            </select>
            <select
              aria-label="Filter by county"
              value={county}
              onChange={(e) => setCounty(e.target.value)}
            >
              <option>All counties</option>
              {counties.map((c) => (
                <option key={c.code}>{c.name}</option>
              ))}
            </select>
            <button
              className="filter-reset"
              onClick={() => {
                setSearch("");
                setSector("All sectors");
                setCounty("All counties");
              }}
            >
              <SlidersHorizontal size={16} />
              Reset
            </button>
          </div>
          <div className="results-row">
            <p>{filtered.length} matching listings</p>
            <label className="checkbox-field">
              <input
                type="checkbox"
                aria-label="Show illustrative listings"
                checked={showSample}
                onChange={(e) => setShowSample(e.target.checked)}
              />
              Show illustrative listings
            </label>
          </div>
          {q.isLoading && <p className="loading-state">Loading approved listings…</p>}
          {q.isError && (
            <p className="form-error" role="alert">
              Marketplace data could not load. <button onClick={() => q.refetch()}>Retry</button>
            </p>
          )}
          <div className="product-grid">
            {filtered.map((p) => (
              <button
                className="product-card"
                key={p.id}
                onClick={() => {
                  setChosen(p);
                  setSent(false);
                  actions.enquiry.reset();
                }}
              >
                <div className="product-image">
                  <img
                    src={
                      p.image ||
                      sectors.find((s) => s.name === p.sector)?.image ||
                      "/images/youth.jpg"
                    }
                    alt={p.title}
                    loading="lazy"
                  />
                  <span className="sample-pill">
                    {p.id.startsWith("demo")
                      ? "Sample listing"
                      : "Moderated listing · Identity unverified"}
                  </span>
                </div>
                <div className="product-content">
                  <span className="product-category">{p.sector}</span>
                  <h3>{p.title}</h3>
                  <p>
                    <MapPin size={13} />
                    {p.county}
                    <span>· {p.quantity}</span>
                  </p>
                  <div className="product-bottom">
                    <strong>
                      KES {p.price.toLocaleString()}
                      <small> / {p.unit}</small>
                    </strong>
                    <span>
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
          {!filtered.length && !q.isLoading && (
            <div className="empty-state">
              <Package size={34} />
              <h3>No matching listings</h3>
              <p>Try a different county or sector, or add your own product for review.</p>
            </div>
          )}
        </div>
      </section>
      {chosen && (
        <div className="modal-backdrop">
          <dialog
            ref={dialogRef}
            aria-label={chosen.title}
            className="modal"
            onCancel={() => setChosen(null)}
          >
            <button
              autoFocus
              className="modal-close"
              aria-label="Close product details"
              onClick={() => setChosen(null)}
            >
              <X size={22} />
            </button>
            <img
              className="modal-product-image"
              src={
                chosen.image ||
                sectors.find((s) => s.name === chosen.sector)?.image ||
                "/images/youth.jpg"
              }
              alt={chosen.title}
            />
            <span className="eyebrow">{chosen.sector}</span>
            <h2>{chosen.title}</h2>
            <p>
              {chosen.county} · {chosen.quantity}
            </p>
            <h3>
              KES {chosen.price.toLocaleString()} / {chosen.unit}
            </h3>
            <p>{chosen.description}</p>
            {chosen.id.startsWith("demo") ? (
              <Notice>
                This is illustrative sample data. No actual seller, product availability or price
                has been verified. You cannot order or enquire on this preview.
              </Notice>
            ) : sent ? (
              <output className="form-success">
                <ShieldCheck size={18} />
                Enquiry sent. View it in your dashboard.
              </output>
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!session) {
                    navigate("/sign-in");
                    return;
                  }
                  const f = new FormData(e.currentTarget);
                  try {
                    await actions.enquiry.mutateAsync({
                      listingId: chosen.id,
                      message: String(f.get("message")),
                    });
                    setSent(true);
                  } catch {}
                }}
              >
                <label className="field">
                  <span>Your buyer enquiry</span>
                  <textarea
                    aria-label="Your buyer enquiry"
                    name="message"
                    required
                    minLength={10}
                    maxLength={2000}
                    placeholder="Describe quantities, delivery needs and how you would like to connect."
                  />
                </label>
                {actions.enquiry.error && (
                  <p className="form-error" role="alert">
                    {actions.enquiry.error.message}
                  </p>
                )}
                <button className="button" disabled={actions.enquiry.isPending}>
                  {actions.enquiry.isPending
                    ? "Sending…"
                    : session
                      ? "Send enquiry"
                      : "Sign in to enquire"}
                  <ArrowUpRight size={17} />
                </button>
              </form>
            )}
            <Link className="text-link" href="/terms">
              Safe trading & platform terms <ArrowUpRight size={15} />
            </Link>
          </dialog>
        </div>
      )}
    </>
  );
}
