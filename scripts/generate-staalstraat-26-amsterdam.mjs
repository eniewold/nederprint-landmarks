// Staalstraat 26 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178374",
  origin: [121689.28,486803.84],
  groundHeight: 44.317,
  groundSamplePoints: [[0.729,8.569],[-0.715,8.745],[2.173,8.392],[0.856,9.611]],
  groundNapM: 1.327,
  parts: [
  {
    vertices: [
      [3.456,6.863,-0.55],
      [2.747,-3.151,-0.55],
      [0.662,-8.557,-0.55],
      [0.428,-8.937,-0.55],
      [-3.218,-6.358,-0.55],
      [-2.322,7.569,-0.55],
      [3.396,6.853,-0.55],
      [-3.134,-5.038,-0.55],
      [1.793,-5.623,-0.55],
      [3.396,6.853,12.485],
      [-2.322,7.569,12.46],
      [3.456,6.863,12.485],
      [-3.218,-6.358,3.794],
      [0.428,-8.937,2.187],
      [0.662,-8.557,2.426],
      [1.793,-5.623,4.271],
      [-3.134,-5.038,4.622],
      [-3.134,-5.038,12.276],
      [2.747,-3.151,12.339],
      [1.793,-5.623,12.298],
    ],
    faces: [
      [8,4,7],
      [1,5,6],
      [6,0,1],
      [4,2,3],
      [5,1,7],
      [7,1,8],
      [2,4,8],
      [5,10,6],
      [9,6,10],
      [6,9,11],
      [11,0,6],
      [13,4,3],
      [4,13,12],
      [2,14,13],
      [13,3,2],
      [8,15,14],
      [14,2,8],
      [16,5,7],
      [16,17,10],
      [5,16,10],
      [12,7,4],
      [7,12,16],
      [0,11,18],
      [18,1,0],
      [1,18,15],
      [15,8,1],
      [19,15,18],
      [19,16,15],
      [16,19,17],
      [9,10,18],
      [18,11,9],
      [17,19,18],
      [17,18,10],
      [13,14,12],
      [16,12,15],
      [14,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.454,6.876],[-2.323,7.581]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.35,0.619],[4.43,6.28,0.58],[7.18,9.03,0.58],[9.93,11.78,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.42,
    sill: true,
    ledge: 3.87,
  },
];

await canalBuilding(survey, facades, {
  slug: "staalstraat-26-amsterdam",
  name: "Staalstraat 26 (Amsterdam)",
  description: "Staalstraat 26 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/26/TMX7316010203-002546/pano_0001_000085/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005026?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
