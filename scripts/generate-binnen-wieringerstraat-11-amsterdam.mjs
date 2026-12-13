// Binnen Wieringerstraat 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179646",
  origin: [121325.16,488097.78],
  groundHeight: 44.054,
  groundSamplePoints: [[-5.332,3.059],[-6.011,1.875],[-4.652,4.244],[-6.243,3.582]],
  groundNapM: 1.064,
  parts: [
  {
    vertices: [
      [5.527,-0.027,-0.55],
      [2.808,-4.764,-0.55],
      [-5.518,0.014,-0.55],
      [-2.801,4.751,-0.55],
      [-0.199,3.258,-0.55],
      [-2.927,-1.473,-0.55],
      [-2.927,-1.473,13.038],
      [-2.927,-1.473,12.147],
      [-0.199,3.258,12.394],
      [-0.199,3.258,12.987],
      [2.808,-4.764,11.895],
      [-5.518,0.014,9.562],
      [-2.801,4.751,9.497],
      [5.527,-0.027,12.143],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [8,9,6],
      [6,7,8],
      [10,5,1],
      [5,10,7],
      [11,2,5],
      [7,6,11],
      [11,5,7],
      [12,3,2],
      [2,11,12],
      [3,12,4],
      [8,4,12],
      [9,8,12],
      [0,13,10],
      [10,1,0],
      [4,8,13],
      [13,0,4],
      [9,12,11],
      [11,6,9],
      [7,10,8],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.802,4.756],[-5.52,0.019]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.69,3.31,0.59],[4.06,6.1,0.59],[7.11,9.16,0.59]],
    depth: 0.41,
    arch: 0,
    crown: 10.08,
    sill: false,
    ledge: 3.67,
  },
  {
    line: [[2.807,-4.758],[5.525,-0.021]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.8,0.59],[3.99,5.75,0.59],[6.76,8.52,0.59],[9.53,11.28,0.59]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-wieringerstraat-11-amsterdam",
  name: "Binnen Wieringerstraat 11 (Amsterdam)",
  description: "Binnen Wieringerstraat 11 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02631/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002944?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
