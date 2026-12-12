// Admiralengracht 201 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012077755",
  origin: [118843.96,487059.48],
  groundHeight: 43.475,
  groundSamplePoints: [[5.837,1.054],[5.522,2.801],[6.153,-0.693],[6.871,1.241]],
  groundNapM: 0.485,
  parts: [
  {
    vertices: [
      [5.141,-2.686,-0.55],
      [-3.887,-4.305,-0.55],
      [-5.141,2.684,-0.55],
      [3.878,4.302,-0.55],
      [-2.575,3.144,-0.55],
      [1.227,-3.388,-0.55],
      [3.878,4.302,15.233],
      [-2.575,3.144,12.301],
      [-2.575,3.144,15.274],
      [-2.208,-0.422,15.154],
      [-2.208,-0.422,12.293],
      [-0.828,-0.121,12.298],
      [-0.828,-0.121,15.147],
      [1.227,-3.388,12.296],
      [1.227,-3.388,15.016],
      [5.141,-2.686,14.992],
      [-5.141,2.684,12.291],
      [-3.887,-4.305,12.277],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [7,8,6],
      [3,4,7],
      [7,6,3],
      [12,10,11],
      [10,12,9],
      [14,11,13],
      [11,14,12],
      [3,6,15],
      [15,0,3],
      [17,2,1],
      [2,17,16],
      [17,1,5],
      [5,13,17],
      [13,5,0],
      [13,15,14],
      [15,13,0],
      [9,7,10],
      [7,9,8],
      [2,16,4],
      [7,4,16],
      [15,6,12],
      [12,14,15],
      [8,9,12],
      [8,12,6],
      [13,11,10],
      [7,16,10],
      [17,13,10],
      [17,10,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.14,-2.68],[3.878,4.308]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.83,0.72],[4.02,5.85,0.65],[6.86,8.68,0.65],[9.69,11.52,0.65],[12.53,14.35,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.99,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-201-amsterdam",
  name: "Admiralengracht 201",
  description: "De gevel aan de waterzijde is circa 7,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00152/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
