// Pieter Jacobszstraat 15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167918",
  origin: [121450.58,487214.06],
  groundHeight: 44.172,
  groundSamplePoints: [[-1.975,-5.721],[-0.993,-6.009],[-2.957,-5.433],[-2.27,-6.729]],
  groundNapM: 1.182,
  parts: [
  {
    vertices: [
      [-0.477,5.075,-0.55],
      [3.645,3.517,-0.55],
      [0.365,-5.012,-0.55],
      [-3.564,-3.861,-0.55],
      [-0.261,-4.829,-0.55],
      [-1.517,-4.461,-0.55],
      [-2.506,-0.799,-0.55],
      [-0.293,-2.378,11.944],
      [-0.293,-2.378,12.771],
      [0.027,-3.556,11.943],
      [0.365,-5.012,11.943],
      [3.645,3.517,11.907],
      [-2.506,-0.799,10.642],
      [-3.564,-3.861,10.775],
      [-0.477,5.075,11.935],
      [-1.517,-4.461,13.843],
      [-2.506,-0.799,11.958],
      [-0.788,-2.025,13.585],
      [-0.788,-2.025,11.947],
      [-1.741,-1.345,11.953],
      [-0.261,-4.829,11.947],
    ],
    faces: [
      [6,4,5],
      [5,3,6],
      [6,0,1],
      [6,2,4],
      [2,6,1],
      [8,9,7],
      [1,11,2],
      [10,2,11],
      [12,6,3],
      [3,13,12],
      [0,14,11],
      [11,1,0],
      [13,3,5],
      [5,15,13],
      [12,0,6],
      [12,16,14],
      [0,12,14],
      [18,19,17],
      [16,12,19],
      [20,5,4],
      [5,20,15],
      [10,4,2],
      [4,10,20],
      [18,17,8],
      [8,7,18],
      [13,17,19],
      [19,12,13],
      [17,13,15],
      [16,19,14],
      [11,14,19],
      [20,10,9],
      [19,18,11],
      [11,9,10],
      [7,11,18],
      [7,9,11],
      [20,9,15],
      [17,15,8],
      [9,8,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.56,-3.85],[0.369,-5.001]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.79,0.72],[3.98,5.74,0.65],[6.75,8.5,0.65],[9.51,11.26,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.9,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "pieter-jacobszstraat-15-amsterdam",
  name: "Pieter Jacobszstraat 15 (Amsterdam)",
  description: "Pieter Jacobszstraat 15 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004375?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
