// Fokke Simonszstraat 73 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180065",
  origin: [121503.85,485930.55],
  groundHeight: 43.304,
  groundSamplePoints: [[-1.087,-7.028],[0.26,-7.226],[-2.433,-6.829],[-1.24,-8.066]],
  groundNapM: 0.314,
  parts: [
  {
    vertices: [
      [-3.584,-5.282,-0.55],
      [-1.821,6.096,-0.55],
      [3.584,5.258,-0.55],
      [-2.321,2.864,-0.55],
      [3.123,2.33,-0.55],
      [1.786,-6.051,-0.55],
      [-1.821,6.096,10.175],
      [-2.321,2.864,10.182],
      [3.123,2.33,12.777],
      [3.123,2.33,10.123],
      [-2.321,2.864,12.817],
      [-3.584,-5.282,12.895],
      [3.584,5.258,10.117],
      [1.786,-6.051,12.857],
    ],
    faces: [
      [4,1,2],
      [3,4,5],
      [5,0,3],
      [1,4,3],
      [6,1,3],
      [3,7,6],
      [7,10,8],
      [8,9,7],
      [7,3,0],
      [7,11,10],
      [11,7,0],
      [1,6,12],
      [12,2,1],
      [2,12,4],
      [9,4,12],
      [13,0,5],
      [0,13,11],
      [9,8,13],
      [5,4,9],
      [9,13,5],
      [6,7,9],
      [9,12,6],
      [10,11,13],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.583,-5.295],[1.803,-6.089]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.47,0.588],[4.55,6.5,0.58],[7.4,9.34,0.58],[10.24,12.18,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.82,
    sill: true,
    ledge: 3.99,
  },
  {
    line: [[3.584,5.244],[-1.82,6.082]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.63,0.59],[4.71,6.63,0.58],[7.53,9.45,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "fokke-simonszstraat-73-amsterdam",
  name: "Fokke Simonszstraat 73 (Amsterdam)",
  description: "Fokke Simonszstraat 73 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_1333_Track11_Sphere_00010/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002892?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
