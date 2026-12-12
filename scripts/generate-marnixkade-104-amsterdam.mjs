// Marnixkade 104 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168509",
  origin: [120254.33,487672.42],
  groundHeight: 43.608,
  groundSamplePoints: [[-7.312,2.919],[-6.746,4.351],[-7.878,1.487],[-8.288,3.306]],
  groundNapM: 0.618,
  parts: [
  {
    vertices: [
      [-7.185,-0.452,-0.55],
      [-4.92,5.277,-0.55],
      [7.185,0.432,-0.55],
      [4.924,-5.296,-0.55],
      [5.32,1.178,-0.55],
      [2.986,-4.521,-0.55],
      [-6.039,2.445,-0.55],
      [-6.039,2.445,16.494],
      [-7.185,-0.452,13.436],
      [-4.92,5.277,13.486],
      [2.986,-4.521,3.282],
      [4.924,-5.296,3.181],
      [7.185,0.432,3.161],
      [2.986,-4.521,13.55],
      [4.167,-1.638,3.27],
      [4.167,-1.638,16.609],
      [5.32,1.178,3.258],
      [5.32,1.178,13.603],
    ],
    faces: [
      [4,2,3],
      [6,5,0],
      [6,1,4],
      [5,4,3],
      [5,6,4],
      [8,6,0],
      [6,8,7],
      [9,1,6],
      [6,7,9],
      [11,5,3],
      [5,11,10],
      [2,12,3],
      [11,3,12],
      [10,0,5],
      [10,13,8],
      [0,10,8],
      [14,15,13],
      [13,10,14],
      [16,17,14],
      [15,14,17],
      [1,9,16],
      [16,4,1],
      [17,16,9],
      [4,16,12],
      [12,2,4],
      [7,8,13],
      [13,15,7],
      [7,15,9],
      [17,9,15],
      [10,11,14],
      [12,16,14],
      [12,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.924,5.287],[-7.189,-0.441]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.55,0.72],[4.63,6.83,0.58],[7.73,9.93,0.58],[10.83,13.04,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.96,
    sill: true,
    ledge: 4.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-104-amsterdam",
  name: "Marnixkade 104",
  description: "De gevel aan de waterzijde is circa 6,16 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00059/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
