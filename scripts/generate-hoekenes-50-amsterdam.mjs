// Hoekenes 50 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012087163",
  origin: [115092.11,485380.6],
  groundHeight: 42.426,
  groundSamplePoints: [[-7.79,-0.421],[-7.641,-0.89],[-7.939,0.049],[-8.791,-0.739]],
  groundNapM: -0.564,
  parts: [
  {
    vertices: [
      [5.182,1.197,-0.55],
      [6.01,-1.394,-0.55],
      [-3.009,-4.302,-0.55],
      [-3.906,-1.636,-0.55],
      [-4.351,-1.78,-0.55],
      [-4.756,-0.502,-0.55],
      [-6.205,-0.963,-0.55],
      [-6.801,0.914,-0.55],
      [3.678,4.263,-0.55],
      [4.708,1.045,-0.55],
      [3.678,4.263,5.642],
      [-6.801,0.914,5.675],
      [-6.205,-0.963,5.675],
      [-4.756,-0.502,5.671],
      [-4.351,-1.78,5.671],
      [-3.906,-1.636,5.67],
      [-3.009,-4.302,5.67],
      [6.01,-1.394,5.642],
      [5.182,1.197,5.641],
      [4.708,1.045,5.643],
    ],
    faces: [
      [9,1,2],
      [3,4,5],
      [5,6,7],
      [3,8,9],
      [1,9,0],
      [8,5,7],
      [9,2,3],
      [8,3,5],
      [7,11,10],
      [10,8,7],
      [11,7,6],
      [6,12,11],
      [13,6,5],
      [6,13,12],
      [13,5,4],
      [4,14,13],
      [15,4,3],
      [4,15,14],
      [15,3,2],
      [2,16,15],
      [0,18,1],
      [17,1,18],
      [9,19,18],
      [18,0,9],
      [8,10,9],
      [19,9,10],
      [17,2,1],
      [2,17,16],
      [13,14,15],
      [11,12,13],
      [19,10,15],
      [17,18,19],
      [15,16,19],
      [11,13,10],
      [17,19,16],
      [13,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.959,1.505],[-3.022,-4.251]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.54,0.72],[3.73,4.99,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.63,
    sill: false,
    ledge: 3.06,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoekenes-50-amsterdam",
  name: "Hoekenes 50",
  description: "De gevel aan de waterzijde is circa 6,07 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000308/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
