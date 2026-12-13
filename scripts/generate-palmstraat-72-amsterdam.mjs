// Palmstraat 72 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172555",
  origin: [120653.88,488308.72],
  groundHeight: 43.496,
  groundSamplePoints: [[-3.232,-0.697],[-3.678,1.376],[-2.786,-2.771],[-4.258,-0.918]],
  groundNapM: 0.506,
  parts: [
  {
    vertices: [
      [2.868,-3.652,-0.55],
      [-1.019,-4.549,-0.55],
      [-2.318,1.076,-0.55],
      [-2.195,1.105,-0.55],
      [-2.804,3.744,-0.55],
      [0.983,4.618,-0.55],
      [0.956,-4.093,-0.55],
      [-1.019,4.156,-0.55],
      [-1.019,-4.549,7.203],
      [0.956,-4.093,9.227],
      [-2.804,3.744,7.341],
      [-2.195,1.105,7.337],
      [-1.019,4.156,9.17],
      [-2.318,1.076,7.211],
      [0.983,4.618,7.163],
      [2.868,-3.652,7.311],
    ],
    faces: [
      [3,1,2],
      [3,4,7],
      [3,5,0],
      [1,3,6],
      [5,3,7],
      [6,3,0],
      [8,1,6],
      [6,9,8],
      [11,4,3],
      [4,11,10],
      [4,10,7],
      [12,7,10],
      [2,13,3],
      [11,3,13],
      [8,2,1],
      [2,8,13],
      [7,12,14],
      [14,5,7],
      [15,6,0],
      [6,15,9],
      [5,14,0],
      [15,0,14],
      [13,8,11],
      [12,10,11],
      [9,11,8],
      [9,12,11],
      [12,9,14],
      [15,14,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.02,-4.56],[2.867,-3.663]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.61,0.72],[4.8,7.14,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 7.78,
    sill: false,
    ledge: 4.13,
  },
  {
    line: [[0.982,4.606],[-2.804,3.733]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.63,0.72],[4.82,7.18,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "palmstraat-72-amsterdam",
  name: "Palmstraat 72 (Amsterdam)",
  description: "Palmstraat 72 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01055/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004799?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
