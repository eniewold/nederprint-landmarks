// Jan Vrijmanstraat 45 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160982",
  origin: [128719.45,484816.69],
  groundHeight: 44.956,
  groundSamplePoints: [[4.517,5.142],[5.54,4.239],[3.494,6.045],[5.212,5.929]],
  groundNapM: 1.966,
  parts: [
  {
    vertices: [
      [-1.588,-5.927,-0.55],
      [-5.679,-2.334,-0.55],
      [1.578,5.937,-0.55],
      [5.67,2.324,-0.55],
      [-5.679,-2.334,9.17],
      [-1.588,-5.927,9.166],
      [5.67,2.324,8.964],
      [1.578,5.937,8.968],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.67,2.324],[1.578,5.935]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.76,0.72],[3.95,5.62,0.65],[6.63,8.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.93,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "jan-vrijmanstraat-45-amsterdam",
  name: "Jan Vrijmanstraat 45",
  description: "De gevel aan de waterzijde is circa 5,46 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000148/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
