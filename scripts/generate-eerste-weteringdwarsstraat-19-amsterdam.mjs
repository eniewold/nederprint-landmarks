// Eerste Weteringdwarsstraat 19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177296",
  origin: [121024.37,486133.01],
  groundHeight: 43.825,
  groundSamplePoints: [[-1.202,-5.25],[-0.182,-5.474],[-2.223,-5.025],[-1.428,-6.275]],
  groundNapM: 0.835,
  parts: [
  {
    vertices: [
      [-1.128,4.367,-0.55],
      [2.959,3.492,-0.55],
      [1.129,-4.384,-0.55],
      [-2.953,-3.487,-0.55],
      [-0.798,-3.961,-0.55],
      [0.986,3.916,-0.55],
      [0.986,3.916,11.513],
      [-1.128,4.367,8.509],
      [2.959,3.492,8.561],
      [-2.953,-3.487,8.515],
      [-0.798,-3.961,11.583],
      [1.129,-4.384,8.698],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [7,0,3],
      [3,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,2],
      [11,2,8],
      [11,4,2],
      [4,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.953,-3.482],[1.129,-4.38]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.35,0.72],[4.43,6.15,0.58],[7.05,8.78,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.42,
    sill: true,
    ledge: 3.87,
    top: {"center":2.09,"width":3.1,"peak":13.54,"eave":9.27,"form":"hals","depth":0.17},
  },
  {
    line: [[2.96,3.498],[-1.127,4.374]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.29,0.72],[4.37,6.06,0.58],[6.96,8.64,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-weteringdwarsstraat-19-amsterdam",
  name: "Eerste Weteringdwarsstraat 19 (Amsterdam)",
  description: "Eerste Weteringdwarsstraat 19 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00371/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002565?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
