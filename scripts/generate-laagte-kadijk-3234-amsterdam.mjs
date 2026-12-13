// Laagte Kadijk 32–34 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169726",
  origin: [122769.02,486951.69],
  groundHeight: 44.251,
  groundSamplePoints: [[-3.195,-5.519],[-6.692,-3.488],[0.302,-7.55],[-3.722,-6.427]],
  groundNapM: 1.261,
  parts: [
  {
    vertices: [
      [-9.51,-0.279,-0.55],
      [-4.483,8.417,-0.55],
      [9.485,0.344,-0.55],
      [9.235,-0.176,-0.55],
      [4.478,-8.402,-0.55],
      [-4.483,8.417,11.959],
      [-9.51,-0.279,12.129],
      [4.478,-8.402,12.119],
      [9.235,-0.176,11.959],
      [9.485,0.344,11.949],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [5,1,0],
      [0,6,5],
      [7,0,4],
      [0,7,6],
      [3,8,4],
      [7,4,8],
      [2,9,3],
      [8,3,9],
      [1,5,9],
      [9,2,1],
      [7,8,6],
      [5,6,8],
      [9,5,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-9.511,-0.29],[4.477,-8.413]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.84,0.693],[4.03,5.82,0.65],[6.83,8.63,0.65],[9.64,11.44,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.08,
    sill: false,
    ledge: 3.36,
  },
  {
    line: [[9.483,0.333],[-4.484,8.406]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.8,0.692],[3.99,5.75,0.65],[6.76,8.51,0.65],[9.52,11.28,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "laagte-kadijk-3234-amsterdam",
  name: "Laagte Kadijk 32–34 (Amsterdam)",
  description: "Laagte Kadijk 32–34 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01667/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004114?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
