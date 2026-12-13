// Derde Egelantiersdwarsstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170116",
  origin: [120492.14,487712.59],
  groundHeight: 43.435,
  groundSamplePoints: [[-1.449,3.994],[0.895,4.814],[-3.793,3.174],[-1.795,4.985]],
  groundNapM: 0.445,
  parts: [
  {
    vertices: [
      [5.702,-1.1,-0.55],
      [-3.673,-4.38,-0.55],
      [-5.688,1.069,-0.55],
      [3.689,4.349,-0.55],
      [4.619,1.829,-0.55],
      [-4.724,-1.536,-0.55],
      [-4.724,-1.536,15.855],
      [-3.673,-4.38,11.749],
      [-5.688,1.069,12.37],
      [3.689,4.349,12.501],
      [4.619,1.829,15.87],
      [5.702,-1.1,11.64],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [2,8,3],
      [9,3,8],
      [3,9,4],
      [10,4,9],
      [11,1,0],
      [1,11,7],
      [4,10,11],
      [11,0,4],
      [8,6,9],
      [10,9,6],
      [7,10,6],
      [10,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.691,1.08],[-3.677,-4.369]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.34,0.619],[3.99,6.01,0.619],[7.0,9.01,0.619],[10.32,12.34,0.619]],
    depth: 0.41,
    arch: 0,
    crown: 12.96,
    sill: false,
    ledge: 3.58,
    top: {"center":2.9,"width":4.73,"peak":17.22,"eave":12.81,"form":"tuit","depth":0.17},
  },
  {
    line: [[3.685,4.359],[-5.691,1.08]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.07,0.585],[4.26,6.29,0.585],[7.3,9.32,0.585],[10.33,12.36,0.585]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "derde-egelantiersdwarsstraat-7-amsterdam",
  name: "Derde Egelantiersdwarsstraat 7 (Amsterdam)",
  description: "Derde Egelantiersdwarsstraat 7 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00205/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002604?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
