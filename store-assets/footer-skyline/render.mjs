// Draws public/izmir-skyline.svg, the skyline at the bottom of the site footer.
// It began as the Google Play header (../google-play-developer/source/header.html) and is wider, with more of the
// city's landmarks. Every landmark is drawn from photographs. Left to right: Asansör, the Agora of Smyrna under
// Kadifekale, the Atatürk Mask in Buca, Alsancak station, the Republic Tree on Gündoğdu square, the Konak clock tower,
// the column of the Temple of Artemis with its stork, the Library of Celsus, Konak Pier, the Balçova cable car,
// the Bayraklı towers, the Alaçatı windmills and the flamingos of the Gediz delta.
// Run: node store-assets/footer-skyline/render.mjs
import { writeFileSync } from "node:fs";

const W = 2400, TOP = 360, BOTTOM = 930; // Footer.tsx uses this ratio: (930 - 360) / 2400 = 23.75vw
const Q=860, G=Q-8; // waterline and quay level
const UP=85; // the land is drawn for Q and then lifted by UP
const QUAY=2075; // the quay ends here and the delta begins
const ink="#1c2f6e", deep="#4a5f97", sky="#eceff3", hill="#dbe1ec", far="#c3ccdf", mid="#a3b0cd", near="#7486b3", white="#fcfcfb";
const R=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const P=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const L=(d,s,w,o="")=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" ${o}/>`;
const at=(x,y,k,s)=>`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
const wins=(x,y,w,h,c,r,f,ww,wh)=>{let o="";for(let i=0;i<c;i++)for(let j=0;j<r;j++)o+=R((x+w/c*(i+.5)-ww/2).toFixed(1),(y+h/r*(j+.5)-wh/2).toFixed(1),ww,wh,f);return o};
let g="";

g+=`<g transform="translate(0 ${-UP})">`;
// hills around the gulf
g+=P(`M0 ${Q}V744C90 734 170 728 270 718S470 706 560 716S800 776 960 780S1360 752 1540 738S1740 634 1860 632S2010 700 2090 708S2230 676 2290 678S2370 690 ${W} 698V${Q}Z`,hill);

// Balçova cable car up the right hill
g+=L("M1590 722Q1716 692 1838 612",mid,2.6)+R(1822,606,46,30,mid)+P("M1816 608L1845 592L1874 608Z",mid)+L("M1690 780V678M1680 680H1700",mid,4);
for(const [x,y] of[[1628,704],[1752,662]])g+=L(`M${x} ${y}v13`,mid,2.6)+`<rect x="${x-14}" y="${y+12}" width="28" height="23" rx="6" fill="${near}"/>`+R(x-9,y+17,7.5,8,sky)+R(x+1.5,y+17,7.5,8,sky);

// Kadifekale: houses climbing the slope, the long wall and its round towers, the flag
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const top=x=>x<560?722+Math.pow((x-400)/160,2)*8:732+(x-560)*.2;
for(let row=0;row<4;row++)for(let x=236;x<860;x+=26){const w=16+rnd()*12,h=13+rnd()*11,y=top(x)+20+row*24+rnd()*8;
  if(y<Q-70)g+=R(x.toFixed(1),(y-h).toFixed(1),w.toFixed(1),(h+10).toFixed(1),row%2?far:"#cdd5e4")+R((x+w/2-1.5).toFixed(1),(y-h+5).toFixed(1),3,4,sky)}
g+=`<g transform="translate(0 42)">`;
let w="M300 690V660";for(let x=300;x<520;x+=11)w+="h6v-6h5v6";g+=P(w+"V692Z",mid);
for(const [x,h] of[[290,44],[352,38],[424,50],[506,42]]){g+=R(x,694-h,24,h,mid);for(let i=0;i<3;i++)g+=R(x+i*9.5,688-h,5,7,mid)}
g+=L("M436 646V604",mid,3)+P("M437 604H467V623H437Z",mid);
g+="</g>";

// Bayraklı: the Folkart twins and the towers beside them
const folk=(x,f)=>P(`M${x} ${Q}C${x+7} ${Q-90} ${x+7} ${Q-170} ${x} ${Q-262}L${x+46} ${Q-274}C${x+39} ${Q-170} ${x+39} ${Q-90} ${x+46} ${Q}Z`,f)+wins(x+8,Q-250,30,240,3,20,sky,5,5);
g+=P(`M1886 ${Q}V${Q-176}L1918 ${Q-192}V${Q}Z`,far)+wins(1888,Q-166,28,156,3,13,sky,4,5);
g+=folk(1930,mid)+folk(1998,mid)+R(2052,Q-118,44,118,far)+wins(2054,Q-110,42,100,4,8,sky,5,5);

// Asansor: brick tower on the cliff, balcony bridge, low domed cap
g+=`<g transform="translate(0 ${Q}) scale(.68) translate(0 ${-Q})">`;
g+=P(`M0 ${Q}V690L58 684L96 706L112 760L122 ${Q}Z`,mid)+R(0,640,44,50,mid)+R(44,654,34,34,mid)+wins(2,648,40,38,3,2,sky,6,9)+wins(47,660,28,22,2,1,sky,6,9);
g+=P(`M150 ${Q}L158 676H206L214 ${Q}Z`,near)+R(156,622,52,56,near)+R(150,616,64,8,near)+P("M154 616C156 600 170 592 182 590C194 592 208 600 210 616Z",near)+L("M182 590V570",near,3);
g+=R(70,674,156,8,near)+R(70,656,156,4,near);for(let x=72;x<226;x+=9)g+=R(x,656,3,20,near);
g+=P("M176 652v-12a6 6 0 0 1 12 0v12Z",sky);for(const y of[708,744,780,816])g+=R(170,y,7,13,sky)+R(187,y,7,13,sky);
g+="</g>";

// Agora of Smyrna: the row of Corinthian columns on the vaults of the basement, one pair still under its beam
{let c="";const n=9,step=25;
 c+=R(0,-46,n*step+8,6,near)+P(`M0 0V-42H${n*step+8}V0Z`,near);
 for(let i=0;i<5;i++){const x=10+i*46;c+=P(`M${x} 0V-14A15 18 0 0 1 ${x+30} -14V0Z`,i%2?far:sky)}
 for(let i=0;i<n;i++){const x=12+i*step,t=-118;c+=R(x-6,-51,12,6,near)+P(`M${x-4} -50L${x-3.2} ${t}H${x+3.2}L${x+4} -50Z`,near)+P(`M${x-3.5} ${t+2}L${x-7} ${t-10}H${x+7}L${x+3.500} ${t+2}Z`,near)}
 c+=R(12+6*step-8,-136,step+16,8,near);
 g+=at(172,G,1,c);}

// Kordon: apartment blocks with long balconies
const flat=(x,w,h)=>{let o=R(x,Q-h,w,h,near);for(let y=Q-h+10;y<Q-28;y+=19)o+=wins(x+4,y,w-8,10,Math.round(w/16),1,sky,8,9)+R(x-3,y+11,w+6,2.5,near);return o+R(x+w*.3,Q-h-8,w*.25,8,near)};
[[418,56,112],[480,66,90],[552,56,118]].forEach(a=>g+=flat(...a));

// Atatürk Mask, Buca: the 42 m head in the rock above Yeşildere. Drawn in the pixels of the reference photograph.
{const rock="M250 470L262 436L330 402L440 330L470 200L470 100L500 84L545 68L600 72L652 92L690 130L716 178L762 192L787 236L772 272L806 300L850 336L905 372L980 420L1040 470Z";
 const head="M425 124L437 99Q470 82 520 85Q566 96 584 130L592 184Q590 214 584 236L560 262L548 300L520 330Q492 350 462 347Q438 342 428 322L419 300L415 289L419 281L412 270L413 256L401 240L404 222L392 200L397 180L407 150Z";
 let c=P(rock,mid)+P("M600 72L652 92L690 130L716 178L762 192L787 236L772 272L730 262L700 214L672 168L640 130Z",far)+P("M640 300L700 330L760 340L806 372L850 440L700 470L650 400Z",far)
  +L("M640 150L662 214L650 280M616 330L660 372L676 430",near,6);
 // shoulders, shirt and tie
 c+=P("M432 338L340 398L318 470H640L618 352L552 304Z",near)+P("M436 330L428 372L452 392L466 372L496 384L520 330Z",far)+P("M452 380L484 376L492 400L500 470H434L446 400Z",deep)+L("M428 374L412 470M504 384L522 470",deep,5);
 // the head, then the planes that lie in shadow
 c+=P("M430 316Q440 344 470 348Q510 344 548 298L556 306L500 372L466 366L432 340Z",deep)+P(head,near);
 c+=P("M407 150L425 124L436 112Q486 106 520 124Q538 140 540 168Q500 158 470 170L440 184L424 178L399 182Z",mid); // forehead, in the light
 c+=P("M425 124L437 99Q470 82 520 85Q566 96 584 130L592 184L578 180Q562 184 557 214L546 206Q550 176 538 156Q530 128 506 116Q474 104 425 124Z",deep); // hair, combed back
 c+=P("M557 204Q562 182 578 184Q590 196 584 228Q576 252 562 258Q553 238 557 204Z",mid)+P("M565 206Q572 197 577 206Q578 226 567 238Q561 226 565 206Z",deep);
 c+=P("M394 193Q408 186 423 193L424 201Q408 196 394 202Z",deep)+P("M440 194Q468 176 504 189L506 197Q472 188 441 204Z",deep); // brows
 c+=P("M401 209Q411 203 421 210L419 216Q410 219 403 217Z",deep)+P("M448 212Q466 202 486 211Q470 221 451 217Z",deep); // eyes
 c+=P("M424 196L438 199L441 226L449 250L436 260H414L413 251L423 228Z",mid)+P("M414 260H436L449 250L452 262L438 268L418 268Z",deep); // nose
 c+=P("M416 287L440 281L474 285L446 291L419 292Z",deep)+P("M428 304L454 302L446 310H432Z",deep)+L("M458 256Q474 266 482 282",deep,3); // mouth
 g+=at(462,G-470*.6,.6,c);
 g+=P(`M600 ${G}V826L640 812L690 822L752 808L812 818L880 806L960 822L1020 ${G}Z`,far);}

// Alsancak station: the stone clock tower and the porch beside it
{let c=R(46,-62,72,62,near)+P("M42 -62L56 -76H118V-62Z",near)+wins(50,-54,64,20,4,1,sky,7,13)+wins(50,-24,64,24,3,1,sky,11,18);
 c+=R(0,-74,46,74,near)+R(-4,-78,54,5,near)+R(3,-134,40,56,near)+P("M-2 -134H48V-139H42Q34 -151 23 -151Q12 -151 4 -139H-2Z",near)+L("M23 -151V-166",near,2.2)+`<circle cx="23" cy="-161" r="2.8" fill="${near}"/>`;
 c+=`<circle cx="23" cy="-116" r="12" fill="${sky}"/>`+L("M23 -116V-124M23 -116L29 -113",ink,2)+R(19,-96,8,13,sky)+R(19,-62,8,16,sky)+R(17,-28,12,28,sky);
 g+=at(868,G,.98,c);}

// Konak pier: the ferry terminal with its tall sloped roof
g+=at(108,0,1,R(1612,Q-46,150,46,near)+wins(1616,Q-38,142,20,11,1,sky,8,13)+P(`M1602 ${Q-46}L1620 ${Q-62}H1754L1772 ${Q-46}Z`,near)+P(`M1652 ${Q-62}L1668 ${Q-108}H1706L1722 ${Q-62}Z`,near)+R(1664,Q-114,46,8,near));

// Ephesus: the two-storey front of the Library of Celsus
{let c=R(-94,-8,188,8,near)+R(-88,-15,176,8,near)+R(-80,-78,160,64,mid)+R(-76,-138,152,56,mid);
 for(const [x,w,h] of[[0,20,42],[-40,14,34],[40,14,34]])c+=R(x-w/2,-15-h,w,h,sky);
 for(const x of[-40,0,40])c+=R(x-6,-122,12,24,sky);
 for(const x of[-78,-59,-26,-15,9.5,20.5,53.500,72.500])c+=R(x,-72,5.500,58,near)+R(x-1.5,-74,8.500,4,near)+R(x-1.5,-17,8.500,4,near);
 for(const x of[-84,-32,3.500+0,48])c+=R(x,-82,x===-32||x===3.5?30:36,9,near);
 c+=R(-82,-80,164,4,near);
 for(const x of[-68,-46,-24,18.5,40.500,62.500])c+=R(x,-130,5.500,50,near)+R(x-1.5,-132,8.500,4,near);
 c+=R(-74,-138,40,7,near)+R(-30,-138,60,7,near)+R(34,-138,40,7,near)+P("M-32 -138L0 -158L32 -138Z",near)+P("M-74 -138Q-54 -160 -34 -138ZM34 -138Q54 -160 74 -138Z",near);
 g+=at(1600,G,.98,c);}

// Temple of Artemis: the one column put back up, drum on drum, and the stork that nests on it
{const c=[[0,17],[1,16.5],[-1,16.5],[.5,16],[-.5,16],[1,15.5],[0,15.5],[-1,15],[.5,15]];let o=R(-15,-8,30,8,near)+R(-12,-14,24,7,near);
 c.forEach(([dx,w],i)=>o+=R(dx-w/2,-30-i*16.5,w,15.5,near));
 o+=R(-10,-168,20,6,near)+P("M-17 -178Q0 -171 17 -178L12 -167H-12Z",ink);
 o+=P("M-9 -192Q-4 -201 7 -199L18 -193L10 -189Q0 -185 -9 -192Z",white)+P("M4 -199L20 -192L9 -189Z",ink)+L("M-7 -194Q-12 -201 -10 -208",white,3.4)+`<circle cx="-10" cy="-209" r="3" fill="${white}"/>`+L("M-12 -208L-22 -204",ink,1.8)+L("M0 -188V-176M4 -188V-176",ink,1.5);
 g+=at(1478,G,.9,o);}

// Alaçatı windmills on their hill: stone drums, low cones, twelve bare poles tied by a rope
g+=P(`M2090 ${Q}V812Q2150 748 2230 742T${W} 726V${Q}Z`,far);
const mill=(x,y,k,r)=>{let a="",rim="";for(let i=0;i<12;i++){const t=(i*30+r)*Math.PI/180,X=(Math.cos(t)*47).toFixed(1),Y=(Math.sin(t)*47).toFixed(1);a+=`M0 0L${X} ${Y}`;rim+=(i?"L":"M")+X+" "+Y}
 return at(x,y,k,P("M-25 0L-22 -70H22L25 0Z",near)+P("M-28 -68L-3 -92H3L28 -68Z",ink)+R(-5,-17,10,17,sky)+R(9,-52,6,8,sky)+`<g transform="translate(-9 -76)">`+L(a,ink,2)+L(rim+"Z",ink,.9)+`<circle r="4" fill="${ink}"/></g>`)};
g+=mill(2168,768,.8,8)+mill(2256,750,.92,20)+mill(2348,744,1.04,3);

g+=R(0,G,QUAY,10,ink);

// date palms
const palm=(x,h,k=1)=>{let f="";const n=17;
  for(let i=0;i<n;i++){const t=-208+i*(236/(n-1)),a=t*Math.PI/180,len=64-8*Math.abs(Math.sin(a))+(i%2?0:-9),drop=8+14*Math.abs(Math.cos(a));
    const ex=Math.cos(a)*len,ey=Math.sin(a)*len+drop,cx=Math.cos(a)*len*.55,cy=Math.sin(a)*len*.95-4;
    const pt=u=>[2*u*(1-u)*cx+u*u*ex,2*u*(1-u)*cy+u*u*ey];let up="",dn="";
    for(let j=1;j<=7;j++){const u=j/8,[px,py]=pt(u),[qx,qy]=pt(u+.1),dx=qx-px,dy=qy-py,m=Math.hypot(dx,dy)||1,w=8.5*Math.sin(Math.PI*Math.pow(u,.8));
      const nx=-dy/m,ny=dx/m,fx=dx/m*8,fy=dy/m*8;up+=`L${(px+nx*2).toFixed(1)} ${(py+ny*2).toFixed(1)}L${(px+nx*w+fx).toFixed(1)} ${(py+ny*w+fy).toFixed(1)}`;dn=`L${(px-nx*w+fx).toFixed(1)} ${(py-ny*w+fy).toFixed(1)}L${(px-nx*2).toFixed(1)} ${(py-ny*2).toFixed(1)}`+dn}
    f+=`<path d="M0 0${up}L${ex.toFixed(1)} ${ey.toFixed(1)}${dn}Z"/>`}
  return at(x,G-h,k,`<g fill="${ink}">${f}<ellipse cy="6" rx="8" ry="12"/><path d="M-4.500 4L-6.500 ${h/k-6}L-9 ${h/k}H9L6.500 ${h/k-6}L4.500 4Z"/></g>`)};
[[452,72,.54],[596,66,.5],[1162,132,.78],[1868,72,.55],[2010,80,.6]].forEach(a=>g+=palm(...a));
g+=palm(1408,112,.7);

// Republic Tree, Gündoğdu square: riders bursting out of the bronze crown of a marble pillar, Atatürk at the top
{const horse=`<path d="M-26 -2Q-20 -11 -6 -10L8 -11Q14 -18 21 -22L23 -26L26 -22L35 -13L32 -10L24 -13Q20 -5 14 0Q20 4 28 2L30 5Q20 9 10 4L-8 4Q-16 7 -24 13L-34 14L-24 7Q-28 4 -27 1Q-34 -1 -42 5Q-37 -5 -26 -2Z"/>`;
 const rider=`<path d="M-5 -9L-3 -24Q0 -29 4 -26L6 -20L14 -17L13 -14L4 -15L5 -8L9 0L5 2L0 -7Z"/><circle cx="3" cy="-31" r="4"/>`;
 const lead=`<path d="M-5 -9L-4 -25Q0 -30 4 -27L25 -36L26 -33L6 -20L5 -8L9 0L5 2L0 -7Z"/><circle cx="2" cy="-32" r="4.2"/>`;
 const H=(x,y,k,r,who)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${-k} ${k})">${horse}${who}</g>`;
 let c=P("M-20 0V-10H20V0ZM-17 -10L-15 -52H15L17 -10ZM-18 -52V-57H18V-52ZM-15 -57L-14 -94H14L15 -57ZM-16 -94V-98H16V-94ZM-13 -98L-11 -142H11L13 -98Z",white)
  +P("M4 -10L3 -52H15L17 -10ZM3 -57V-94H14L15 -57ZM3 -98L2 -142H11L13 -98Z",far)+L("M-10 -16V-46M-4 -16V-46M-9 -62V-88M-3 -62V-88",mid,2.4);
 c+=`<g fill="${ink}"><path d="M-14 -140L-34 -146L-28 -150L-50 -154L-34 -161L-16 -166L-24 -174L0 -178L-6 -186L10 -190L4 -202L26 -206L50 -200L58 -192L46 -190L84 -184L92 -180L90 -174L56 -172L74 -166L72 -160L44 -159L52 -152L28 -150L34 -145L12 -139Z"/>`
  +H(-60,-158,.62,-8,"")+H(-42,-172,.66,-10,rider)+H(-76,-170,.6,-12,rider)+H(-22,-190,.7,-10,rider)+H(8,-186,.72,-4,rider)+H(16,-212,.86,-8,lead)+"</g>";
 g+=at(1036,G,1.08,c);}

