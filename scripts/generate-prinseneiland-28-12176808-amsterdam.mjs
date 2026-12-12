// Prinseneiland 28 · pand 176808 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176808",
  origin: [120957.82,488644.49],
  groundHeight: 43.767,
  groundSamplePoints: [[-3.691,-3.724],[-2.978,-4.429],[-4.403,-3.019],[-4.429,-4.47]],
  groundNapM: 0.777,
  parts: [
  {
    vertices: [
      [-4.167,-1.351,-0.55],
      [1.31,4.183,-0.55],
      [4.098,1.422,-0.55],
      [3.999,1.324,-0.55],
      [4.06,1.263,-0.55],
      [-1.317,-4.172,-0.55],
      [2.742,2.766,-0.55],
      [-2.583,-2.918,-0.55],
      [1.31,4.183,7.367],
      [-4.167,-1.351,7.127],
      [2.742,2.766,9.581],
      [-2.583,-2.918,9.577],
      [-1.317,-4.172,7.478],
      [4.098,1.422,7.331],
      [3.999,1.324,7.338],
      [4.06,1.263,7.236],
    ],
    faces: [
      [0,1,6],
      [6,2,3],
      [3,4,5],
      [7,0,6],
      [7,3,5],
      [3,7,6],
      [9,1,0],
      [1,9,8],
      [1,8,6],
      [10,6,8],
      [12,7,5],
      [7,12,11],
      [9,0,7],
      [7,11,9],
      [6,10,13],
      [13,2,6],
      [13,3,2],
      [3,13,14],
      [3,14,15],
      [15,4,3],
      [4,15,5],
      [12,5,15],
      [8,9,10],
      [11,10,9],
      [10,11,14],
      [14,13,10],
      [12,15,14],
      [12,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.166,-1.354],[-1.316,-4.174]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.31,0.72],[5.39,7.4,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 8.04,
    sill: true,
    ledge: 4.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-28-12176808-amsterdam",
  name: "Prinseneiland 28 · pand 176808",
  description: "De gevel aan de waterzijde is circa 4,01 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000223/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
