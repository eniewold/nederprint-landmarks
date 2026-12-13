// Buiten Dommersstraat 1–7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176647",
  origin: [120925.81,488543.36],
  groundHeight: 45.157,
  groundSamplePoints: [[-3.062,2.845],[-1.499,4.528],[-4.626,1.162],[-3.831,3.56]],
  groundNapM: 2.167,
  parts: [
  {
    vertices: [
      [-1.056,-5.282,-0.55],
      [-5.2,-1.436,-0.55],
      [1.054,5.296,-0.55],
      [5.19,1.454,-0.55],
      [-5.2,-1.436,11.467],
      [-1.056,-5.282,11.429],
      [5.19,1.454,11.486],
      [1.054,5.296,11.524],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.054,5.292],[-5.2,-1.44]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.68,0.661],[3.87,5.5,0.65],[6.51,8.15,0.65],[9.16,10.79,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.43,
    sill: false,
    ledge: 3.2,
  },
  {
    line: [[-5.2,-1.44],[-1.055,-5.285]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.67,0.606],[3.86,5.48,0.606],[6.49,8.12,0.606],[9.13,10.76,0.606]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[5.19,1.451],[1.054,5.292]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.68,0.605],[3.87,5.51,0.605],[6.52,8.16,0.605],[9.17,10.81,0.605]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "buiten-dommersstraat-17-amsterdam",
  name: "Buiten Dommersstraat 1–7 (Amsterdam)",
  description: "Buiten Dommersstraat 1–7 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02806/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003035?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
