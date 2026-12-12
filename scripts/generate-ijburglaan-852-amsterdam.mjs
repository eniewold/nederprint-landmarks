// IJburglaan 852 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012088239",
  origin: [128320.69,485270.61],
  groundHeight: 45.555,
  groundSamplePoints: [[-5.2,-5.922],[-6.216,-5.029],[-4.184,-6.814],[-5.893,-6.71]],
  groundNapM: 2.565,
  parts: [
  {
    vertices: [
      [-2.277,-6.697,-0.55],
      [-6.341,-3.125,-0.55],
      [2.277,6.683,-0.55],
      [6.342,3.112,-0.55],
      [-0.351,-4.505,-0.55],
      [-4.331,-0.838,-0.55],
      [6.342,3.112,13.331],
      [2.277,6.683,13.357],
      [-4.331,-0.838,3.481],
      [-6.341,-3.125,3.515],
      [-4.331,-0.838,11.529],
      [-2.277,-6.697,3.588],
      [-4.166,-0.889,3.482],
      [-4.166,-0.889,11.541],
      [-0.351,-4.505,3.556],
      [-0.351,-4.505,11.479],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [4,1,5],
      [2,7,6],
      [6,3,2],
      [8,5,1],
      [1,9,8],
      [8,2,5],
      [8,10,7],
      [2,8,7],
      [9,1,0],
      [0,11,9],
      [10,8,12],
      [12,13,10],
      [13,12,14],
      [14,15,13],
      [3,6,14],
      [14,4,3],
      [15,14,6],
      [4,14,0],
      [11,0,14],
      [7,10,13],
      [15,6,13],
      [7,13,6],
      [8,9,12],
      [14,12,11],
      [9,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.341,-3.122],[-2.277,-6.693]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.85,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.49,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-852-amsterdam",
  name: "IJburglaan 852",
  description: "De gevel aan de waterzijde is circa 5,41 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000476/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
