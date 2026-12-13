// Eerste Egelantiersdwarsstraat 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169259",
  origin: [120749.97,487791.09],
  groundHeight: 43.402,
  groundSamplePoints: [[-3.994,-1.379],[-3.73,-2.213],[-4.258,-0.544],[-4.995,-1.695]],
  groundNapM: 0.412,
  parts: [
  {
    vertices: [
      [-3.233,0.704,-0.55],
      [2.146,2.633,-0.55],
      [3.27,-0.682,-0.55],
      [-2.177,-2.633,-0.55],
      [0.456,-1.691,-0.55],
      [-0.678,1.62,-0.55],
      [-0.678,1.62,13.402],
      [-3.233,0.704,10.733],
      [2.146,2.633,10.57],
      [3.27,-0.682,10.574],
      [-2.177,-2.633,10.646],
      [0.456,-1.691,13.397],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [1,8,2],
      [9,2,8],
      [10,0,3],
      [0,10,7],
      [9,4,2],
      [4,9,11],
      [10,3,4],
      [4,11,10],
      [8,6,9],
      [11,9,6],
      [6,7,11],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.235,0.698],[-2.179,-2.641]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.34,3.88,0.72],[4.87,7.1,0.58],[8.0,10.22,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.14,
    sill: true,
    ledge: 4.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-egelantiersdwarsstraat-9-amsterdam",
  name: "Eerste Egelantiersdwarsstraat 9 (Amsterdam)",
  description: "Eerste Egelantiersdwarsstraat 9 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01233/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002539?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
