// Mauritskade 103 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012161952",
  origin: [123541.91,486440.83],
  groundHeight: 43.524,
  groundSamplePoints: [[-3.265,3.964],[-2.133,4.864],[-4.396,3.063],[-3.919,4.785]],
  groundNapM: 0.534,
  parts: [
  {
    vertices: [
      [5.095,-2.0,-0.55],
      [-0.796,-3.968,-0.55],
      [-4.691,1.105,-0.55],
      [-0.244,4.519,-0.55],
      [-0.305,4.597,-0.55],
      [-0.165,4.707,-0.55],
      [-2.351,2.901,-0.55],
      [2.051,1.882,-0.55],
      [2.118,-2.995,-0.55],
      [2.118,-2.995,15.272],
      [2.118,-2.995,14.75],
      [-0.275,0.163,14.776],
      [-0.275,0.163,15.178],
      [-0.305,4.597,12.428],
      [-0.244,4.519,12.429],
      [-0.165,4.707,12.249],
      [-4.691,1.105,12.095],
      [-0.796,-3.968,12.288],
      [2.051,1.882,12.275],
      [-2.351,2.901,15.096],
      [0.044,0.398,14.78],
      [2.051,1.882,14.805],
      [5.095,-2.0,14.774],
    ],
    faces: [
      [1,2,6],
      [3,4,5],
      [8,7,0],
      [7,1,6],
      [7,6,3],
      [7,3,5],
      [1,7,8],
      [11,12,10],
      [9,10,12],
      [13,4,3],
      [3,14,13],
      [4,13,15],
      [15,5,4],
      [16,2,1],
      [1,17,16],
      [5,15,7],
      [18,7,15],
      [6,19,14],
      [14,3,6],
      [12,11,20],
      [18,20,21],
      [2,16,6],
      [19,6,16],
      [10,8,0],
      [0,22,10],
      [18,21,22],
      [0,7,18],
      [18,22,0],
      [17,1,8],
      [10,9,17],
      [17,8,10],
      [15,13,14],
      [20,18,14],
      [19,12,20],
      [15,14,18],
      [14,19,20],
      [11,10,20],
      [22,21,10],
      [20,10,21],
      [19,16,12],
      [9,12,17],
      [17,12,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.165,4.707],[-4.691,1.105]],
    bays: 2,
    margin: 0.42,
    entrance: 1,
    storeys: [[0.81,3.37,0.57,2,0.37],[4.39,6.41,0.57,2,0],[7.43,9.44,0.57,2,0],[10.46,12.47,0.57,2,0]],
    depth: 0.41,
    bands: [3.96,12.97],
    sill: true,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "mauritskade-103-amsterdam",
  name: "Mauritskade 103",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 1 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_12-26-58_00753/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_003688/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_003682/equirectangular/panorama_4000.jpg"],
});
