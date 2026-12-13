// Nieuwe Leliestraat 86 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170044",
  origin: [120511.84,487617.84],
  groundHeight: 43.694,
  groundSamplePoints: [[3.342,1.251],[2.501,3.509],[4.184,-1.007],[4.327,1.617]],
  groundNapM: 0.704,
  parts: [
  {
    vertices: [
      [0.399,5.285,-0.55],
      [3.739,-3.68,-0.55],
      [3.172,-3.663,-0.55],
      [3.272,-3.92,-0.55],
      [2.922,-4.044,-0.55],
      [-0.501,-5.319,-0.55],
      [-3.7,3.88,-0.55],
      [-1.633,4.588,-0.55],
      [1.709,-4.495,-0.55],
      [-1.633,4.588,11.805],
      [-3.7,3.88,8.523],
      [0.399,5.285,8.438],
      [1.709,-4.495,11.825],
      [2.922,-4.044,9.794],
      [-0.501,-5.319,8.281],
      [3.272,-3.92,9.213],
      [3.172,-3.663,9.22],
      [3.739,-3.68,8.396],
    ],
    faces: [
      [5,6,7],
      [2,0,1],
      [2,3,4],
      [8,5,7],
      [0,2,7],
      [2,4,8],
      [8,7,2],
      [6,10,7],
      [9,7,10],
      [7,9,11],
      [11,0,7],
      [13,8,4],
      [8,13,12],
      [14,5,8],
      [8,12,14],
      [15,4,3],
      [4,15,13],
      [2,16,15],
      [15,3,2],
      [14,6,5],
      [6,14,10],
      [17,2,1],
      [2,17,16],
      [0,11,17],
      [17,1,0],
      [10,14,12],
      [12,9,10],
      [13,15,16],
      [9,12,16],
      [17,11,16],
      [13,16,12],
      [9,16,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.505,-5.309],[3.76,-3.736]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.25,0.72],[4.33,5.98,0.58],[6.88,8.53,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.17,
    sill: true,
    ledge: 3.77,
    top: {"center":2.27,"width":3.47,"peak":11.69,"eave":9.02,"form":"tuit","depth":0.17},
  },
  {
    line: [[3.76,-3.736],[0.395,5.295]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.26,0.571],[4.34,5.99,0.571],[6.89,8.55,0.571]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-leliestraat-86-amsterdam",
  name: "Nieuwe Leliestraat 86 (Amsterdam)",
  description: "Nieuwe Leliestraat 86 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00077/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003912?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
