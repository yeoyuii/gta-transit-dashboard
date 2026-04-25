'use client'
import { useState } from 'react'

const toronto = [
  {name:"Morningside Heights",cls:"Non-NIA",density:4.6},
  {name:"St Lawrence-East Bayfront",cls:"Non-NIA",density:4.9},
  {name:"Morningside",cls:"NIA",density:6.3},
  {name:"Guildwood",cls:"Non-NIA",density:6.8},
  {name:"West Rouge",cls:"Non-NIA",density:6.9},
  {name:"West Hill",cls:"NIA",density:7.2},
  {name:"Centennial Scarborough",cls:"Non-NIA",density:7.5},
  {name:"Regent Park",cls:"NIA",density:9.1},
  {name:"Malvern",cls:"NIA",density:10.2},
  {name:"Woburn",cls:"NIA",density:11.4},
  {name:"Scarborough Village",cls:"NIA",density:12.1},
  {name:"Lawrence Heights",cls:"NIA",density:14.2},
  {name:"York University Heights",cls:"NIA",density:15.1},
  {name:"Waterfront Communities",cls:"Non-NIA",density:38.4},
  {name:"Bay Street Corridor",cls:"Non-NIA",density:41.2},
  {name:"Church-Yonge Corridor",cls:"Non-NIA",density:44.1},
]

const mississauga = [
  {name:"Tract 0514.01",cls:"Outer",density:0.0},
  {name:"Tract 0506.00",cls:"Outer",density:3.1},
  {name:"Tract 0516.39",cls:"Mid",density:4.0},
  {name:"Tract 0528.57",cls:"Outer",density:4.3},
  {name:"Tract 0517.00",cls:"Outer",density:4.7},
  {name:"Tract 0509.02",cls:"Mid",density:4.8},
  {name:"Tract 0528.40",cls:"Mid",density:5.1},
  {name:"Tract 0501.02",cls:"Mid",density:5.2},
  {name:"Tract 0505.02",cls:"Mid",density:5.3},
  {name:"Tract 0525.01",cls:"Inner",density:5.8},
  {name:"Tract 0523.00",cls:"Inner",density:12.4},
  {name:"Tract 0527.06",cls:"Inner",density:18.2},
  {name:"Tract 0528.44",cls:"Inner",density:22.1},
]

function getDensityColor(d: number) {
  if(d < 10) return 'bg-red-500'
  if(d < 25) return 'bg-amber-500'
  return 'bg-green-500'
}

