// Westerstraat 90–94 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173570",
  origin: [120729.29,487989.02],
  groundHeight: 43.473,
  groundSamplePoints: [[2.315,-8.285],[3.647,-7.914],[0.984,-8.656],[2.597,-9.296]],
  groundNapM: 0.483,
  parts: [
  {
    vertices: [
      [4.617,-6.231,-0.55],
      [-0.71,-7.715,-0.55],
      [-4.62,6.248,-0.55],
      [0.705,7.731,-0.55],
      [-0.71,-7.715,14.171],
      [4.617,-6.231,14.28],
      [0.705,7.731,14.206],
      [-4.62,6.248,14.097],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.71,-7.726],[4.616,-6.243]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,2.95,0.596],[4.14,5.79,0.596],[6.8,8.46,0.596],[9.47,11.12,0.596],[12.13,13.79,0.596]],
    depth: 0.41,
    arch: 0,
    crown: 14.15,
    sill: false,
    ledge: 3.19,
  },
  {
    line: [[0.705,7.72],[-4.621,6.237]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.65,0.596],[3.84,5.48,0.596],[6.49,8.14,0.596],[9.15,10.79,0.596],[11.8,13.44,0.596]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerstraat-9094-amsterdam",
  name: "Westerstraat 90–94 (Amsterdam)",
  description: "Westerstraat 90–94 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01918/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004855?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
