// Olifantswerf 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180584",
  origin: [123201.77,487326.51],
  groundHeight: 44.214,
  groundSamplePoints: [[-4.06,4.016],[-4.956,3.109],[-3.164,4.923],[-4.807,4.754]],
  groundNapM: 1.224,
  parts: [
  {
    vertices: [
      [-4.892,1.264,-0.55],
      [-1.306,4.891,-0.55],
      [4.889,-1.234,-0.55],
      [1.303,-4.861,-0.55],
      [-1.306,4.891,13.731],
      [-4.892,1.264,13.721],
      [4.889,-1.234,13.801],
      [1.303,-4.861,13.791],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.302,-4.872],[4.888,-1.244]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.26,0.555],[4.45,6.66,0.555],[7.67,9.89,0.555],[10.9,13.11,0.555]],
    depth: 0.41,
    arch: 0,
    crown: 13.75,
    sill: false,
    ledge: 3.78,
  },
  {
    line: [[-1.307,4.881],[-4.892,1.253]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.24,0.555],[4.43,6.63,0.555],[7.64,9.84,0.555],[10.85,13.05,0.555]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "olifantswerf-9-amsterdam",
  name: "Olifantswerf 9 (Amsterdam)",
  description: "Olifantswerf 9 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/18/TMX7316010203-002048/pano_0000_000512/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005359?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
