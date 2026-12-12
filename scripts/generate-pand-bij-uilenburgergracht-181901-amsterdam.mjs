// Pand bij Uilenburgergracht (181901) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181901",
  origin: [122226.47,487063.98],
  groundHeight: 44.097,
  groundSamplePoints: [[4.672,-6.925],[6.121,-5.947],[3.223,-7.902],[5.259,-7.795]],
  groundNapM: 1.107,
  parts: [
  {
    vertices: [
      [-6.705,3.676,-0.55],
      [-6.499,3.806,-0.55],
      [-6.619,3.982,-0.55],
      [-1.519,7.423,-0.55],
      [-1.296,7.088,-0.55],
      [-0.789,7.407,-0.55],
      [6.815,-3.863,-0.55],
      [1.02,-7.774,-0.55],
      [3.991,-5.769,-0.55],
      [-3.843,5.855,-0.55],
      [3.991,-5.769,11.487],
      [6.815,-3.863,8.126],
      [-0.789,7.407,8.169],
      [-1.296,7.088,8.76],
      [1.02,-7.774,7.888],
      [-1.519,7.423,8.759],
      [-3.843,5.855,11.524],
      [-6.499,3.806,8.161],
      [-6.705,3.676,7.918],
      [-6.619,3.982,8.161],
    ],
    faces: [
      [4,5,6],
      [1,8,7],
      [7,0,1],
      [1,2,9],
      [9,3,4],
      [8,4,6],
      [8,1,9],
      [8,9,4],
      [11,8,6],
      [8,11,10],
      [5,12,11],
      [11,6,5],
      [4,13,12],
      [12,5,4],
      [14,7,8],
      [8,10,14],
      [9,16,15],
      [15,3,9],
      [3,15,4],
      [13,4,15],
      [0,18,1],
      [17,1,18],
      [19,2,1],
      [1,17,19],
      [2,19,9],
      [16,9,19],
      [14,0,7],
      [0,14,18],
      [11,12,13],
      [16,10,13],
      [13,15,16],
      [11,13,10],
      [16,19,17],
      [14,10,17],
      [17,18,14],
      [16,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.019,-7.761],[6.815,-3.85]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.65,3.13,0.72],[4.36,5.85,0.58],[6.75,8.23,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 8.59,
    sill: true,
    ledge: 3.52,
    top: {"center":3.5,"width":5.91,"peak":11.41,"eave":8.44,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-uilenburgergracht-181901-amsterdam",
  name: "Pand bij Uilenburgergracht (181901)",
  description: "De gevel aan de waterzijde is circa 6,99 m breed met tuitgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000583/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
