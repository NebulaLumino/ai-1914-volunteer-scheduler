"use client";
import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ orgName: "", roles: "", volunteerCount: "", shiftTimes: "", skillsDatabase: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.orgName || !form.roles) { setError("Please fill in required fields."); return; }
    setError(""); setLoading(true); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "volunteer-scheduler", ...form }) });
      const data = await res.json();
      setResult(data.result || "No response generated.");
    } catch { setError("Failed to generate. Please try again."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white p-6 flex flex-col items-center justify-center">
      <div className="w-full max-w-2xl space-y-6">
        <div style={{ borderLeft: "4px solid hsl(45deg, 70%, 55%)" }} className="pl-4">
          <h1 className="text-3xl font-bold">AI Volunteer Scheduler & Matcher</h1>
          <p className="text-gray-400 mt-1">Design volunteer schedules and matching strategies for your organization</p>
        </div>
        <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6 space-y-4">
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Organization Name *</label>
            <input name="orgName" value={form.orgName} onChange={handleChange} placeholder="e.g. City Homeless Shelter" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-600 transition" />
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Volunteer Roles *</label>
            <textarea name="roles" value={form.roles} onChange={handleChange} rows={2} placeholder="List volunteer roles: e.g. Front desk, Meal service, Tutoring, Transportation..." className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-600 transition resize-none" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Total Volunteer Count</label>
              <input name="volunteerCount" value={form.volunteerCount} onChange={handleChange} placeholder="e.g. 50 active volunteers" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-600 transition" />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Shift Times / Availability</label>
              <input name="shiftTimes" value={form.shiftTimes} onChange={handleChange} placeholder="e.g. Weekday mornings, Sat/Sun afternoons" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-600 transition" />
            </div>
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Skills Database / Volunteer Profiles</label>
            <textarea name="skillsDatabase" value={form.skillsDatabase} onChange={handleChange} rows={2} placeholder="Volunteer skills and certifications: e.g. CPR certified, Spanish fluency, Teaching experience..." className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-600 transition resize-none" />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button onClick={handleSubmit} disabled={loading} style={{ background: "hsl(45deg, 70%, 55%)" }} className="w-full py-3 rounded-lg font-semibold text-gray-900 hover:opacity-90 transition disabled:opacity-50">
            {loading ? "Generating Schedule..." : "Generate Volunteer Schedule & Matcher"}
          </button>
        </div>
        {result && (
          <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-3" style={{ color: "hsl(45deg, 70%, 55%)" }}>Schedule & Matching Plan</h2>
            <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
