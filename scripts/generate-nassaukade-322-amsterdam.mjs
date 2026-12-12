// Nassaukade 322 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158533",
  origin: [120144.92,486879.77],
  groundHeight: 43.682,
  groundSamplePoints: [[7.489,4.998],[8.384,3.836],[6.594,6.161],[8.321,5.639]],
  groundNapM: 0.692,
  parts: [
  {
    vertices: [
      [-1.169,2.405,-0.55],
      [4.63,6.495,-0.55],
      [8.211,1.846,-0.55],
      [1.807,-3.085,-0.55],
      [-5.214,-6.108,-0.55],
      [-6.94,-1.606,-0.55],
      [-8.239,-2.176,-0.55],
      [-8.843,-0.716,-0.55],
      [-7.104,-1.678,-0.55],
      [-7.77,-0.28,-0.55],
      [-8.239,-2.176,15.283],
      [-7.104,-1.678,16.403],
      [-7.77,-0.28,18.129],
      [-7.77,-0.28,16.142],
      [-7.104,-1.678,18.157],
      [4.63,6.495,18.491],
      [-1.169,2.405,18.326],
      [8.211,1.846,18.626],
      [1.807,-3.085,18.446],
      [-8.843,-0.716,15.093],
      [-6.94,-1.606,18.161],
      [-5.214,-6.108,18.237],
    ],
    faces: [
      [9,6,7],
      [0,1,2],
      [5,3,4],
      [6,9,8],
      [3,0,2],
      [0,3,5],
      [8,9,5],
      [0,5,9],
      [10,6,8],
      [8,11,10],
      [12,13,11],
      [11,14,12],
      [0,16,1],
      [15,1,16],
      [1,15,2],
      [17,2,15],
      [18,3,2],
      [2,17,18],
      [19,7,6],
      [6,10,19],
      [7,19,9],
      [13,9,19],
      [20,5,4],
      [4,21,20],
      [21,4,3],
      [3,18,21],
      [13,12,16],
      [0,9,13],
      [13,16,0],
      [11,8,5],
      [11,20,14],
      [20,11,5],
      [10,11,13],
      [13,19,10],
      [16,12,20],
      [17,15,16],
      [21,18,20],
      [14,20,12],
      [17,16,18],
      [16,20,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.21,1.85],[4.629,6.499]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.1,0.72],[5.18,7.67,0.58],[8.57,11.06,0.58],[11.96,14.44,0.58],[15.34,17.83,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 18.47,
    sill: true,
    ledge: 4.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-322-amsterdam",
  name: "Nassaukade 322",
  description: "De gevel aan de waterzijde is circa 5,87 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241121_0951_Track22_Sphere_00555/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
