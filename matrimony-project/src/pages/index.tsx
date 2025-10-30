// apps/matrimony/pages/index.tsx
import { useState } from "react";
import { FaSearch, FaMapMarkerAlt, FaHeart } from "react-icons/fa";

type Gender = "Male" | "Female" | "Other";
type Profile = {
  id: string;
  name: string;
  age: number;
  location: string;
  religion?: string;
  education?: string;
  job?: string;
  avatar: string;
  bio?: string;
  interests?: string[];
  photos?: string[];
  gender: Gender;
};

const SAMPLE_PROFILES: Profile[] = [
  {
    id: "p1",
    name: "Anjali Sharma",
    age: 27,
    location: "Bengaluru, India",
    religion: "Hindu",
    education: "MCA",
    job: "Frontend Engineer",
    avatar: "https://i.pravatar.cc/150?img=12",
    bio: "Passionate about UI, chai lover, weekend trekker.",
    interests: ["Design", "Trekking", "Music"],
    photos: [],
    gender: "Female",
  },
  {
    id: "p2",
    name: "Rohan Verma",
    age: 30,
    location: "Mumbai, India",
    religion: "Hindu",
    education: "B.Tech",
    job: "Product Manager",
    avatar: "https://i.pravatar.cc/150?img=6",
    bio: "Love building products and traveling.",
    interests: ["Travel", "Startup", "Cooking"],
    photos: [],
    gender: "Male",
  },
  {
    id: "p3",
    name: "Neha Patel",
    age: 25,
    location: "Ahmedabad, India",
    religion: "Jain",
    education: "MBA",
    job: "Business Analyst",
    avatar: "https://i.pravatar.cc/150?img=21",
    bio: "Coffee, books & spreadsheets.",
    interests: ["Books", "Cafes"],
    photos: [],
    gender: "Female",
  },
  // add more sample items...
];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [minAge, setMinAge] = useState(21);
  const [maxAge, setMaxAge] = useState(35);
  const [location, setLocation] = useState("");
  const [religion, setReligion] = useState("");
  const [selected, setSelected] = useState<Profile | null>(null);

  const filtered = SAMPLE_PROFILES.filter((p) => {
    if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false;
    if (p.age < minAge || p.age > maxAge) return false;
    if (location && !p.location.toLowerCase().includes(location.toLowerCase())) return false;
    if (religion && (!p.religion || p.religion.toLowerCase() !== religion.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl font-bold text-indigo-600">Matrimo</div>
            <div className="hidden md:block text-sm text-gray-500">Find your life partner — with care</div>
          </div>

          <div className="flex-1 mx-6">
            <div className="flex items-center bg-gray-100 rounded-full px-3 py-2 gap-2">
              <FaSearch className="text-gray-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, skill or keyword"
                className="bg-transparent w-full outline-none text-sm"
              />
              <button
                onClick={() => {
                  /* optional search trigger */
                }}
                className="hidden sm:inline-block text-xs px-3 py-1 rounded-full bg-indigo-600 text-white"
              >
                Search
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:inline-flex items-center gap-2 px-3 py-2 border rounded-lg text-sm">
              <FaHeart className="text-red-500" /> Favorites
            </button>
            <div className="w-9 h-9 rounded-full bg-gray-200" />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filters */}
        <aside className="bg-white rounded-2xl p-4 shadow-sm lg:col-span-1">
          <h4 className="font-semibold text-gray-800 mb-3">Filters</h4>

          <div className="space-y-3">
            <label className="text-sm text-gray-600">Age range</label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={minAge}
                onChange={(e) => setMinAge(Number(e.target.value))}
                className="w-1/2 p-2 border rounded"
                min={18}
              />
              <input
                type="number"
                value={maxAge}
                onChange={(e) => setMaxAge(Number(e.target.value))}
                className="w-1/2 p-2 border rounded"
                min={18}
              />
            </div>

            <label className="text-sm text-gray-600">Location</label>
            <div>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City or state"
                className="w-full p-2 border rounded"
              />
            </div>

            <label className="text-sm text-gray-600">Religion</label>
            <select
              value={religion}
              onChange={(e) => setReligion(e.target.value)}
              className="w-full p-2 border rounded"
            >
              <option value="">Any</option>
              <option>Hindu</option>
              <option>Muslim</option>
              <option>Christian</option>
              <option>Jain</option>
              <option>Sikh</option>
            </select>

            <button
              onClick={() => {
                setQuery("");
                setMinAge(21);
                setMaxAge(35);
                setLocation("");
                setReligion("");
              }}
              className="w-full mt-2 py-2 rounded-lg bg-gray-100 text-sm text-gray-700"
            >
              Reset
            </button>
          </div>
        </aside>

        {/* Results */}
        <section className="lg:col-span-3">
          <div className="mb-4 text-sm text-gray-600">
            Showing <span className="font-semibold text-gray-800">{filtered.length}</span> matches
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((p) => (
              <article
                key={p.id}
                className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer hover:shadow-lg transition"
                onClick={() => setSelected(p)}
              >
                <div className="p-4 flex items-center gap-3">
                  <img src={p.avatar} alt={p.name} className="w-16 h-16 rounded-full object-cover" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-gray-800">{p.name}, <span className="font-normal text-gray-500 text-sm">{p.age}</span></h3>
                      <span className="text-xs text-gray-500">{p.location}</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{p.job} • {p.education}</p>
                    <div className="flex gap-2 mt-2">
                      {p.interests?.slice(0, 3).map((t) => (
                        <span key={t} className="text-xs px-2 py-1 bg-indigo-50 rounded-full text-indigo-700">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t px-4 py-3 flex items-center justify-between">
                  <div className="text-xs text-gray-600">Religion: {p.religion ?? "—"}</div>
                  <div className="text-sm">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // quick connect action
                        alert(`Interest sent to ${p.name}`);
                      }}
                      className="px-3 py-1 rounded-full bg-indigo-600 text-white text-sm"
                    >
                      Connect
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl w-11/12 max-w-2xl shadow-lg overflow-auto">
            <div className="p-4 flex items-start gap-4">
              <img src={selected.avatar} alt={selected.name} className="w-28 h-28 rounded-xl object-cover" />
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-xl font-semibold">{selected.name}, <span className="text-sm font-normal text-gray-500">{selected.age}</span></h2>
                    <div className="text-sm text-gray-600">{selected.location} • {selected.religion}</div>
                    <div className="text-sm text-gray-600 mt-1">{selected.job} — {selected.education}</div>
                  </div>
                  <button
                    onClick={() => setSelected(null)}
                    className="text-gray-500 hover:text-gray-700 text-xl"
                  >
                    ✕
                  </button>
                </div>

                <p className="mt-3 text-gray-700">{selected.bio}</p>

                <div className="mt-4 flex gap-3">
                  <button
                    onClick={() => {
                      alert(`Connection request sent to ${selected.name}`);
                      setSelected(null);
                    }}
                    className="px-4 py-2 rounded-lg bg-indigo-600 text-white"
                  >
                    Send Interest
                  </button>
                  <button
                    onClick={() => {
                      // open chat or schedule
                      alert(`Opening chat with ${selected.name} (placeholder)`);
                    }}
                    className="px-4 py-2 rounded-lg border"
                  >
                    Message
                  </button>
                </div>

                <div className="mt-4">
                  <h4 className="text-sm font-medium text-gray-700">Interests</h4>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {selected.interests?.map((t) => (
                      <span key={t} className="text-xs px-2 py-1 bg-indigo-50 rounded-full text-indigo-700">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t p-3 text-right">
              <button onClick={() => setSelected(null)} className="px-3 py-1 rounded text-sm border">Close</button>
            </div>
          </div>
        </div>
      )}

      <footer className="text-center text-xs text-gray-400 py-6">© Matrimo • Built with ❤️</footer>
    </div>
  );
}
