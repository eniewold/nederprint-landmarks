// Zandhoek 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249458",
  origin: [121169.18,488957.97],
  groundHeight: 43.975,
  groundSamplePoints: [[-5.903,0.616],[-5.797,1.727],[-6.01,-0.495],[-6.949,0.716]],
  groundNapM: 0.985,
  parts: [
  {
    vertices: [
      [-4.347,2.712,-0.55],
      [4.801,1.722,-0.55],
      [4.322,-2.711,-0.55],
      [-4.772,-1.732,-0.55],
      [-4.55,0.596,-0.55],
      [4.575,-0.371,-0.55],
      [4.575,-0.371,5.483],
      [4.801,1.722,2.735],
      [4.322,-2.711,2.448],
      [-4.772,-1.732,2.466],
      [-4.347,2.712,2.704],
      [-4.55,0.596,5.48],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [1,7,5],
      [6,5,7],
      [5,6,8],
      [8,2,5],
      [8,3,2],
      [3,8,9],
      [0,10,1],
      [7,1,10],
      [10,0,4],
      [4,11,10],
      [9,4,3],
      [4,9,11],
      [7,10,6],
      [11,6,10],
      [8,11,9],
      [11,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.347,2.709],[-4.772,-1.735]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.7,0.72]],
    depth: 0.41,
    arch: 0,
    crown: 3.34,
    sill: false,
    ledge: null,
    top: {"center":2.23,"width":3.38,"peak":5.73,"eave":3.19,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.772,-1.735],[4.322,-2.715]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.45,0.659]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.802,1.719],[-4.347,2.709]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.73,0.661]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.322,-2.715],[4.802,1.719]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.73,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zandhoek-20-amsterdam",
  name: "Zandhoek 20 (Amsterdam)",
  description: "Zandhoek 20 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00584/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005549?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
