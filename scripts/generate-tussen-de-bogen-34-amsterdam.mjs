// Tussen de Bogen 34 in Amsterdam. RD-assen, lokale meters.
// AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167825",
  origin: [120948.69,488599.54],
  groundHeight: 44.275,
  groundSamplePoints: [[3.034,3.342],[0.415,5.777],[5.652,0.908],[3.749,4.111]],
  groundNapM: 1.285,
  source: "AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCapabilities",
  attribution: "AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.",
  sourceNote: "Bebouwde ruimte onder het spoorviaduct. Actuele BAG-contour op het PDOK-maaiveld, bovenzijde op de lokale helling van het spoor uit AHN. Het spoor en de bovenleiding zijn buiten het pandmodel gehouden.",
  deck: "rail",
  heightCheck: {"samples":233,"delta":[0.02,0.03,0.04],"roofFraction":1.0,"measured":6.03,"model":6.03},
  courts: 0,
  parts: [
  {
    vertices: [
      [-7.345,2.499,4.764],
      [3.143,-7.223,4.7125],
      [7.352,-2.515,4.7201],
      [7.352,-2.515,-0.55],
      [3.143,-7.223,-0.55],
      [-7.345,2.499,-0.55],
      [-3.123,7.222,4.7717],
      [-3.123,7.222,-0.55],
    ],
    faces: [
      [0,1,2],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [3,4,5],
      [3,5,7],
      [6,0,2],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.352,-2.515],[-3.123,7.222]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,4.05,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.69,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-34-amsterdam",
  name: "Tussen de Bogen 34",
  description: "De gevel aan de waterzijde is circa 14,3 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000221/equirectangular/panorama_4000.jpg"],
});
