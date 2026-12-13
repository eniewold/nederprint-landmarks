// Westerstraat 30 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172120",
  origin: [120825.29,488017.69],
  groundHeight: 43.596,
  groundSamplePoints: [[-2.586,9.022],[-1.235,9.409],[-3.937,8.635],[-2.875,10.031]],
  groundNapM: 0.606,
  parts: [
  {
    vertices: [
      [4.914,-6.946,-0.55],
      [-0.496,-8.468,-0.55],
      [-4.916,6.962,-0.55],
      [0.489,8.51,-0.55],
      [1.543,4.829,-0.55],
      [-4.043,3.916,-0.55],
      [3.747,-7.274,-0.55],
      [0.489,8.51,3.398],
      [-4.916,6.962,3.415],
      [-4.043,3.916,15.021],
      [-4.043,3.916,3.699],
      [-0.496,-8.468,14.954],
      [1.543,4.829,12.394],
      [1.543,4.829,3.741],
      [0.183,4.606,3.731],
      [0.183,4.606,15.188],
      [4.914,-6.946,12.651],
      [3.747,-7.274,15.13],
    ],
    faces: [
      [4,0,6],
      [4,1,5],
      [5,2,3],
      [1,4,6],
      [4,5,3],
      [2,8,7],
      [7,3,2],
      [10,5,1],
      [10,11,9],
      [11,10,1],
      [8,2,5],
      [5,10,8],
      [14,15,12],
      [12,13,14],
      [10,9,14],
      [15,14,9],
      [3,7,4],
      [13,4,7],
      [13,12,16],
      [0,4,13],
      [13,16,0],
      [16,6,0],
      [6,16,17],
      [11,1,6],
      [6,17,11],
      [8,10,14],
      [13,7,14],
      [8,14,7],
      [12,15,16],
      [17,16,15],
      [15,9,11],
      [11,17,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.496,-8.479],[4.914,-6.957]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.8,0.603],[3.99,5.78,0.603],[6.79,8.59,0.603],[9.6,11.39,0.603],[12.4,14.19,0.603]],
    depth: 0.41,
    arch: 0,
    crown: 14.83,
    sill: false,
    ledge: 3.32,
  },
  {
    line: [[0.488,8.498],[-4.916,6.95]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.77,0.603]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerstraat-30-amsterdam",
  name: "Westerstraat 30 (Amsterdam)",
  description: "Westerstraat 30 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/29/TMX7316010203-002549/pano_0000_001839/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004855?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
