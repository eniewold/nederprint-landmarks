// Binnen Bantammerstraat 26 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181782",
  origin: [121990.36,487416.04],
  groundHeight: 44.797,
  groundSamplePoints: [[2.804,3.43],[1.844,4.102],[3.764,2.757],[3.406,4.29]],
  groundNapM: 1.807,
  parts: [
  {
    vertices: [
      [3.949,0.984,-0.55],
      [-0.279,-3.776,-0.55],
      [-3.852,-0.769,-0.55],
      [0.109,3.672,-0.55],
      [3.859,1.014,-0.55],
      [-1.805,-2.491,-0.55],
      [2.109,2.254,-0.55],
      [2.109,2.254,11.225],
      [0.109,3.672,8.014],
      [-1.805,-2.491,11.289],
      [-0.279,-3.776,8.588],
      [-3.852,-0.769,7.777],
      [3.949,0.984,8.205],
      [3.859,1.014,8.326],
    ],
    faces: [
      [5,2,3],
      [4,0,1],
      [6,5,3],
      [6,4,1],
      [5,6,1],
      [3,8,6],
      [7,6,8],
      [10,5,1],
      [5,10,9],
      [11,3,2],
      [3,11,8],
      [11,2,5],
      [5,9,11],
      [0,12,1],
      [10,1,12],
      [4,13,12],
      [12,0,4],
      [6,7,13],
      [13,4,6],
      [11,9,7],
      [7,8,11],
      [10,12,13],
      [7,9,13],
      [10,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.949,0.979],[0.109,3.669]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.71,0.506],[5.79,8.2,0.506]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.84,
    sill: true,
    ledge: 5.23,
    top: {"center":2.34,"width":3.61,"peak":12.8,"eave":8.69,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-bantammerstraat-26-amsterdam",
  name: "Binnen Bantammerstraat 26 (Amsterdam)",
  description: "Binnen Bantammerstraat 26 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00628/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002939?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
