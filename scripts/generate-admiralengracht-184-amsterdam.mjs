// Admiralengracht 184 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012083677",
  origin: [118888.5,487205.74],
  groundHeight: 44.193,
  groundSamplePoints: [[-6.276,-1.115],[-6.011,-2.592],[-6.542,0.362],[-7.31,-1.301]],
  groundNapM: 1.203,
  parts: [
  {
    vertices: [
      [5.469,-2.081,-0.55],
      [-4.416,-3.837,-0.55],
      [-5.478,2.07,-0.55],
      [4.42,3.827,-0.55],
      [2.025,-2.693,-0.55],
      [-2.119,-3.429,-0.55],
      [4.42,3.827,12.639],
      [-5.478,2.07,12.789],
      [-4.416,-3.837,12.845],
      [-2.119,-3.429,12.81],
      [5.469,-2.081,12.695],
      [1.429,-1.204,13.159],
      [1.429,-1.204,12.737],
      [0.432,-1.133,12.749],
      [0.432,-1.133,13.075],
      [2.025,-2.693,12.747],
      [2.025,-2.693,13.654],
      [-2.119,-3.429,13.621],
    ],
    faces: [
      [4,3,0],
      [2,4,5],
      [5,1,2],
      [4,2,3],
      [2,7,6],
      [6,3,2],
      [7,2,1],
      [1,8,7],
      [9,1,5],
      [1,9,8],
      [3,6,0],
      [10,0,6],
      [13,14,12],
      [11,12,14],
      [10,4,0],
      [4,10,15],
      [12,11,15],
      [16,15,11],
      [15,5,4],
      [9,16,17],
      [5,15,9],
      [16,9,15],
      [9,17,14],
      [14,13,9],
      [7,8,9],
      [10,6,12],
      [12,15,10],
      [7,9,13],
      [12,6,13],
      [7,13,6],
      [16,11,14],
      [14,17,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.478,2.077],[-4.417,-3.83]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,2.73,0.72],[3.92,5.88,0.65],[6.89,8.86,0.65],[10.19,12.15,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.76,
    sill: false,
    ledge: 3.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-184-amsterdam",
  name: "Admiralengracht 184",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00082/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