// Konak clock tower, proportions taken from photographs: cross-shaped fountain base with small domes,
// open colonnade, tall slim shaft, clock block, open lantern, crenellated crown on every tier.
const hole=(x,y,w,h)=>{const a=w/2;return `<path d="M${x-a*.82} ${y}V${y-h+w*.95}C${x-a*1.25} ${y-h+w*.6} ${x-a*.7} ${y-h+w*.12} ${x} ${y-h}C${x+a*.7} ${y-h+w*.12} ${x+a*1.25} ${y-h+w*.6} ${x+a*.82} ${y-h+w*.95}V${y}Z"/>`};
const B=(x1,x2,y1,y2)=>`<rect x="${x1}" y="${-y2}" width="${x2-x1}" height="${y2-y1}"/>`;
const crown=(hw,y,n,s=1)=>{let o="";for(let i=0;i<n;i++){const x=-hw+2*hw*i/(n-1);o+=`<path d="M${x-3.4*s} ${-y+1}V${-y-4*s}Q${x-4.6*s} ${-y-8*s} ${x} ${-y-11*s}Q${x+4.6*s} ${-y-8*s} ${x+3.4*s} ${-y-4*s}V${-y+1}Z"/>`}return o};
let solid=`<path d="M-160 0V-9H-148V-17H-136V-25H-124V-33H124V-25H136V-17H148V-9H160V0Z"/>`
  +B(-52,52,32,150)+B(-106,-50,32,150)+B(50,106,32,150)
  +B(-109,-94,98,104)+B(94,109,98,104)+B(-109,-94,50,57)+B(94,109,50,57)
  +B(-114,114,148,156)+crown(111,155,19,.8)
  +`<path d="M-104 -154C-104 -172 -92 -179 -82 -182C-72 -179 -60 -172 -60 -154ZM104 -154C104 -172 92 -179 82 -182C72 -179 60 -172 60 -154Z"/>`+B(-83.3,-80.7,180,194)+B(80.7,83.3,180,194)
  +B(-76,76,152,176)+B(-72,72,174,262)+B(-78,78,260,268)+crown(75,267,17,.8)
  +B(-33,33,260,422)+B(-36,36,330,335)+`<path d="M-33 -414L-40 -434H40L33 -414Z"/>`+B(-40,40,432,484)+B(-45,45,482,489)+crown(42,488,9,.75)
  +B(-23,23,488,534)+B(-27,27,532,538)+`<path d="M-24 -536C-24 -552 -10 -559 0 -564C10 -559 24 -552 24 -536Z"/>`+B(-1.5,1.5,560,588)+`<circle cy="-571" r="3.6"/>`;
