// Anjeliersstraat 75–79 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174516",
  origin: [120739.22,487892.33],
  groundHeight: 43.59,
  groundSamplePoints: [[-2.433,6.252],[1.289,7.43],[-6.155,5.073],[-2.75,7.253]],
  groundNapM: 0.6,
  parts: [
  {
    vertices: [
      [6.145,-3.2,-0.55],
      [6.6,-4.63,-0.55],
      [-0.393,-6.869,-0.55],
      [-0.868,-5.445,-0.55],
      [-3.535,-6.3,-0.55],
      [-4.359,-3.834,-0.55],
      [-7.027,-4.689,-0.55],
      [-9.469,2.615,-0.55],
      [5.4,7.376,-0.55],
      [8.525,-2.438,-0.55],
      [5.4,7.376,11.143],
      [-9.469,2.615,11.136],
      [-7.027,-4.689,11.103],
      [-4.359,-3.834,11.104],
      [-3.535,-6.3,11.093],
      [-0.868,-5.445,11.095],
      [-0.393,-6.869,11.088],
      [6.6,-4.63,11.092],
      [6.145,-3.2,11.098],
      [8.525,-2.438,11.099],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [5,6,7],
      [0,8,9],
      [0,2,3],
      [8,5,7],
      [3,8,0],
      [8,3,5],
      [7,11,8],
      [10,8,11],
      [12,7,6],
      [7,12,11],
      [12,6,5],
      [5,13,12],
      [14,5,4],
      [5,14,13],
      [14,4,3],
      [3,15,14],
      [16,3,2],
      [3,16,15],
      [0,18,17],
      [17,1,0],
      [16,2,1],
      [1,17,16],
      [18,0,9],
      [9,19,18],
      [8,10,19],
      [19,9,8],
      [16,17,18],
      [13,14,15],
      [11,12,13],
      [19,10,18],
      [15,16,18],
      [11,13,10],
      [18,10,15],
      [13,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.419,7.321],[-9.47,2.608]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.59,0.681],[3.78,5.33,0.65],[6.34,7.89,0.65],[8.9,10.46,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.1,
    sill: false,
    ledge: 3.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "anjeliersstraat-7579-amsterdam",
  name: "Anjeliersstraat 75–79 (Amsterdam)",
  description: "Anjeliersstraat 75–79 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01314/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002718?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
