// Pand 12170621 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012170621",
  origin: [122348.99,487235.26],
  groundHeight: 44.949,
  groundSamplePoints: [[2.645,2.443],[3.328,3.241],[2.374,2.674],[3.057,3.472]],
  groundNapM: 1.959,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122343,487230,122355,487241&WIDTH=24&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-1.025,-0.225,1.76],
      [-1.39,0.085,1.76],
      [-2.12,-0.775,1.76],
      [-2.12,-0.775,-0.55],
      [-1.39,0.085,-0.55],
      [-1.025,-0.225,-0.55],
      [-0.67,-2.01,1.76],
      [-0.67,-2.01,-0.55],
      [2.04,1.185,1.76],
      [2.04,1.185,-0.55],
      [0.955,2.11,1.76],
      [0.955,2.11,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [6,8,0],
      [5,9,7],
      [10,0,8],
      [9,5,11],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,9,6],
      [6,9,8],
      [9,11,8],
      [8,11,10],
      [11,5,10],
      [10,5,0],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12170621-amsterdam", "Pand 12170621 (Amsterdam)", "Pand 12170621 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"]);
