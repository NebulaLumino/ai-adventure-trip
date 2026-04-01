"use client";
import { useState } from "react";

export default function AdventureTripPage() {
  const [destination, setDestination] = useState("");
  const [adventureType, setAdventureType] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [duration, setDuration] = useState("");
  const [season, setSeason] = useState("");
  const [groupSize, setGroupSize] = useState("");
  const [experience, setExperience] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are an expert adventure travel planner. Plan an adrenaline-filled adventure trip for:

- Destination: ${destination}
- Adventure Type: ${adventureType}
- Difficulty Level: ${difficulty}
- Trip Duration: ${duration}
- Best Season: ${season}
- Group Size: ${groupSize}
- Prior Experience: ${experience}

Provide a detailed adventure plan covering:
1. Trip Overview — Destination highlights and why ${destination} is perfect for ${adventureType}
2. Daily Adventure Itinerary — Specific activities day by day (hikes, dives, climbs, etc.)
3. Required Gear & Equipment — What to bring for ${adventureType} at ${difficulty} level
4. Physical Preparation — Training tips and fitness requirements for this trip
5. Safety Protocols — Risk assessment, emergency contacts, and safety gear required
6. Best Local Operators — Reputable companies for guided ${adventureType} experiences
7. Weather & Conditions — Best time to go, expected conditions in ${season}
8. Accommodation Near Adventure Sites — Where to stay close to adventure activities
9. Budget Estimate — Cost breakdown for gear, guides, permits, and lodging
10. Tips for Success — Advice for making the most of your ${adventureType} adventure

Format as clear markdown with headers, bullet points, emojis and specific activity names.`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "An error occurred.");
    } catch {
      setOutput("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-amber-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(38, 92%, 50%)" }}>
            ⚡ Adventure Trip Planner
          </h1>
          <p className="text-gray-400">Plan your next adrenaline-fueled expedition with expert adventure tips</p>
        </div>

        <form onSubmit={handleGenerate} className="bg-gray-800/80 rounded-2xl p-6 space-y-4 shadow-xl mb-8 border border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Destination / Region</label>
              <input value={destination} onChange={e => setDestination(e.target.value)} required placeholder="e.g. Patagonia, Nepal, Costa Rica" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Adventure Type</label>
              <select value={adventureType} onChange={e => setAdventureType(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-amber-400 transition">
                <option value="">Select type</option>
                <option value="Hiking & Trekking">Hiking & Trekking</option>
                <option value="Rock Climbing">Rock Climbing</option>
                <option value="White Water Rafting">White Water Rafting</option>
                <option value="Scuba Diving / Snorkeling">Scuba Diving / Snorkeling</option>
                <option value="Surfing">Surfing</option>
                <option value="Mountain Biking">Mountain Biking</option>
                <option value="Skiing / Snowboarding">Skiing / Snowboarding</option>
                <option value="Wildlife Safari">Wildlife Safari</option>
                <option value="Multi-Sport">Multi-Sport</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Difficulty Level</label>
              <select value={difficulty} onChange={e => setDifficulty(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-amber-400 transition">
                <option value="">Select difficulty</option>
                <option value="Easy — No prior experience needed">Easy — No prior experience needed</option>
                <option value="Moderate — Some fitness recommended">Moderate — Some fitness recommended</option>
                <option value="Challenging — Good fitness required">Challenging — Good fitness required</option>
                <option value="Expert — Advanced skills & experience needed">Expert — Advanced skills & experience needed</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Trip Duration</label>
              <select value={duration} onChange={e => setDuration(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-amber-400 transition">
                <option value="">Select duration</option>
                <option value="Weekend (2-3 days)">Weekend (2-3 days)</option>
                <option value="Short trip (4-7 days)">Short trip (4-7 days)</option>
                <option value="Standard (1-2 weeks)">Standard (1-2 weeks)</option>
                <option value="Extended (2-4 weeks)">Extended (2-4 weeks)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Preferred Season</label>
              <select value={season} onChange={e => setSeason(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-amber-400 transition">
                <option value="">Select season</option>
                <option value="Spring (Mar-May)">Spring (Mar-May)</option>
                <option value="Summer (Jun-Aug)">Summer (Jun-Aug)</option>
                <option value="Fall (Sep-Nov)">Fall (Sep-Nov)</option>
                <option value="Winter (Dec-Feb)">Winter (Dec-Feb)</option>
                <option value="Any season">Any season</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Group Size</label>
              <select value={groupSize} onChange={e => setGroupSize(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-amber-400 transition">
                <option value="">Select group size</option>
                <option value="Solo — Going alone">Solo — Going alone</option>
                <option value="Pair — Just me and one other">Pair — Just me and one other</option>
                <option value="Small group (3-6)">Small group (3-6)</option>
                <option value="Large group (7+)">Large group (7+)</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-300 mb-1">Prior Adventure Experience</label>
              <input value={experience} onChange={e => setExperience(e.target.value)} required placeholder="e.g. Beginner — did a few day hikes; Intermediate — multi-day treks; Advanced — technical climbs" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 transition" />
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-gray-900 transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(38, 92%, 50%)" }}>
            {loading ? "⚡ Planning Adventure..." : "🧗 Generate Adventure Plan"}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800/80 rounded-2xl p-6 shadow-xl border border-gray-700">
            <h2 className="text-xl font-semibold mb-4" style={{ color: "hsl(38, 92%, 50%)" }}>⚡ Your Adventure Plan</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}
      </div>
    </div>
  );
}
