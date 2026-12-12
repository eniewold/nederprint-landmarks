// Kromme Waal 33 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183105",
  origin: [121996.36,487458.49],
  groundHeight: 44.331,
  groundSamplePoints: [[12.3,-4.375],[11.675,-2.75],[12.925,-6.0],[13.28,-3.998]],
  groundNapM: 1.341,
  parts: [
  {
    vertices: [
      [-12.43,3.313,-0.55],
      [-10.592,7.292,-0.55],
      [-4.592,4.542,-0.55],
      [9.789,-1.606,-0.55],
      [12.289,-8.106,-0.55],
      [-4.221,4.384,-0.55],
      [-5.907,0.299,-0.55],
      [10.214,-2.725,-0.55],
      [10.929,-4.568,-0.55],
      [-10.592,7.292,7.532],
      [-12.43,3.313,7.65],
      [-4.221,4.384,7.433],
      [-4.592,4.542,7.439],
      [-4.221,4.384,15.14],
      [-5.086,2.288,7.493],
      [-5.086,2.288,19.212],
      [-5.907,0.299,15.331],
      [-5.907,0.299,7.549],
      [12.289,-8.106,14.367],
      [10.929,-4.568,19.26],
      [10.214,-2.725,16.718],
      [9.789,-1.606,15.169],
    ],
    faces: [
      [6,3,7],
      [6,8,4],
      [2,6,0],
      [0,1,2],
      [3,6,5],
      [6,7,8],
      [6,2,5],
      [9,1,0],
      [0,10,9],
      [2,12,11],
      [11,5,2],
      [13,11,14],
      [14,15,13],
      [17,6,4],
      [17,18,16],
      [18,17,4],
      [7,20,8],
      [19,8,20],
      [3,21,7],
      [20,7,21],
      [17,0,6],
      [0,17,10],
      [16,14,17],
      [14,16,15],
      [1,9,12],
      [12,2,1],
      [8,19,18],
      [18,4,8],
      [11,13,21],
      [3,5,11],
      [11,21,3],
      [14,11,12],
      [10,17,14],
      [12,9,14],
      [10,14,9],
      [21,13,20],
      [15,19,20],
      [15,20,13],
      [19,15,16],
      [16,18,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[12.29,-8.11],[9.79,-1.61]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.2,0.72],[4.32,6.24,0.65],[6.82,8.74,0.65],[9.68,11.59,0.65],[12.6,14.51,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.43,
    sill: false,
    ledge: 3.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "kromme-waal-33-amsterdam",
  name: "Kromme Waal 33",
  description: "De gevel aan de waterzijde is circa 6,96 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01947/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
