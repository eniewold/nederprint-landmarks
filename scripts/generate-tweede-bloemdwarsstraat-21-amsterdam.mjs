// Tweede Bloemdwarsstraat 21 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168008",
  origin: [120454.05,487412.84],
  groundHeight: 43.38,
  groundSamplePoints: [[-6.238,-2.038],[-5.847,-3.056],[-6.629,-1.019],[-7.219,-2.414]],
  groundNapM: 0.39,
  parts: [
  {
    vertices: [
      [-4.193,-3.602,-0.55],
      [-5.756,0.472,-0.55],
      [2.233,3.293,-0.55],
      [2.883,1.48,-0.55],
      [5.62,2.461,-0.55],
      [6.553,-0.138,-0.55],
      [4.339,-0.933,-0.55],
      [4.234,-0.643,-0.55],
      [-5.756,0.472,5.754],
      [-4.193,-3.602,5.86],
      [5.62,2.461,5.684],
      [2.883,1.48,5.714],
      [4.339,-0.933,5.776],
      [6.553,-0.138,5.751],
      [2.233,3.293,5.666],
      [4.234,-0.643,5.768],
    ],
    faces: [
      [3,1,2],
      [7,4,5],
      [5,6,7],
      [1,3,0],
      [4,7,3],
      [7,0,3],
      [8,1,0],
      [0,9,8],
      [3,11,10],
      [10,4,3],
      [13,6,5],
      [6,13,12],
      [4,10,5],
      [13,5,10],
      [2,14,3],
      [11,3,14],
      [1,8,14],
      [14,2,1],
      [15,7,6],
      [6,12,15],
      [15,0,7],
      [0,15,9],
      [14,8,11],
      [13,10,15],
      [15,12,13],
      [9,11,8],
      [11,15,10],
      [11,9,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.76,0.483],[-4.196,-3.591]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.93,0.72],[3.99,5.09,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 5.73,
    sill: true,
    ledge: 3.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-bloemdwarsstraat-21-amsterdam",
  name: "Tweede Bloemdwarsstraat 21 (Amsterdam)",
  description: "Tweede Bloemdwarsstraat 21 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track25_Sphere_00011/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002569?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
