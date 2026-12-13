// Oostenburgerdwarsstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181585",
  origin: [123413.63,486994.56],
  groundHeight: 43.813,
  groundSamplePoints: [[-3.873,3.581],[-2.554,4.917],[-5.192,2.244],[-4.62,4.318]],
  groundNapM: 0.823,
  parts: [
  {
    vertices: [
      [5.538,0.049,-0.55],
      [0.271,-5.305,-0.55],
      [-5.549,-0.03,-0.55],
      [-0.273,5.317,-0.55],
      [-2.863,2.692,-0.55],
      [2.965,-2.566,-0.55],
      [-0.273,5.317,9.684],
      [-2.863,2.692,13.144],
      [-5.549,-0.03,9.603],
      [0.271,-5.305,9.564],
      [5.538,0.049,9.678],
      [2.965,-2.566,13.121],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [6,3,4],
      [4,7,6],
      [9,2,1],
      [2,9,8],
      [8,4,2],
      [4,8,7],
      [3,6,10],
      [10,0,3],
      [0,10,5],
      [11,5,10],
      [5,11,9],
      [9,1,5],
      [6,7,11],
      [11,10,6],
      [7,8,9],
      [9,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.55,-0.041],[0.27,-5.315]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.6,0.596],[4.68,6.58,0.58],[7.48,9.38,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.02,
    sill: true,
    ledge: 4.12,
  },
  {
    line: [[-0.274,5.306],[-5.55,-0.041]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.77,0.575],[4.85,6.87,0.575],[7.77,9.79,0.575]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oostenburgerdwarsstraat-1-amsterdam",
  name: "Oostenburgerdwarsstraat 1 (Amsterdam)",
  description: "Oostenburgerdwarsstraat 1 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241204_1003_Track47_Sphere_00008/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004727?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
