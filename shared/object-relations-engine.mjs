// Original teaching mechanics, deliberately not clinical or quantitative psychological models.
export const STAGES = 4;
export const BION_COUNTS = Object.freeze([8, 12, 6]);
export const BION_RESPONSES = Object.freeze([
  Object.freeze({ fraction: .75, keep: .75 }),
  Object.freeze({ fraction: .25, keep: .50 }),
  Object.freeze({ fraction: 0, keep: .25 }),
]);
export const WINNICOTT_RESPONSES = Object.freeze([
  Object.freeze({ span: 112, offset: 0 }),
  Object.freeze({ span: 44, offset: 50 }),
  Object.freeze({ span: 10, offset: -40 }),
]);
const index=(value,length)=>Number.isInteger(value)&&value>=0&&value<length?value:0;
export function bionModel(scene, response, stage) {
  const n=BION_COUNTS[index(scene,3)], s=index(stage,4), r=BION_RESPONSES[index(response,3)];
  const transformed=s>=2?Math.floor(n*r.fraction):0;
  const returned=s===3?Math.floor((n-transformed)*(1-r.keep)):0;
  return Object.freeze({n,stage:s,alpha:transformed,beta:n-transformed-returned,returned});
}
export function winnicottModel(scene,response,stage) {
  const s=index(stage,4), r=WINNICOTT_RESPONSES[index(response,3)];
  // Width and displacement are coordinates in the designed SVG, not estimates of mental states.
  const width=s===0?34:s===1?Math.round(r.span*.70):r.span;
  const objectX=s===0?238:s===1?320+r.offset*.5:s===2?370+r.offset:400+r.offset;
  return Object.freeze({stage:s,scene:index(scene,3),width,objectX,offset:r.offset});
}
