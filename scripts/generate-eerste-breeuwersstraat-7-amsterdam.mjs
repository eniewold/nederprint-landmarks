// Eerste Breeuwersstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173129",
  origin: [120819.62,488834.39],
  groundHeight: 44.322,
  groundSamplePoints: [[0.356,4.841],[-1.004,4.942],[1.717,4.74],[0.434,5.888]],
  groundNapM: 1.332,
  parts: [
  {
    vertices: [
      [-2.462,3.698,-0.55],
      [2.978,3.296,-0.55],
      [2.461,-3.686,-0.55],
      [-2.98,-3.282,-0.55],
      [2.978,3.296,14.404],
      [-2.462,3.698,14.396],
      [2.461,-3.686,14.694],
      [-2.98,-3.282,14.686],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.977,3.293],[-2.464,3.696]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.68,0.589],[4.76,7.06,0.58],[7.96,10.26,0.58],[11.16,13.46,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.38,
    sill: true,
    ledge: 4.48,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-breeuwersstraat-7-amsterdam",
  name: "Eerste Breeuwersstraat 7 (Amsterdam)",
  description: "Eerste Breeuwersstraat 7 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01015/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002534?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
