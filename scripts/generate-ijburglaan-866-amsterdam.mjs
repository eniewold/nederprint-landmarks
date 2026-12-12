// IJburglaan 866 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012122222",
  origin: [128351.49,485243.56],
  groundHeight: 45.51,
  groundSamplePoints: [[-5.194,-5.918],[-4.174,-6.813],[-6.214,-5.022],[-5.887,-6.707]],
  groundNapM: 2.52,
  parts: [
  {
    vertices: [
      [2.266,6.685,-0.55],
      [6.346,3.101,-0.55],
      [-2.262,-6.697,-0.55],
      [-6.343,-3.115,-0.55],
      [-4.342,-0.837,-0.55],
      [-0.389,-4.565,-0.55],
      [2.266,6.685,13.465],
      [-4.342,-0.837,3.574],
      [-4.342,-0.837,11.555],
      [-4.181,-0.989,3.58],
      [-4.181,-0.989,11.554],
      [-6.343,-3.115,3.624],
      [6.346,3.101,13.482],
      [-2.262,-6.697,3.777],
      [-4.443,-1.289,3.587],
      [-4.443,-1.289,11.478],
      [-0.389,-4.565,11.536],
      [-0.389,-4.565,3.73],
      [-3.158,-1.953,11.549],
      [-3.158,-1.953,3.621],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [7,4,3],
      [3,11,7],
      [0,6,1],
      [12,1,6],
      [11,3,2],
      [2,13,11],
      [15,9,14],
      [9,15,10],
      [1,12,17],
      [17,5,1],
      [16,17,12],
      [18,19,17],
      [17,16,18],
      [5,17,2],
      [13,2,17],
      [15,14,19],
      [19,18,15],
      [6,8,10],
      [16,12,18],
      [10,15,18],
      [6,18,12],
      [6,10,18],
      [13,17,19],
      [9,7,14],
      [13,19,11],
      [11,14,7],
      [14,11,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.344,-3.112],[-2.263,-6.694]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.97,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.61,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-866-amsterdam",
  name: "IJburglaan 866",
  description: "De gevel aan de waterzijde is circa 5,43 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000472/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
