// Pand 12173245 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012173245",
  origin: [120589.7,488270.67],
  groundHeight: 43.599,
  groundSamplePoints: [[0.651,-2.82],[0.148,-2.936],[1.155,-2.704],[0.888,-3.843]],
  groundNapM: 0.609,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120585,488265,120595,488276&WIDTH=20&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [0.65,1.745,1.783],
      [-1.355,1.275,1.783],
      [1.355,-1.27,1.783],
      [1.355,-1.27,-0.55],
      [-1.355,1.275,-0.55],
      [0.65,1.745,-0.55],
      [-0.66,-1.735,1.783],
      [-0.66,-1.735,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [3,5,2],
      [2,5,0],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [6,3,2],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12173245-amsterdam", "Pand 12173245 (Amsterdam)", "Pand 12173245 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"]);
