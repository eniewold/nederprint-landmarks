// Utrechtsestraat 53 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177679",
  origin: [121703.01,486370.99],
  groundHeight: 44.427,
  groundSamplePoints: [[-9.199,-2.095],[-9.425,-1.127],[-8.973,-3.063],[-10.222,-2.334]],
  groundNapM: 1.437,
  parts: [
  {
    vertices: [
      [7.534,3.689,-0.55],
      [8.411,-0.063,-0.55],
      [-7.433,-3.725,-0.55],
      [-8.336,0.149,-0.55],
      [3.081,-1.295,-0.55],
      [1.764,2.402,-0.55],
      [-7.9,-1.719,-0.55],
      [3.081,-1.295,6.776],
      [3.081,-1.295,3.01],
      [2.254,0.579,3.005],
      [2.254,0.579,11.1],
      [8.411,-0.063,2.983],
      [1.764,2.402,2.999],
      [1.764,2.402,7.408],
      [-8.336,0.149,7.284],
      [7.534,3.689,2.97],
      [-7.9,-1.719,11.038],
      [-7.433,-3.725,6.607],
    ],
    faces: [
      [4,2,6],
      [6,3,5],
      [4,0,1],
      [5,4,6],
      [0,4,5],
      [9,10,7],
      [7,8,9],
      [11,4,1],
      [4,11,8],
      [12,13,9],
      [10,9,13],
      [3,14,12],
      [12,5,3],
      [13,12,14],
      [0,15,1],
      [11,1,15],
      [14,3,6],
      [6,16,14],
      [17,6,2],
      [6,17,16],
      [5,12,15],
      [15,0,5],
      [8,2,4],
      [8,7,17],
      [2,8,17],
      [10,13,16],
      [14,16,13],
      [8,11,9],
      [12,9,15],
      [15,9,11],
      [17,7,10],
      [10,16,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.336,0.148],[-7.433,-3.725]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.14,0.72],[4.22,5.61,0.58],[6.51,7.9,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.26,
    sill: true,
    ledge: 3.38,
    top: {"center":1.99,"width":2.9,"peak":13.64,"eave":8.11,"form":"hals","depth":0.17},
  },
  {
    line: [[8.41,-0.064],[7.534,3.689]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.3,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsestraat-53-amsterdam",
  name: "Utrechtsestraat 53 (Amsterdam)",
  description: "Utrechtsestraat 53 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02331/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005179?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