let cut=hole(0,-32,36,92)+hole(-76,-52,37,82)+hole(76,-52,37,82);
for(let i=-3;i<=3;i++)cut+=hole(i*19.6,-181,14,68);
for(let i=-1;i<=1;i++)cut+=hole(i*14,-493,9,34);
cut+=hole(0,-344,13,36)+`<circle cy="-458" r="17"/>`;
let fine=`<path d="M-114 -152H114M-78 -264H78M-45 -485.500H45" stroke="${sky}" stroke-width="1.5" opacity=".5"/>`;
fine+=`<circle cy="-458" r="14" fill="none" stroke="${ink}" stroke-width="1.8"/><path d="M0 -458V-468M0 -458L-6.5 -463" stroke="${ink}" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;
g+=`<defs><mask id="tw" maskUnits="userSpaceOnUse" x="-170" y="-600" width="340" height="610"><g fill="#fff">${solid}</g><g fill="#000">${cut}</g></mask></defs>`;
g+=at(1286,G,.67,`<rect x="-170" y="-600" width="340" height="610" fill="${ink}" mask="url(#tw)"/>${fine}`);

// sea; the crests repeat the wave of the postmark
const crest=(y,a,l,x0)=>{let d=`M${x0} ${y}q${l/4} ${-a} ${l/2} 0`;for(let x=x0+l/2;x<W+l;x+=l/2)d+=`t${l/2} 0`;return d+`V1000H${x0}Z`};
g+="</g>";
g+=R(0,Q-UP+2,W,240,"#a4b1cf");
for(const [x,y,n] of[[60,796,4],[330,812,3],[470,794,3],[930,812,4],[1300,796,4],[1640,812,4],[1820,794,3]])g+=L(`M${x} ${y}q9 -6 18 0${"t18 0".repeat(n)}`,sky,3.5,'opacity=".85"');

// the old white gulf ferry, bow to the right
g+=at(690,826,.86,P("M-122 -34C-60 -30 40 -30 136 -46C130 -26 122 -12 112 2H-108C-118 -8 -122 -20 -122 -34Z","#fcfcfb")+P("M-117 -14H122Q117 -6 112 2H-108Q-114 -6 -117 -14Z",ink)
  +P("M-110 -33V-56H92V-40Q0 -31 -110 -33Z","#fcfcfb")+R(-114,-59,212,4,ink)+R(-84,-80,140,22,"#fcfcfb")+R(-90,-83,154,4,ink)+R(22,-98,32,16,"#fcfcfb")+R(18,-101,40,4,ink)
  +wins(-106,-53,192,14,14,1,ink,7,9)+wins(-80,-77,96,14,8,1,ink,7,8)+wins(24,-96,28,12,3,1,ink,6,7)
  +P("M-34 -83L-30 -114H-8L-6 -83Z",ink)+P("M-31.2 -105L-30.4 -111H-7.8L-7.4 -105Z","#c23a2b")+L("M70 -59V-124",ink,1.8)+L("M-112 -59V-78",ink,2)+P("M-112 -78H-130V-67H-112Z","#c23a2b"));
// a sailing boat in the distance
g+=at(1960,812,.78,P("M-30 -8H34L24 4H-20Z",ink)+P("M2 -14V-86L34 -14Z",white)+P("M-3 -14V-74L-26 -14Z",white)+L("M0 -8V-90",ink,2.4));

// Gediz delta: a low sandbank, reeds and flamingos wading in the shallows
g+=P(`M2052 778Q2120 764 2200 768T${W} 764V784Q2300 790 2200 784T2052 778Z`,hill);
for(const [x,h] of[[2098,26],[2106,34],[2114,24],[2372,30],[2380,38],[2389,27]])g+=L(`M${x} 776q-1 ${-h/2} 3 ${-h}`,near,2)+`<ellipse cx="${x+3}" cy="${776-h}" rx="2.2" ry="6" fill="${near}"/>`;
const flamingo=(x,y,k,feed)=>at(x,y,Math.abs(k)+` ${Math.abs(k)}) scale(${Math.sign(k)} 1`,
 L("M-2 -44L-3 0M5 -44L6 -23L2 0",ink,2)
 +(feed?L("M14 -53C30 -54 26 -26 32 -14",white,5)+`<ellipse cx="33" cy="-12" rx="4.600" ry="4"  fill="${white}"/>`+P("M31 -10L36 -9L30 0L28 -4Z",ink)
       :L("M14 -53C34 -54 10 -78 22 -90",white,5)+`<ellipse cx="24" cy="-91" rx="5" ry="4.200" fill="${white}"/>`+P("M27 -94L34 -88L31 -81L28 -87Z",ink))
 +P("M-26 -46Q-14 -62 6 -60Q18 -58 18 -51Q14 -40 -2 -40Q-14 -40 -26 -46Z",white)+P("M-26 -46Q-12 -54 4 -52Q-4 -42 -14 -42Z",mid));
g+=flamingo(2150,798,.86,0)+flamingo(2204,804,.94,1)+flamingo(2286,800,-.9,0)+flamingo(2334,806,-.8,1);

g+=P(crest(838,12,150,-40),"#6377a9")+P(crest(872,14,190,-110),"#3a4d88")+P(crest(908,16,230,-60),ink);

// gulls
const gull=(x,y,k,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><path d="M-46 -12C-34 -24 -16 -22 -4 -5C0 -8 6 -8 10 -4C20 -22 36 -28 50 -20C36 -18 24 -8 15 5C10 12 -2 13 -9 7C-16 -8 -30 -15 -46 -12Z" fill="#fcfcfb" stroke="${ink}" stroke-width="${2.6/k}" stroke-linejoin="round"/><path d="M-46 -12C-41 -17 -36 -19 -30 -19.500L-34 -14ZM50 -20C45 -23 40 -24 35 -23L40 -18Z" fill="${ink}"/></g>`;
g+=gull(1130,470,.56,-6)+gull(1190,520,.44,6)+gull(1390,520,.5,8)+gull(1700,520,.6,-6)+gull(1590,566,.46,6)+gull(2140,560,.5,-4);

// One path per run of same-coloured rectangles keeps the file small.
const body = g.replace(/(?:<rect x="[^"]+" y="[^"]+" width="[^"]+" height="[^"]+" fill="([^"]+)"\/>)(?:<rect x="[^"]+" y="[^"]+" width="[^"]+" height="[^"]+" fill="\1"\/>)+/g, (run, fill) =>
  `<path fill="${fill}" d="${[...run.matchAll(/x="([^"]+)" y="([^"]+)" width="([^"]+)" height="([^"]+)"/g)].map(([, x, y, w, h]) => `M${+x} ${+y}h${+w}v${+h}h${-w}z`).join("")}"/>`);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${BOTTOM - TOP}" viewBox="0 ${TOP} ${W} ${BOTTOM - TOP}">${body}</svg>\n`;
writeFileSync(new URL("../../public/izmir-skyline.svg", import.meta.url), svg);
console.log(`izmir-skyline.svg ${(svg.length / 1024).toFixed(1)} KB`);