export default function TransitDashboard() {
  const [city, setCity] = useState<'toronto'|'mississauga'>('toronto')
  const [search, setSearch] = useState('')

  const data = city === 'toronto' ? toronto : mississauga
  const filtered = data.filter(r => r.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a,b) => a.density - b.density)

  return (
    <main className="min-h-screen bg-[#F5F2EB] font-serif">
      <div className="max-w-4xl mx-auto px-6 py-10">

        {/* Masthead */}
        <div className="border-t-4 border-b border-black pt-3 pb-3 mb-8 flex justify-between items-baseline">
          <span className="font-mono text-xs tracking-widest uppercase text-gray-500">GTA Transit Equity Project</span>
          <span className="font-mono text-xs text-gray-400">Analysis · April 2026</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl font-bold leading-tight text-black mb-4 max-w-2xl" style={{fontFamily:'Georgia,serif'}}>
          The transit gap hiding in plain sight across the GTA
        </h1>
        <p className="text-lg leading-relaxed text-gray-600 font-light mb-6 max-w-2xl border-l-4 border-black pl-4">
          A spatial analysis of 13,460 bus stops across Toronto and Mississauga reveals that the communities with the least resources also have the least access to transit.
        </p>
        <p className="font-mono text-xs text-gray-400 tracking-wide mb-10 pb-4 border-b border-gray-300">
          By Ella Chen · Data: City of Toronto Open Data, City of Mississauga, Statistics Canada
        </p>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-px bg-black border border-black mb-10">
          {[
            {num:"13,460", label:"Transit stops analyzed"},
            {num:"330", label:"Geographic units mapped"},
            {num:"34", label:"Underserved NIA zones"},
          ].map(s => (
            <div key={s.label} className="bg-[#F5F2EB] py-6 text-center">
              <span className="block text-4xl font-bold text-black" style={{fontFamily:'Georgia,serif'}}>{s.num}</span>
              <span className="block font-mono text-xs tracking-widest uppercase text-gray-500 mt-2">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Pull quote */}
        <blockquote className="border-t-4 border-b border-black py-6 my-8 text-2xl italic text-black leading-snug" style={{fontFamily:'Georgia,serif'}}>
          "Neighbourhood Improvement Areas average 1.64 fewer transit stops per km² than wealthier neighbourhoods."
        </blockquote>

        {/* Findings */}
        <hr className="border-black mb-4"/>
        <p className="font-mono text-xs tracking-widest uppercase text-gray-400 mb-6">Key findings by city</p>
        <div className="grid grid-cols-2 gap-8 mb-10">
          {[
            {city:"Toronto · TTC", stat:"16.25", desc:"Average stops/km² in Neighbourhood Improvement Areas, vs 17.89 in non-NIA neighbourhoods. The gap is most concentrated in Scarborough."},
            {city:"Mississauga · MiWay", stat:"16.93", desc:"Average stops/km² across 172 census tracts. Outer Mississauga shows the lowest transit density, particularly in newcomer communities."},
          ].map(f => (
            <div key={f.city} className="border-l-4 border-black pl-4">
              <p className="font-mono text-xs tracking-widest uppercase text-gray-400 mb-2">{f.city}</p>
              <p className="text-4xl font-bold text-black mb-2" style={{fontFamily:'Georgia,serif'}}>{f.stat}</p>
              <p className="text-sm text-gray-500 leading-relaxed font-light">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Search */}
        <hr className="border-black mb-4"/>
        <p className="font-mono text-xs tracking-widest uppercase text-gray-400 mb-4">Search neighbourhoods</p>

        <div className="flex gap-0 mb-4">
          {(['toronto','mississauga'] as const).map(c => (
            <button
              key={c}
              onClick={() => { setCity(c); setSearch('') }}
              className={`px-4 py-2 border border-black font-mono text-xs tracking-wide capitalize transition-all ${city===c ? 'bg-black text-[#F5F2EB]' : 'bg-[#F5F2EB] text-black'}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex gap-0 mb-6">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by neighbourhood name..."
            className="flex-1 px-4 py-2 border border-black bg-[#F5F2EB] font-serif text-sm outline-none focus:bg-white"
          />
        </div>

        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              {['Neighbourhood','Classification','Stops/km²','Density'].map(h => (
                <th key={h} className="font-mono text-xs tracking-widest uppercase text-gray-400 text-left py-2 px-3 border-b border-black">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={4} className="text-center py-8 font-mono text-xs text-gray-400">No results found</td></tr>
            ) : filtered.map(row => (
              <tr key={row.name} className="hover:bg-[#eae7e0] transition-colors border-b border-gray-200">
                <td className="py-3 px-3 text-gray-800">{row.name}</td>
                <td className="py-3 px-3 font-mono text-xs text-gray-400">{row.cls}</td>
                <td className="py-3 px-3 font-mono text-xs">{row.density.toFixed(1)}</td>
                <td className="py-3 px-3">
                  <div className="flex items-center gap-2">
                    <div className={`h-2 ${getDensityColor(row.density)}`} style={{width:`${Math.min(row.density*2,80)}px`}}/>
                    <span className="font-mono text-xs text-gray-500">{row.density.toFixed(1)}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer */}
        <div className="border-t-4 border-black mt-12 pt-4">
          <p className="font-mono text-xs text-gray-400 tracking-wide">Data: TTC GTFS (April 2026) · MiWay GTFS · Toronto Neighbourhood Boundaries · Statistics Canada Census Tracts 2021</p>
        </div>

      </div>
    </main>
  )
}