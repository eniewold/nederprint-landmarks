// Karthuizersdwarsstraat 2–4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173265",
  origin: [120533.47,488073.48],
  groundHeight: 43.537,
  groundSamplePoints: [[4.056,0.835],[3.763,2.608],[4.348,-0.938],[5.091,1.006]],
  groundNapM: 0.547,
  parts: [
  {
    vertices: [
      [-3.436,2.837,-0.55],
      [2.137,4.162,-0.55],
      [3.309,-2.929,-0.55],
      [-2.009,-4.159,-0.55],
      [-0.022,3.649,-0.55],
      [1.443,-3.361,-0.55],
      [2.137,4.162,8.521],
      [-0.022,3.649,11.396],
      [-0.022,3.649,12.039],
      [3.309,-2.929,8.565],
      [-3.436,2.837,11.41],
      [1.443,-3.361,11.295],
      [1.443,-3.361,11.602],
      [-2.009,-4.159,11.309],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [7,8,6],
      [1,4,6],
      [7,6,4],
      [1,6,2],
      [9,2,6],
      [0,10,7],
      [7,4,0],
      [12,7,11],
      [7,12,8],
      [13,0,3],
      [0,13,10],
      [11,3,5],
      [3,11,13],
      [9,5,2],
      [11,9,12],
      [5,9,11],
      [7,10,11],
      [13,11,10],
      [6,8,9],
      [12,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.309,-2.931],[2.138,4.161]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.9,0.553],[4.09,5.88,0.553],[6.89,8.69,0.553]],
    depth: 0.41,
    arch: 0,
    crown: 9.33,
    sill: false,
    ledge: 3.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "karthuizersdwarsstraat-24-amsterdam",
  name: "Karthuizersdwarsstraat 2–4 (Amsterdam)",
  description: "Karthuizersdwarsstraat 2–4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track45_Sphere_00007/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003968?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
