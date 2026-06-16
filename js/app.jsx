import React, { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Waves,
  Clock,
  ArrowDown,
  MapPin
} from "lucide-react";

export default function DiveLogApp() {
  const [dives, setDives] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    date: "",
    site: "",
    location: "",
    depth: "",
    time: "",
    temp: "",
    visibility: "",
    buddy: "",
    notes: ""
  });

  useEffect(() => {
    const saved = localStorage.getItem("dives");
    if (saved) setDives(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("dives", JSON.stringify(dives));
  }, [dives]);

  const addDive = e => {
    e.preventDefault();

    const newDive = {
      id: Date.now(),
      ...form
    };

    setDives([newDive, ...dives]);

    setForm({
      date: "",
      site: "",
      location: "",
      depth: "",
      time: "",
      temp: "",
      visibility: "",
      buddy: "",
      notes: ""
    });
  };

  const filtered = dives.filter(
    d =>
      d.site.toLowerCase().includes(search.toLowerCase()) ||
      d.location.toLowerCase().includes(search.toLowerCase())
  );

  const totalDives = dives.length;

  const maxDepth =
    dives.length > 0
      ? Math.max(...dives.map(d => Number(d.depth)))
      : 0;

  const totalTime = dives.reduce(
    (sum, d) => sum + Number(d.time || 0),
    0
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <header className="bg-cyan-900 shadow-lg">
        <div className="max-w-7xl mx-auto p-5 flex items-center gap-3">
          <Waves size={34} />
          <h1 className="text-3xl font-bold">
            DiveLog Pro
          </h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">

        <div className="grid md:grid-cols-3 gap-4 mb-8">

          <StatCard
            title="Total Dives"
            value={totalDives}
            icon={<Waves />}
          />

          <StatCard
            title="Maximum Depth"
            value={`${maxDepth} m`}
            icon={<ArrowDown />}
          />

          <StatCard
            title="Dive Time"
            value={`${totalTime} min`}
            icon={<Clock />}
          />
        </div>

        <section className="bg-slate-900 rounded-xl p-6 mb-8">

          <div className="flex items-center gap-2 mb-4">
            <Plus />
            <h2 className="text-xl font-bold">
              Add Dive
            </h2>
          </div>

          <form
            onSubmit={addDive}
            className="grid md:grid-cols-2 gap-4"
          >

            <input
              type="date"
              required
              value={form.date}
              onChange={e =>
                setForm({
                  ...form,
                  date: e.target.value
                })
              }
              className="input"
            />

            <input
              placeholder="Dive Site"
              required
              value={form.site}
              onChange={e =>
                setForm({
                  ...form,
                  site: e.target.value
                })
              }
              className="input"
            />

            <input
              placeholder="Location"
              value={form.location}
              onChange={e =>
                setForm({
                  ...form,
                  location: e.target.value
                })
              }
              className="input"
            />

            <input
              type="number"
              placeholder="Depth (m)"
              required
              value={form.depth}
              onChange={e =>
                setForm({
                  ...form,
                  depth: e.target.value
                })
              }
              className="input"
            />

            <input
              type="number"
              placeholder="Bottom Time (min)"
              required
              value={form.time}
              onChange={e =>
                setForm({
                  ...form,
                  time: e.target.value
                })
              }
              className="input"
            />

            <input
              placeholder="Water Temp °C"
              value={form.temp}
              onChange={e =>
                setForm({
                  ...form,
                  temp: e.target.value
                })
              }
              className="input"
            />

            <input
              placeholder="Visibility (m)"
              value={form.visibility}
              onChange={e =>
                setForm({
                  ...form,
                  visibility: e.target.value
                })
              }
              className="input"
            />

            <input
              placeholder="Dive Buddy"
              value={form.buddy}
              onChange={e =>
                setForm({
                  ...form,
                  buddy: e.target.value
                })
              }
              className="input"
            />

            <textarea
              placeholder="Dive Notes"
              value={form.notes}
              onChange={e =>
                setForm({
                  ...form,
                  notes: e.target.value
                })
              }
              className="input md:col-span-2"
            />

            <button
              className="bg-cyan-600 hover:bg-cyan-500 rounded-lg py-3 font-semibold md:col-span-2"
            >
              Save Dive
            </button>

          </form>
        </section>

        <section className="bg-slate-900 rounded-xl p-6">

          <div className="flex justify-between mb-4 flex-wrap gap-4">

            <h2 className="text-xl font-bold">
              Dive History
            </h2>

            <div className="flex items-center gap-2 bg-slate-800 px-3 rounded-lg">
              <Search size={18} />
              <input
                placeholder="Search dives..."
                value={search}
                onChange={e =>
                  setSearch(e.target.value)
                }
                className="bg-transparent outline-none py-2"
              />
            </div>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3">Date</th>
                  <th className="text-left">Site</th>
                  <th className="text-left">Depth</th>
                  <th className="text-left">Time</th>
                  <th className="text-left">Buddy</th>
                </tr>
              </thead>

              <tbody>

                {filtered.map(dive => (
                  <tr
                    key={dive.id}
                    className="border-b border-slate-800"
                  >
                    <td className="py-3">
                      {dive.date}
                    </td>

                    <td>
                      <div className="font-medium">
                        {dive.site}
                      </div>

                      <div className="text-sm text-slate-400 flex items-center gap-1">
                        <MapPin size={14} />
                        {dive.location}
                      </div>
                    </td>

                    <td>{dive.depth} m</td>

                    <td>{dive.time} min</td>

                    <td>{dive.buddy}</td>
                  </tr>
                ))}

              </tbody>

            </table>

          </div>
        </section>

      </main>
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="bg-slate-900 rounded-xl p-6">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-slate-400">
            {title}
          </p>
          <h3 className="text-3xl font-bold mt-2">
            {value}
          </h3>
        </div>

        <div className="text-cyan-400">
          {icon}
        </div>
      </div>
    </div>
  );
}