// Tweede Bloemdwarsstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174188",
  origin: [120415.11,487481.43],
  groundHeight: 43.443,
  groundSamplePoints: [[3.481,1.291],[3.989,-0.067],[2.972,2.649],[4.464,1.66]],
  groundNapM: 0.453,
  parts: [
  {
    vertices: [
      [-3.292,1.924,-0.55],
      [1.383,3.585,-0.55],
      [3.237,-1.908,-0.55],
      [3.108,-1.963,-0.55],
      [3.138,-2.057,-0.55],
      [-1.348,-3.588,-0.55],
      [-1.348,-3.588,8.122],
      [3.138,-2.057,8.118],
      [3.108,-1.963,8.118],
      [3.237,-1.908,8.118],
      [1.383,3.585,8.115],
      [-3.292,1.924,8.119],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [0,3,5],
      [7,5,4],
      [5,7,6],
      [3,8,7],
      [7,4,3],
      [8,3,2],
      [2,9,8],
      [1,10,2],
      [9,2,10],
      [11,0,5],
      [5,6,11],
      [0,11,10],
      [10,1,0],
      [8,9,10],
      [6,7,8],
      [10,11,8],
      [6,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.234,-1.898],[1.379,3.594]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.48,0.618],[3.67,5.05,0.618],[6.06,7.44,0.618]],
    depth: 0.41,
    arch: 0,
    crown: 8.08,
    sill: false,
    ledge: 3.0,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-bloemdwarsstraat-2-amsterdam",
  name: "Tweede Bloemdwarsstraat 2 (Amsterdam)",
  description: "Tweede Bloemdwarsstraat 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00601/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002569?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
