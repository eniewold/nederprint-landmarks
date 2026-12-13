// Fokke Simonszstraat 90 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012251345",
  origin: [121508.93,485910.15],
  groundHeight: 43.124,
  groundSamplePoints: [[0.629,4.74],[1.711,4.572],[-0.454,4.907],[0.789,5.777]],
  groundNapM: 0.134,
  parts: [
  {
    vertices: [
      [1.663,-3.761,-0.55],
      [-2.529,-3.114,-0.55],
      [-1.744,3.754,-0.55],
      [2.587,3.084,-0.55],
      [2.101,-0.515,-0.55],
      [1.969,-1.49,-0.55],
      [1.779,-2.896,-0.55],
      [-2.16,0.112,-0.55],
      [1.969,-1.49,13.882],
      [2.101,-0.515,15.05],
      [-2.16,0.112,15.165],
      [-2.529,-3.114,11.312],
      [-1.744,3.754,12.072],
      [2.587,3.084,11.982],
      [1.663,-3.761,11.162],
      [1.779,-2.896,13.67],
      [1.779,-2.896,12.198],
      [-1.509,-2.568,12.103],
      [-1.509,-2.568,13.637],
      [-1.071,-1.132,13.859],
    ],
    faces: [
      [6,0,1],
      [7,2,3],
      [7,5,1],
      [5,6,1],
      [4,7,3],
      [5,7,4],
      [4,9,8],
      [8,5,4],
      [11,7,1],
      [7,11,10],
      [12,2,7],
      [7,10,12],
      [3,13,4],
      [9,4,13],
      [2,12,13],
      [13,3,2],
      [14,1,0],
      [1,14,11],
      [5,8,16],
      [16,6,5],
      [15,16,8],
      [17,18,19],
      [18,17,16],
      [16,15,18],
      [6,16,14],
      [14,0,6],
      [10,9,13],
      [13,12,10],
      [8,19,15],
      [18,15,19],
      [14,16,17],
      [19,8,9],
      [11,14,17],
      [19,9,10],
      [10,11,17],
      [17,19,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.588,3.071],[-1.743,3.74]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.35,0.72],[4.43,6.28,0.58],[7.18,9.03,0.58],[9.93,11.78,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.42,
    sill: true,
    ledge: 3.87,
  },
];

await canalBuilding(survey, facades, {
  slug: "fokke-simonszstraat-90-amsterdam",
  name: "Fokke Simonszstraat 90 (Amsterdam)",
  description: "Fokke Simonszstraat 90 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00796/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002892?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
