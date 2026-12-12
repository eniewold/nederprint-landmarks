// IJburglaan 870 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012148535",
  origin: [128359.61,485236.42],
  groundHeight: 45.563,
  groundSamplePoints: [[-5.191,-5.908],[-4.181,-6.796],[-6.201,-5.021],[-5.884,-6.698]],
  groundNapM: 2.573,
  parts: [
  {
    vertices: [
      [2.287,6.674,-0.55],
      [6.326,3.126,-0.55],
      [-2.279,-6.671,-0.55],
      [-6.321,-3.124,-0.55],
      [-1.182,-5.422,-0.55],
      [-4.528,-1.082,-0.55],
      [-1.365,-3.734,11.525],
      [-1.365,-3.734,3.605],
      [-1.599,-4.112,3.62],
      [-1.599,-4.112,11.443],
      [-4.528,-1.082,11.482],
      [-4.528,-1.082,3.679],
      [-6.321,-3.124,3.784],
      [2.287,6.674,13.429],
      [6.326,3.126,13.461],
      [-2.279,-6.671,3.692],
      [-1.182,-5.422,3.628],
      [-1.182,-5.422,11.316],
    ],
    faces: [
      [4,2,3],
      [1,5,0],
      [5,1,4],
      [5,4,3],
      [9,7,8],
      [7,9,6],
      [6,11,7],
      [11,6,10],
      [11,5,3],
      [3,12,11],
      [11,0,5],
      [11,10,13],
      [0,11,13],
      [0,13,1],
      [14,1,13],
      [15,3,2],
      [3,15,12],
      [17,8,16],
      [8,17,9],
      [4,16,2],
      [15,2,16],
      [1,14,16],
      [16,4,1],
      [17,16,14],
      [11,12,8],
      [8,7,11],
      [15,16,8],
      [15,8,12],
      [6,9,17],
      [13,10,6],
      [17,14,6],
      [13,6,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.321,-3.12],[-2.28,-6.668]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.02,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.66,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-870-amsterdam",
  name: "IJburglaan 870",
  description: "De gevel aan de waterzijde is circa 5,38 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000471/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
