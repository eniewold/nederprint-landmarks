// Polygoongracht 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012142389",
  origin: [128745.3,485327.78],
  groundHeight: 43.276,
  groundSamplePoints: [[5.688,0.549],[-0.185,5.697]],
  groundNapM: 0.286,
  parts: [
  {
    vertices: [
      [3.577,7.929,-0.55],
      [7.422,4.565,-0.55],
      [-3.574,-7.952,-0.55],
      [-7.413,-4.58,-0.55],
      [-3.277,0.129,-0.55],
      [0.598,-3.202,-0.55],
      [3.577,7.929,11.327],
      [-3.277,0.129,5.384],
      [-3.277,0.129,11.346],
      [0.598,-3.202,5.376],
      [0.598,-3.202,11.34],
      [-7.413,-4.58,5.457],
      [7.422,4.565,11.321],
      [-3.574,-7.952,5.45],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [10,7,9],
      [7,10,8],
      [7,4,3],
      [3,11,7],
      [0,6,12],
      [12,1,0],
      [13,3,2],
      [3,13,11],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [5,9,2],
      [13,2,9],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.423,4.569],[3.577,7.933]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.64,0.72],[3.83,5.43,0.65],[6.44,8.03,0.65],[9.04,10.64,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.28,
    sill: false,
    ledge: 3.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "polygoongracht-20-amsterdam",
  name: "Polygoongracht 20",
  description: "De gevel aan de waterzijde is circa 5,11 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000611/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
