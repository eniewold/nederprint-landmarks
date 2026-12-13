// Nieuwebrugsteeg 25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177882",
  origin: [121834.31,487670.66],
  groundHeight: 44.379,
  groundSamplePoints: [[2.636,-3.682],[1.107,-4.823],[4.166,-2.542],[3.264,-4.524]],
  groundNapM: 1.389,
  parts: [
  {
    vertices: [
      [-1.23,-4.878,-0.55],
      [-1.542,-4.395,-0.55],
      [-1.465,-4.331,-0.55],
      [-4.679,0.763,-0.55],
      [1.202,4.736,-0.55],
      [4.89,-0.316,-0.55],
      [4.849,-0.382,-0.55],
      [-2.718,-2.345,-0.55],
      [3.24,1.945,-0.55],
      [-1.23,-4.878,13.111],
      [4.849,-0.382,13.209],
      [-4.679,0.763,12.381],
      [-2.718,-2.345,16.85],
      [1.202,4.736,12.613],
      [3.24,1.945,16.823],
      [4.89,-0.316,13.246],
      [-1.542,-4.395,13.846],
      [-1.465,-4.331,13.854],
    ],
    faces: [
      [8,3,4],
      [6,8,5],
      [2,6,0],
      [0,1,2],
      [3,8,7],
      [7,6,2],
      [6,7,8],
      [9,0,6],
      [6,10,9],
      [11,3,7],
      [7,12,11],
      [3,11,4],
      [13,4,11],
      [4,13,8],
      [14,8,13],
      [5,15,10],
      [10,6,5],
      [8,14,15],
      [15,5,8],
      [9,1,0],
      [1,9,16],
      [1,16,2],
      [17,2,16],
      [17,7,2],
      [7,17,12],
      [13,11,14],
      [12,14,11],
      [17,16,9],
      [14,10,15],
      [17,14,12],
      [14,9,10],
      [9,14,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.822,0.664],[-1.23,-4.881]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.75,0.508],[4.83,6.98,0.508],[7.88,10.02,0.508],[10.92,13.07,0.508]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.71,
    sill: true,
    ledge: 4.27,
    top: {"center":3.3,"width":5.53,"peak":16.81,"eave":13.56,"form":"tuit","depth":0.17},
  },
  {
    line: [[-1.23,-4.881],[4.889,-0.319]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.77,0.582],[4.85,7.01,0.58],[7.91,10.07,0.58],[10.97,13.13,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwebrugsteeg-25-amsterdam",
  name: "Nieuwebrugsteeg 25 (Amsterdam)",
  description: "Nieuwebrugsteeg 25 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01971/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003868?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
