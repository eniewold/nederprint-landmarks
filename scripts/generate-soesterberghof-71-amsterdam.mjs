// Soesterberghof 71 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012089007",
  origin: [127265.21,478626.15],
  groundHeight: 41.721,
  groundSamplePoints: [[-0.352,-6.623],[-1.449,-6.564],[0.745,-6.681],[-0.408,-7.671]],
  groundNapM: -1.269,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.908,5.387,-0.55],
      [2.478,5.151,-0.55],
      [1.913,-5.391,-0.55],
      [-2.473,-5.159,-0.55],
      [1.953,-4.656,-0.55],
      [-2.392,-3.636,-0.55],
      [2.478,5.151,11.296],
      [-1.908,5.387,11.321],
      [-2.392,-3.636,8.51],
      [-2.392,-3.636,11.333],
      [-2.473,-5.159,8.364],
      [1.913,-5.391,8.331],
      [1.543,-4.38,11.311],
      [1.543,-4.38,8.429],
      [1.665,-4.742,8.394],
      [1.665,-4.742,11.311],
      [1.953,-4.656,8.402],
      [1.953,-4.656,11.309],
    ],
    faces: [
      [3,4,2],
      [4,3,5],
      [5,0,1],
      [4,5,1],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [10,5,3],
      [5,10,8],
      [11,3,2],
      [3,11,10],
      [15,13,14],
      [13,15,12],
      [12,8,13],
      [8,12,9],
      [15,14,16],
      [16,17,15],
      [1,6,16],
      [16,4,1],
      [17,16,6],
      [4,16,11],
      [11,2,4],
      [12,15,17],
      [7,9,6],
      [17,6,12],
      [12,6,9],
      [8,10,13],
      [14,13,10],
      [11,16,14],
      [11,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.474,-5.158],[1.913,-5.391]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.57,0.72],[3.76,5.23,0.65],[6.24,7.71,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.35,
    sill: false,
    ledge: 3.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "soesterberghof-71-amsterdam",
  name: "Soesterberghof 71",
  description: "De gevel aan de waterzijde is circa 4,39 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_08-17-10_00792/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
