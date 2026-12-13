// Eerste Egelantiersdwarsstraat 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173696",
  origin: [120722.19,487820.72],
  groundHeight: 43.411,
  groundSamplePoints: [[7.908,2.657],[7.527,3.725],[8.289,1.588],[8.897,3.009]],
  groundNapM: 0.421,
  parts: [
  {
    vertices: [
      [5.876,4.349,-0.55],
      [7.4,0.074,-0.55],
      [-6.539,-4.473,-0.55],
      [-6.758,0.225,-0.55],
      [-1.023,2.096,-0.55],
      [0.696,-2.113,-0.55],
      [0.696,-2.113,6.413],
      [0.696,-2.113,3.414],
      [7.4,0.074,6.397],
      [-6.539,-4.473,3.435],
      [-6.758,0.225,3.395],
      [5.876,4.349,6.355],
      [-1.023,2.096,6.372],
      [-1.023,2.096,3.378],
    ],
    faces: [
      [5,0,1],
      [3,5,2],
      [5,3,4],
      [0,5,4],
      [7,5,1],
      [7,8,6],
      [8,7,1],
      [7,2,5],
      [2,7,9],
      [10,3,2],
      [2,9,10],
      [0,11,1],
      [8,1,11],
      [12,13,7],
      [7,6,12],
      [13,12,11],
      [0,4,13],
      [13,11,0],
      [3,10,13],
      [13,4,3],
      [6,8,11],
      [11,12,6],
      [9,7,10],
      [13,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.398,0.066],[5.875,4.341]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.3,0.72],[4.38,5.69,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 6.33,
    sill: true,
    ledge: 3.82,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-egelantiersdwarsstraat-8-amsterdam",
  name: "Eerste Egelantiersdwarsstraat 8 (Amsterdam)",
  description: "Eerste Egelantiersdwarsstraat 8 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track32_Sphere_00084/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002539?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
