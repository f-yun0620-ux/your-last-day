
const $=id=>document.getElementById(id);
const R={
 f:["Fellowship","You treasure the time you spend together. With friends beside you, even an ordinary day glows."],
 k:["Kindred","The softest corner of your heart belongs to family. More than a thrilling itinerary, you care about who sits beside you."],
 c:["Cousin","You are the mood-maker: lively, playful and warm, turning any day into a small celebration."],
 d:["Good-Deeds","You lean toward spending your time on what truly matters, and you feel steady and at peace afterwards."],
 g:["Goods","You believe treating yourself well is the plainest way to honor your life. Good food, quality and comfort are where your joy comes from."],
 b:["Beauty","You are sensitive to scenes, moods and small details, always hoping to keep a beautiful moment a little longer."],
 s:["Strength","You trust your body to remember everything. Sweat, challenge and breakthrough make you feel truly alive."],
 n:["Knowledge","You look inward, think and sort things through. Quiet moments are when you gain the most."]
};
const TD={"08:00":"8:00 AM","10:00":"10:00 AM","11:00":"11:00 AM","13:00":"1:00 PM","15:00":"3:00 PM","17:00":"5:00 PM","19:00":"7:00 PM","21:00":"9:00 PM","23:30":"11:30 PM","23:50":"11:50 PM","24:00":"12:00 AM"};
const SL=[["13:00","What’s for lunch?","Goods",""],["15:00","What do you want to do?","Beauty",""],["17:00","What do you want to do?","Strength",""],["19:00","What’s for dinner?","Goods",""],["21:00","Nightlife","","Doing something meaningful with friends / Eating, drinking, and having fun"],["23:30","Half an hour left; everyone has returned to their lodging.","Knowledge",""],["23:50","Ten minutes left.","",""]];
const KN="Picking up your phone and mindlessly scrolling short videos|w;Writing a letter to your past self|n";
const QU="Finding a quiet place to sort out your feelings|n";
const FS="Hugging your favorite plushie and taking a photo with it|w;Looking up at the starry sky and reflecting on your biggest life regret|w";
const FF="Calling a friend to confess a long-buried secret|w;Talking with a friend about memories you never want to forget|w";
const LO="Step into a brightly decorated restaurant|g;Grab a local snack from a park food truck|w";
const SC={
 B:["An ocean-view café|g;Street-vendor sausage|w","Snorkeling|w;Tanning on the beach|b","Playing an intense game of beach volleyball|s;Lying in bed at the inn scrolling on your phone|w","Eating at a seaside seafood stall|g;Strolling through a nearby night market|w","Walking in the sea breeze|m;Setting off fireworks|c",KN,FS],
 F:["A five-star hotel buffet enjoying peak luxury|g;Local mountain cuisine experiencing cultural heritage|w","River tracing|w;Taking aesthetic photo-op shots at a viral spot in the forest|b","Lying in bed at the inn scrolling on your phone|w;Rock climbing|s","Enjoying high-end stone-slab barbecue|g;Having a simple bowl of instant noodles|w","Stargazing|m;Nighttime guided tour|c",KN,FS],
 M:["Explore the basement food court|w;Enjoy tea and snacks at a rooftop luxury view café|g","Walking silently in the park (focusing on inner experience and the present moment rather than whether the scene looks pretty)|n;Taking photos at a viral café|b","Playing badminton at a sports center|s;Watching an opera|n","Having a five-star hotel buffet|g;Strolling through a nearby night market|w","High-energy nightclub|c;Late-night café|m",KN,FF],
 D:["Find hidden gems in nearby alleys|w;Check in at an aesthetic viral spot|g","Playing board games|w;Taking photo-booth pictures|b","Playing volleyball at a sports center|s;Attending a piano recital|n","Having a refined, upscale Western meal|g;A simple street-stall dinner|w","Playing board games|m;Bar hopping (“alcohol road trip”)|c",KN,FF],
 H:["Order delivery without worrying about the cost|g;Cook with ingredients on hand|w","Putting together a nice outfit in your room|b;Doing a big family spring cleaning together|w","Playing Ring Fit Adventure on Switch|s;Playing Animal Crossing|w","Dining at a Michelin restaurant|g;Tasting your family’s signature home-cooked dishes|k","Walking in a nearby park with family|m;Admiring city lights at night|w","Eating fried chicken snacks and watching TV with family|k;"+QU,"Confessing and saying goodbye|w;Saying goodnight to your family|w"],
 N:[LO,"Experiencing hotel spa services|b;Walking along a nearby lakeside trail|w","Strength training at the hotel gym|s;Watching the sunset from an observation deck|w","Experiencing a fine hotel dinner|g;Eating simple microwave convenience-store food|w","Enjoying the night view|m;Playing mahjong|c","Eating fried chicken snacks with family|k;"+QU,"Hugging your family|w;Making up an excuse to leave|w"],
 I:[LO,"Visiting a famous museum|n;Taking aesthetic photo-op shots at a viral spot|b","Riding a bicycle|s;Resting back at the hotel|w","Cooking for yourselves using ingredients bought at a supermarket|w;Experiencing a fine hotel dinner|g","Admiring a foreign city’s night view|m;Experiencing a vintage bar abroad|c","Eating a bucket of fried chicken with family|k;"+QU,"Changing into tomorrow’s OOTD to show your family|w;Making up an excuse to leave|w"]
};
const ACT={B:"Surfing|s;Beach cleanup|d",F:"Cooking by a campfire|w;Participating in forest restoration volunteer work|d",M:"Shopping|g;Watching a movie|w",D:"Baking a cake|w;Making accessories|b",H:"Playing Switch together|w;Binge-watching shows together|w",O:"Domestic trip|w;International trip|w"};
const PL={a:["The forest|F","The beach|B"],fr:["A shopping mall|M","Go do a DIY activity|D"],fa:["Stay at home|H","Go out|O"]};
const parse=s=>s.split(";").map(x=>x.split("|"));
let who,place,scene,log,tags,reflect="";

function mins(t){const[h,m]=t.split(":").map(Number);return h*60+m}
function bar(t){$("now").textContent=TD[t];const p=(mins(t)-480)/960*100;$("fill").style.width=p+"%";$("dot").style.left=p+"%";}
function show(html){$("stage").innerHTML=`<div class="scene">${html}</div>`;window.scrollTo({top:0})}
/* ---- Option artwork: soft, blurred scene per option ---- */
const pp=(x,c,k=1)=>`<circle cx="${x}" cy="42" r="${8*k}" fill="#F2D7BE"/><path d="M${x-11*k} 86 q${11*k} -${32*k} ${22*k} 0z" fill="${c}"/>`;
const GR='<path d="M0 84 Q150 54 300 84V90H0Z" fill="#CFC4A8"/>';
const ST='<g fill="#F7E7B4"><circle cx="30" cy="16" r="1.6"/><circle cx="80" cy="30" r="1.2"/><circle cx="120" cy="12" r="1.6"/><circle cx="180" cy="26" r="1.2"/><circle cx="260" cy="14" r="1.6"/><circle cx="280" cy="40" r="1.2"/></g>';
const LAMP=(c)=>`<g stroke="#8A7B5C"><path d="M50 0 V26 M110 0 V34 M170 0 V24 M230 0 V32 M280 0 V22"/></g><g fill="${c}"><circle cx="50" cy="32" r="9"/><circle cx="110" cy="42" r="10"/><circle cx="170" cy="30" r="9"/><circle cx="230" cy="40" r="10"/><circle cx="280" cy="28" r="8"/></g>`;
const SEA='<path d="M0 52 Q40 44 80 52 T160 52 T240 52 T320 52 V90 H0Z" fill="#7FB8CF"/><path d="M0 68 Q40 60 80 68 T160 68 T240 68 T320 68 V90 H0Z" fill="#5C9DB8"/>';
const TREES='<g fill="#6E9A6A"><path d="M20 82 L55 18 L90 82Z"/><path d="M110 82 L150 10 L190 82Z" fill="#5B8A5E"/><path d="M210 82 L245 22 L280 82Z"/></g><path d="M0 80H300V90H0Z" fill="#8A7B5C"/>';
const BLD='<g fill="#1E2540"><rect x="20" y="50" width="30" height="40"/><rect x="64" y="34" width="24" height="56"/><rect x="104" y="56" width="34" height="34"/><rect x="152" y="26" width="26" height="64"/><rect x="194" y="46" width="32" height="44"/><rect x="238" y="58" width="40" height="32"/></g><g fill="#F7D774"><rect x="70" y="44" width="4" height="5"/><rect x="158" y="38" width="4" height="5"/><rect x="164" y="54" width="4" height="5"/><rect x="204" y="58" width="4" height="5"/><rect x="30" y="62" width="4" height="5"/></g>';
const M={
 sea:["#BFE3F0","#F6EBD4",'<circle cx="230" cy="28" r="14" fill="#F4B76B"/>'+SEA],
 surf:["#BFE3F0","#F6EBD4",'<path d="M0 55 Q40 40 80 55 T160 55 T240 55 T320 55 V90H0Z" fill="#5C9DB8"/><ellipse cx="150" cy="46" rx="28" ry="5" fill="#F2C14E" transform="rotate(-18 150 46)"/><path d="M0 72 Q40 62 80 72 T160 72 T240 72 T320 72 V90H0Z" fill="#8CC3D6"/>'],
 beachclean:["#CDE7EE","#F6EBD4",'<circle cx="250" cy="24" r="12" fill="#F4B76B"/><path d="M0 62 Q40 54 80 62 T160 62 T240 62 T320 62V90H0Z" fill="#7FB8CF"/><path d="M0 74H300V90H0Z" fill="#EBD9A8"/><path d="M90 58 q10 -16 22 0 v22 h-22z" fill="#7FA66B"/><circle cx="190" cy="78" r="4" fill="#E4675B"/>'],
 snorkel:["#7FC4DB","#2F7FA3",'<g fill="#F2C14E"><ellipse cx="90" cy="50" rx="13" ry="6"/><path d="M101 50 l13 -7 v14z"/><ellipse cx="220" cy="64" rx="10" ry="5" fill="#E9A6A0"/></g><g fill="none" stroke="#fff" opacity=".7"><circle cx="190" cy="28" r="5"/><circle cx="204" cy="46" r="3"/><circle cx="170" cy="54" r="4"/></g><path d="M0 84 Q40 72 80 84 T160 84 T240 84 T320 84V90H0Z" fill="#E6D3A3"/>'],
 tan:["#FBE3B8","#F6EBD4",'<circle cx="250" cy="24" r="14" fill="#F4B76B"/><path d="M60 54 Q100 14 140 54Z" fill="#E4675B"/><path d="M100 54 V84" stroke="#6B4E3A" stroke-width="3"/><path d="M0 76 H300 V90 H0Z" fill="#EBD9A8"/>'],
 volley:["#CFE7F0","#F6EBD4",'<rect x="100" y="38" width="100" height="30" fill="none" stroke="#6B4E3A" stroke-dasharray="3 3"/><path d="M100 36 V80 M200 36 V80" stroke="#6B4E3A" stroke-width="3"/><circle cx="235" cy="26" r="10" fill="#fff" stroke="#6B4E3A"/><path d="M0 78H300V90H0Z" fill="#EBD9A8"/>'],
 forest:["#CFE5C8","#EFE9CF",TREES],
 fire:["#2A3350","#4A4A5E",'<g fill="#1F3B34"><path d="M10 82 L45 20 L80 82Z"/><path d="M220 82 L255 16 L290 82Z"/></g><path d="M140 82 Q128 62 145 44 Q150 60 158 52 Q168 68 152 82Z" fill="#F29E4C"/><path d="M146 82 Q142 72 150 64 Q156 74 154 82Z" fill="#F7D774"/><path d="M0 82H300V90H0Z" fill="#2B2A2A"/>'],
 sapling:["#DCEBD0","#EFE9CF",'<g stroke="#6B8E5A" stroke-width="3" fill="#7FB06B"><path d="M60 80 V58"/><circle cx="60" cy="54" r="8"/><path d="M130 80 V50"/><circle cx="130" cy="45" r="9"/><path d="M200 80 V58"/><circle cx="200" cy="54" r="8"/><path d="M262 80 V62"/><circle cx="262" cy="58" r="7"/></g><path d="M0 78H300V90H0Z" fill="#8A6F4E"/>'],
 river:["#CFE5C8","#EFE9CF",'<g fill="#6E9A6A"><path d="M0 52 L30 8 L64 52Z"/><path d="M240 52 L272 6 L300 52Z"/></g><path d="M120 0 Q150 40 96 90 H204 Q170 40 190 0Z" fill="#8CC3D6"/><circle cx="108" cy="72" r="7" fill="#9A9488"/><circle cx="188" cy="64" r="6" fill="#9A9488"/>'],
 climb:["#D9E6EE","#F3EBD8",'<path d="M140 90 L165 34 L196 10 L240 20 L262 90Z" fill="#9A8F7C"/><path d="M196 10 L186 42 M222 30 L232 62" stroke="#6B5E4C" stroke-width="2"/><circle cx="208" cy="42" r="5" fill="#E4675B"/>'],
 mall:["#E9E2D0","#F4EDDB",'<rect x="70" y="24" width="160" height="56" fill="#E4D6C0"/><g fill="#A9C7E8"><rect x="84" y="36" width="24" height="18"/><rect x="138" y="36" width="24" height="18"/><rect x="192" y="36" width="24" height="18"/></g><rect x="136" y="60" width="28" height="20" fill="#8A6F4E"/>'],
 shop:["#F6E6DE","#F6EBD4",'<rect x="90" y="36" width="46" height="44" rx="3" fill="#E9A6A0"/><path d="M102 36 q11 -20 22 0" fill="none" stroke="#B5655F" stroke-width="3"/><rect x="152" y="44" width="42" height="36" rx="3" fill="#A9C7E8"/><path d="M162 44 q11 -18 22 0" fill="none" stroke="#5F86B8" stroke-width="3"/>'],
 theater:["#8E3B46","#6E2C37",'<path d="M60 0 Q92 45 60 90 H0 V0Z" fill="#A9505B"/><path d="M240 0 Q208 45 240 90 H300 V0Z" fill="#A9505B"/><circle cx="150" cy="42" r="22" fill="#F7E7B4" opacity=".8"/>'],
 cake:["#F8E6DA","#F6EBD4",'<rect x="108" y="50" width="84" height="30" rx="4" fill="#F5D2C4"/><path d="M108 54 q10 10 21 0 t21 0 t21 0 t21 0" fill="#fff"/><rect x="148" y="34" width="4" height="16" fill="#E4675B"/><circle cx="150" cy="30" r="4" fill="#F4B76B"/>'],
 beads:["#F3EAD6","#EADFC8",'<path d="M60 46 Q130 86 200 46" fill="none" stroke="#8A7B5C"/><g><circle cx="70" cy="52" r="9" fill="#E9A6A0"/><circle cx="96" cy="60" r="9" fill="#F4C76B"/><circle cx="124" cy="64" r="9" fill="#A9C7E8"/><circle cx="152" cy="64" r="9" fill="#9BCB9A"/><circle cx="180" cy="60" r="9" fill="#E9A6A0"/><circle cx="206" cy="52" r="9" fill="#F4C76B"/></g>'],
 palette:["#F3EAD6","#EADFC8",'<ellipse cx="150" cy="54" rx="52" ry="28" fill="#E6C9A0"/><circle cx="124" cy="48" r="7" fill="#E4675B"/><circle cx="146" cy="38" r="7" fill="#F4C76B"/><circle cx="170" cy="40" r="7" fill="#6FB3E0"/><circle cx="182" cy="60" r="7" fill="#9BCB9A"/><ellipse cx="150" cy="66" rx="9" ry="6" fill="#F3EAD6"/>'],
 house:["#F6E6D0","#F4EDDB",'<path d="M100 50 L150 20 L200 50Z" fill="#C46F5E"/><rect x="110" y="50" width="80" height="30" fill="#EADFC8"/><rect x="141" y="58" width="18" height="22" fill="#8A6F4E"/><rect x="118" y="58" width="14" height="12" fill="#A9C7E8"/>'],
 game:["#E4EEF5","#F4EDDB",'<rect x="96" y="28" width="28" height="46" rx="8" fill="#6FB3E0"/><rect x="176" y="28" width="28" height="46" rx="8" fill="#E4675B"/><rect x="126" y="30" width="48" height="42" rx="3" fill="#3B3B46"/><rect x="130" y="34" width="40" height="34" fill="#CFE5F0"/>'],
 tv:["#EADFC8","#F4EDDB",'<rect x="96" y="20" width="108" height="54" rx="5" fill="#3B3B46"/><rect x="102" y="26" width="96" height="42" fill="#F7D9A6"/><path d="M130 74 L120 84 M170 74 L180 84" stroke="#3B3B46" stroke-width="3"/>'],
 train:["#CFE5F0","#F3EBD8",'<rect x="56" y="34" width="160" height="36" rx="9" fill="#E8E2D2"/><g fill="#8CC3D6"><rect x="70" y="42" width="24" height="14"/><rect x="102" y="42" width="24" height="14"/><rect x="134" y="42" width="24" height="14"/><rect x="166" y="42" width="24" height="14"/></g><path d="M0 76H300" stroke="#6B6B6B" stroke-width="3"/><path d="M230 52 H290 M236 62 H280" stroke="#fff" stroke-width="3" opacity=".7"/>'],
 plane:["#8EC5E0","#D9ECF4",'<path d="M80 52 L214 38 L232 46 L214 54Z" fill="#fff"/><path d="M150 46 L128 18 L142 18 L176 44Z M150 50 L128 78 L142 78 L174 52Z" fill="#E8E2D2"/><ellipse cx="60" cy="28" rx="28" ry="8" fill="#fff" opacity=".8"/><ellipse cx="250" cy="72" rx="30" ry="8" fill="#fff" opacity=".8"/>'],
 cup:["#F3E7D3","#EADFC8",'<path d="M118 44 H182 V64 Q182 80 150 80 Q118 80 118 64Z" fill="#F5EBDD" stroke="#8A6F4E" stroke-width="2"/><path d="M182 50 q16 0 16 11 t-16 11" fill="none" stroke="#8A6F4E" stroke-width="2"/><path d="M136 36 q-6 -8 0 -14 M152 36 q-6 -8 0 -14 M168 36 q-6 -8 0 -14" fill="none" stroke="#B9B0A0" stroke-width="2"/>'],
 stall:["#F8E3C8","#F3E7D3",'<path d="M64 40 H236 L226 18 H74Z" fill="#E4675B"/><g fill="#fff"><path d="M92 18 H110 L112 40 H94Z"/><path d="M146 18 H164 L164 40 H146Z"/><path d="M200 18 H216 L212 40 H196Z"/></g><rect x="76" y="54" width="148" height="28" fill="#C99A6B"/>'],
 fine:["#F3E1B5","#E9C98C",'<path d="M104 68 Q150 14 196 68Z" fill="#E4DFD4" stroke="#9A9488"/><rect x="94" y="68" width="112" height="7" rx="3" fill="#CFC9BB"/><circle cx="150" cy="28" r="4" fill="#9A9488"/>'],
 bowl:["#F3E7D3","#EADFC8",'<path d="M106 52 H194 Q194 80 150 80 Q106 80 106 52Z" fill="#F5EBDD" stroke="#8A6F4E" stroke-width="2"/><path d="M114 52 q9 -9 18 0 t18 0 t18 0 t18 0" fill="none" stroke="#E9B24E" stroke-width="3"/><path d="M186 18 L162 52" stroke="#8A6F4E" stroke-width="2"/><path d="M140 40 q-5 -8 0 -14" stroke="#B9B0A0" fill="none" stroke-width="2"/>'],
 pot:["#F3E7D3","#EADFC8",'<rect x="106" y="44" width="76" height="34" rx="4" fill="#8E8A85"/><rect x="182" y="52" width="32" height="6" fill="#6B6762"/><path d="M128 38 q-5 -8 0 -14 M148 38 q-5 -8 0 -14 M168 38 q-5 -8 0 -14" stroke="#CFC9BB" stroke-width="2" fill="none"/>'],
 delivery:["#F6E6DE","#F3E7D3",'<path d="M60 46 H98 M52 58 H98 M66 70 H98" stroke="#fff" stroke-width="3" opacity=".8"/><rect x="112" y="38" width="56" height="42" rx="4" fill="#E4675B"/><path d="M124 38 q16 -18 32 0" fill="none" stroke="#B5655F" stroke-width="3"/><circle cx="208" cy="70" r="10" fill="none" stroke="#3B3B46" stroke-width="3"/>'],
 lamps:["#4A3A4E","#6E4A52",LAMP("#F4B76B")],
 alley:["#EADFC8","#F3E7D3",'<path d="M0 90 V10 L92 30 V82Z" fill="#C9B79A"/><path d="M300 90 V10 L208 30 V82Z" fill="#B8A688"/><rect x="92" y="30" width="116" height="52" fill="#EADFC8"/><circle cx="150" cy="56" r="9" fill="#F4B76B"/>'],
 camera:["#F3EAD6","#EADFC8",'<rect x="104" y="34" width="92" height="44" rx="8" fill="#6F6A62"/><circle cx="150" cy="56" r="16" fill="#CFE5F0" stroke="#3B3B46" stroke-width="4"/><rect x="120" y="27" width="24" height="9" fill="#6F6A62"/><circle cx="182" cy="42" r="3" fill="#E4675B"/>'],
 park:["#DCEBD0","#F3EBD8",'<circle cx="64" cy="38" r="24" fill="#8DBB82"/><rect x="61" y="54" width="6" height="30" fill="#7A5E43"/><circle cx="238" cy="40" r="26" fill="#7FB06B"/><rect x="235" y="58" width="6" height="26" fill="#7A5E43"/><path d="M0 90 Q150 54 300 90Z" fill="#E5D9B8"/>'],
 dice:["#EADFC8","#F3E7D3",'<g transform="rotate(-10 118 56)"><rect x="100" y="38" width="36" height="36" rx="6" fill="#fff" stroke="#6B6B6B" stroke-width="2"/><g fill="#3B3B46"><circle cx="110" cy="48" r="3"/><circle cx="126" cy="64" r="3"/><circle cx="118" cy="56" r="3"/></g></g><g transform="rotate(12 178 54)"><rect x="160" y="36" width="36" height="36" rx="6" fill="#fff" stroke="#6B6B6B" stroke-width="2"/><circle cx="178" cy="54" r="5" fill="#E4675B"/></g>'],
 mahjong:["#DCE8D8","#EADFC8",'<g fill="#F5EBDD" stroke="#8A7B5C"><rect x="88" y="34" width="32" height="44" rx="4"/><rect x="134" y="34" width="32" height="44" rx="4"/><rect x="180" y="34" width="32" height="44" rx="4"/></g><circle cx="104" cy="56" r="7" fill="#2E7D5B"/><rect x="148" y="46" width="4" height="20" fill="#2E7D5B"/><circle cx="196" cy="56" r="7" fill="#C0392B"/>'],
 fireworks:["#1E2540","#3A3A66",'<g stroke="#F7D774" stroke-width="2.5" stroke-linecap="round"><path d="M100 36 v-18 M100 36 l13 -13 M100 36 h18 M100 36 l-13 -13 M100 36 h-18 M100 36 l13 13 M100 36 l-13 13"/></g><g stroke="#E9A6A0" stroke-width="2.5" stroke-linecap="round"><path d="M210 44 v-16 M210 44 l12 -12 M210 44 h16 M210 44 l-12 -12 M210 44 h-16 M210 44 l12 12 M210 44 l-12 12"/></g><path d="M0 78 Q50 68 100 78 T200 78 T300 78V90H0Z" fill="#161B30"/>'],
 stars:["#1E2540","#3A3A66",ST+'<circle cx="232" cy="26" r="13" fill="#F7E7B4"/><circle cx="239" cy="21" r="12" fill="#2A3056"/><path d="M0 90 Q80 58 160 80 T300 70V90H0Z" fill="#161B30"/>'],
 sky:["#1E2540","#4B4570",ST+BLD],
 club:["#4B2A5C","#2A2A5C",'<path d="M150 0 L84 90 H128Z" fill="#E9A6A0" opacity=".55"/><path d="M150 0 L216 90 H172Z" fill="#8CC3D6" opacity=".55"/><path d="M150 0 L150 90" stroke="#F7D774" opacity=".4" stroke-width="12"/><circle cx="150" cy="12" r="11" fill="#fff"/>'],
 cocktail:["#3B2F45","#2A2638",'<path d="M118 30 H182 L150 62Z" fill="#F29E4C" stroke="#fff" stroke-width="2"/><path d="M150 62 V82 M134 82 H166" stroke="#fff" stroke-width="3"/><circle cx="182" cy="28" r="7" fill="#9BCB9A"/><circle cx="240" cy="30" r="3" fill="#F7D774"/><circle cx="70" cy="40" r="3" fill="#E9A6A0"/>'],
 spa:["#F3EAD6","#E6EEE0",'<ellipse cx="120" cy="72" rx="28" ry="8" fill="#9A9488"/><ellipse cx="124" cy="60" rx="19" ry="6" fill="#B8B2A5"/><rect x="180" y="52" width="16" height="24" fill="#F5EBDD"/><path d="M188 50 q-6 -9 0 -16 q6 7 0 16" fill="#F4B76B"/>'],
 hanger:["#EADFC8","#F3E7D3",'<path d="M150 34 q10 -4 8 -12 q-2 -8 -10 -4" fill="none" stroke="#8A6F4E" stroke-width="3"/><path d="M150 34 L98 62 H202Z" fill="none" stroke="#8A6F4E" stroke-width="3"/><path d="M128 62 L118 84 H182 L172 62Z" fill="#A9C7E8"/>'],
 bucket:["#E4EEF5","#F4EDDB",'<path d="M118 52 H182 L175 82 H125Z" fill="#8CC3D6"/><g fill="none" stroke="#fff" stroke-width="2.5"><circle cx="138" cy="38" r="9"/><circle cx="160" cy="28" r="6"/><circle cx="176" cy="42" r="7"/></g>'],
 museum:["#EADFC8","#F3E7D3",'<path d="M84 38 L150 14 L216 38Z" fill="#E8E2D2"/><g fill="#F6F1E4"><rect x="96" y="40" width="14" height="40"/><rect x="132" y="40" width="14" height="40"/><rect x="168" y="40" width="14" height="40"/><rect x="204" y="40" width="14" height="40" /></g><rect x="86" y="80" width="134" height="6" fill="#CFC9BB"/>'],
 shuttle:["#DCEBD0","#F3EBD8",'<path d="M100 26 L196 84" stroke="#9A8F7C" stroke-width="2"/><path d="M150 62 L138 34 H162Z" fill="#fff" stroke="#9A9488"/><circle cx="150" cy="66" r="8" fill="#E4675B"/>'],
 dumbbell:["#E6E2D8","#F3EBD8",'<rect x="100" y="50" width="100" height="7" fill="#6F6A62"/><rect x="90" y="36" width="14" height="34" rx="3" fill="#3B3B46"/><rect x="196" y="36" width="14" height="34" rx="3" fill="#3B3B46"/><rect x="78" y="44" width="12" height="18" rx="3" fill="#6F6A62"/><rect x="210" y="44" width="12" height="18" rx="3" fill="#6F6A62"/>'],
 bike:["#DCEBD0","#F3EBD8",'<circle cx="108" cy="62" r="17" fill="none" stroke="#3B3B46" stroke-width="3"/><circle cx="194" cy="62" r="17" fill="none" stroke="#3B3B46" stroke-width="3"/><path d="M108 62 L146 62 L166 38 H182 M146 62 L134 38 H120 M166 38 L194 62" fill="none" stroke="#E4675B" stroke-width="3"/>'],
 sunset:["#F7C98A","#E9A07A",'<circle cx="150" cy="64" r="26" fill="#F29E4C"/><path d="M0 70 H300 V90 H0Z" fill="#5C4B6B"/>'],
 bed:["#E4DCEA","#F3EBD8",'<rect x="66" y="58" width="168" height="22" rx="4" fill="#F5EBDD"/><rect x="74" y="46" width="44" height="16" rx="7" fill="#fff"/><rect x="66" y="48" width="8" height="32" fill="#8A6F4E"/><rect x="226" y="62" width="8" height="18" fill="#8A6F4E"/>'],
 phone:["#E4EEF5","#F3EBD8",'<rect x="126" y="10" width="48" height="76" rx="9" fill="#3B3B46"/><rect x="131" y="20" width="38" height="56" fill="#A9C7E8"/><path d="M144 40 L160 48 L144 56Z" fill="#fff"/>'],
 letter:["#F3EAD6","#EADFC8",'<rect x="100" y="30" width="100" height="52" rx="3" fill="#F5EBDD" stroke="#8A7B5C"/><path d="M100 30 L150 64 L200 30" fill="none" stroke="#8A7B5C" stroke-width="2"/><circle cx="150" cy="64" r="6" fill="#E4675B"/>'],
 quiet:["#3B4466","#59607F",'<rect x="186" y="18" width="64" height="52" fill="#2B3354"/><circle cx="218" cy="32" r="9" fill="#F7E7B4"/><path d="M96 82 V52 M86 52 H108 L103 36 H91Z" stroke="#8A6F4E" fill="#F4C76B"/><path d="M0 82H300V90H0Z" fill="#2B3354"/>'],
 bucketchicken:["#F6E6DE","#F3E7D3",'<path d="M108 40 H192 L182 82 H118Z" fill="#E4675B"/><path d="M108 40 H192" stroke="#fff" stroke-width="5"/><g fill="#E9B24E"><circle cx="128" cy="34" r="10"/><circle cx="150" cy="28" r="11"/><circle cx="172" cy="34" r="10"/></g>'],
 teddy:["#F6E6DE","#F3E7D3",'<circle cx="150" cy="54" r="24" fill="#C99A6B"/><circle cx="130" cy="32" r="9" fill="#C99A6B"/><circle cx="170" cy="32" r="9" fill="#C99A6B"/><circle cx="141" cy="50" r="3" fill="#3B3B46"/><circle cx="159" cy="50" r="3" fill="#3B3B46"/><ellipse cx="150" cy="61" rx="8" ry="6" fill="#E6C9A0"/>'],
 speech:["#F3EAD6","#EADFC8",'<path d="M74 24 H152 V58 H110 L94 72 V58 H74Z" fill="#fff"/><path d="M164 40 H238 V72 H220 V86 L204 72 H164Z" fill="#F4C76B"/>'],
 hearts:["#F8E6DA","#F3E7D3",'<path d="M140 72 C88 40 110 12 140 34 C170 12 192 40 140 72Z" fill="#E9A6A0"/><path d="M208 70 C180 52 192 36 208 46 C224 36 236 52 208 70Z" fill="#F4C76B"/>'],
 door:["#F3E1B5","#E9C98C",'<rect x="116" y="12" width="68" height="72" rx="4" fill="#C99A6B"/><rect x="124" y="20" width="52" height="64" fill="#F7E7B4"/><circle cx="170" cy="54" r="3" fill="#8A6F4E"/>'],
 moonhouse:["#2A3350","#5B4B6B",ST+'<circle cx="236" cy="26" r="13" fill="#F7E7B4"/><path d="M96 56 L146 28 L196 56Z" fill="#6E4A52"/><rect x="106" y="56" width="80" height="26" fill="#3B3250"/><rect x="132" y="62" width="14" height="14" fill="#F7D774"/>'],
 alone:["#E8DFC8","#F5EDD8",GR+pp(150,"#8A7B5C",1.25)],
 friends:["#F6E6DE","#F5EDD8",GR+pp(122,"#E9A6A0",1.15)+pp(180,"#6FB3E0",1.15)],
 family:["#F8E6D0","#F5EDD8",GR+pp(100,"#C46F5E",1.15)+pp(148,"#6FA8B8",1.15)+pp(194,"#E9B24E",.85)+pp(226,"#8DBB82",.7)],
 suitcase:["#CFE5F0","#F3EBD8",'<path d="M0 84 Q150 60 300 84V90H0Z" fill="#CFC4A8"/><rect x="118" y="34" width="64" height="44" rx="6" fill="#6FA8B8"/><path d="M140 34 V26 H160 V34" fill="none" stroke="#3B3B46" stroke-width="3"/><path d="M132 34 V78 M168 34 V78" stroke="#4F8696" stroke-width="3"/>']
};
const RULES=[[/volleyball/,"volley"],[/surf/i,"surf"],[/beach cleanup/i,"beachclean"],[/snorkel/i,"snorkel"],[/tanning/i,"tan"],[/campfire/i,"fire"],[/restoration/i,"sapling"],[/river/i,"river"],[/climbing/i,"climb"],[/^Shopping/,"shop"],[/movie|opera|recital/i,"theater"],[/cake/i,"cake"],[/accessor/i,"beads"],[/Switch|Ring Fit|Animal Crossing/,"game"],[/Binge/i,"tv"],[/Domestic trip/,"train"],[/International trip/,"plane"],[/firework/i,"fireworks"],[/sea breeze/i,"sea"],[/starry sky/i,"stars"],[/Stargazing/i,"stars"],[/night view|city lights/i,"sky"],[/nightclub/i,"club"],[/bar hopping|vintage bar/i,"cocktail"],[/guided tour|night market|food court/i,"lamps"],[/mahjong/i,"mahjong"],[/board games/i,"dice"],[/photo|viral|Check in/i,"camera"],[/café/i,"cup"],[/sausage|street|food truck|seafood stall/i,"stall"],[/alleys/i,"alley"],[/spa services/i,"spa"],[/buffet|Michelin|upscale|fine hotel|high-end|refined|restaurant/i,"fine"],[/noodles|microwave|mountain cuisine|home-cooked/i,"bowl"],[/delivery/i,"delivery"],[/Cook|ingredients/,"pot"],[/outfit|OOTD/,"hanger"],[/spring cleaning/i,"bucket"],[/museum/i,"museum"],[/badminton/i,"shuttle"],[/gym/i,"dumbbell"],[/bicycle/i,"bike"],[/sunset/i,"sunset"],[/bed|Resting/,"bed"],[/short videos/i,"phone"],[/letter/i,"letter"],[/quiet place/i,"quiet"],[/fried chicken/i,"bucketchicken"],[/plushie/i,"teddy"],[/Calling|Talking/,"speech"],[/goodnight/i,"moonhouse"],[/Hugging your family/,"hearts"],[/excuse|saying goodbye/i,"door"],[/Walking|park|lakeside/i,"park"],[/alone/,"alone"],[/friends/,"friends"],[/family/,"family"],[/^The beach/,"sea"],[/^The forest/,"forest"],[/shopping mall/,"mall"],[/DIY/,"palette"],[/Stay at home/,"house"],[/Go out/,"suitcase"]];
const FB={B:"sea",F:"forest",M:"mall",D:"palette",H:"house",N:"train",I:"plane"};
let artN=0;
function art(text){
  let k=(RULES.find(r=>r[0].test(text))||[])[1]||FB[scene]||"park";
  const[a,b,sh]=M[k],id="g"+(artN++);
  return `<svg viewBox="0 0 300 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="300" height="90" fill="url(#${id})"/>${sh}</svg>`;
}

/* ---- Immersive world: painted scenes, diagonal split, atmosphere ---- */
const COVERBG='url("'+new URL("images/cover.jpg",document.baseURI).href+'")';
function akey(text){return (RULES.find(r=>r[0].test(text))||[])[1]||FB[scene]||"park"}
let sid=0;
const OI={"B": {"Surfing": "surf", "Beach cleanup": "clean", "Street-vendor sausage": "sausage", "Snorkeling": "snork", "Tanning on the beach": "tan", "Playing an intense game of beach volleyball": "volley", "Lying in bed at the inn scrolling on your phone": "bed", "Eating at a seaside seafood stall": "seafood", "Strolling through a nearby night market": "market", "Walking in the sea breeze": "breeze", "Setting off fireworks": "fireworks", "Picking up your phone and mindlessly scrolling short videos": "phone", "Writing a letter to your past self": "letter", "Hugging your favorite plushie and taking a photo with it": "teddy", "Looking up at the starry sky and reflecting on your biggest life regret": "moon"}, "M": {"Shopping": "m_shop", "Watching a movie": "m_movie", "Explore the basement food court": "m_food", "Enjoy tea and snacks at a rooftop luxury view café": "m_roof", "Walking silently in the park (focusing on inner experience and the present moment rather than whether the scene looks pretty)": "m_park", "Taking photos at a viral café": "m_viral", "Playing badminton at a sports center": "m_bad", "Watching an opera": "m_opera", "Having a five-star hotel buffet": "m_buffet", "Strolling through a nearby night market": "m_market", "High-energy nightclub": "m_club", "Late-night café": "m_cafe", "Picking up your phone and mindlessly scrolling short videos": "phone", "Writing a letter to your past self": "letter", "Calling a friend to confess a long-buried secret": "x_call", "Talking with a friend about memories you never want to forget": "x_talk"}, "H": {"Playing Switch together": "f_switch", "Binge-watching shows together": "f_binge", "Order delivery without worrying about the cost": "f_deliv", "Cook with ingredients on hand": "f_cook", "Putting together a nice outfit in your room": "f_ward", "Doing a big family spring cleaning together": "f_clean", "Playing Ring Fit Adventure on Switch": "f_ring", "Playing Animal Crossing": "f_ac", "Dining at a Michelin restaurant": "f_mich", "Walking in a nearby park with family": "f_park", "Admiring city lights at night": "f_fire", "Eating fried chicken snacks and watching TV with family": "f_chick", "Finding a quiet place to sort out your feelings": "f_win", "Confessing and saying goodbye": "f_conf", "Saying goodnight to your family": "f_good", "Tasting your family’s signature home-cooked dishes": "f_home"}, "N": {"Step into a brightly decorated restaurant": "f_resto", "Grab a local snack from a park food truck": "n_truck", "Experiencing hotel spa services": "n_spa", "Walking along a nearby lakeside trail": "n_lake", "Strength training at the hotel gym": "n_gym", "Watching the sunset from an observation deck": "n_sunset", "Experiencing a fine hotel dinner": "n_fine", "Eating simple microwave convenience-store food": "n_mart", "Enjoying the night view": "n_view", "Eating fried chicken snacks with family": "f_chick", "Finding a quiet place to sort out your feelings": "f_win", "Playing mahjong": "n_mahjong", "Hugging your family": "n_hug", "Making up an excuse to leave": "x_leave"}, "I": {"Step into a brightly decorated restaurant": "f_resto", "Grab a local snack from a park food truck": "n_truck", "Visiting a famous museum": "i_museum", "Taking aesthetic photo-op shots at a viral spot": "i_selfie", "Riding a bicycle": "i_bike", "Resting back at the hotel": "i_hotel", "Cooking for yourselves using ingredients bought at a supermarket": "i_cook", "Experiencing a fine hotel dinner": "n_fine", "Admiring a foreign city’s night view": "i_view", "Experiencing a vintage bar abroad": "i_bar", "Eating a bucket of fried chicken with family": "f_chick", "Finding a quiet place to sort out your feelings": "f_win", "Changing into tomorrow’s OOTD to show your family": "i_ootd", "Making up an excuse to leave": "x_leave"}, "O": {"Domestic trip": "suitcase", "International trip": "f_airport"}, "D": {"Playing board games": "d_game", "8|Playing board games": "d_gamenight", "Taking photo-booth pictures": "d_booth", "Playing volleyball at a sports center": "d_vball", "Attending a piano recital": "d_piano", "Having a refined, upscale Western meal": "d_dinner", "A simple street-stall dinner": "d_street", "Bar hopping (“alcohol road trip”)": "d_run", "Baking a cake": "d_cake", "Making accessories": "d_acc", "Find hidden gems in nearby alleys": "d_alley", "Check in at an aesthetic viral spot": "d_mori", "Picking up your phone and mindlessly scrolling short videos": "phone", "Writing a letter to your past self": "letter", "Calling a friend to confess a long-buried secret": "x_call", "Talking with a friend about memories you never want to forget": "x_talk"}, "F": {"Cooking by a campfire": "w_camp", "Participating in forest restoration volunteer work": "w_vol", "A five-star hotel buffet enjoying peak luxury": "w_buf", "Local mountain cuisine experiencing cultural heritage": "w_pot", "River tracing": "w_stream", "Taking aesthetic photo-op shots at a viral spot in the forest": "w_board", "Lying in bed at the inn scrolling on your phone": "bed", "Rock climbing": "w_wall", "Enjoying high-end stone-slab barbecue": "w_bbq", "Having a simple bowl of instant noodles": "w_ramen", "Stargazing": "w_stars", "Nighttime guided tour": "w_tent", "Picking up your phone and mindlessly scrolling short videos": "phone", "Writing a letter to your past self": "letter", "Hugging your favorite plushie and taking a photo with it": "teddy", "Looking up at the starry sky and reflecting on your biggest life regret": "moon"}};
const IMK=new Set(["fork","sea","forest","mall","palette","house","suitcase",...Object.values(OI).flatMap(o=>Object.values(o))]);
const PK={B:"sea",F:"forest",M:"mall",D:"palette",H:"house",O:"suitcase",N:"suitcase",I:"f_airport"};
const ok=(os,n)=>{const b=scene||place,d=PK[b]||"sea",m=OI[b]||{};return os.slice(0,2).map(o=>m[n+"|"+o[0]]||m[o[0]]||d)};
const sk=()=>{const k=PK[scene||place]||"sea";return[k,k]};
function scn(k){
  if(IMK.has(k))return `<div class="photo im-${k}" data-k="${k}"></div>`;
  if(k==="cover")return `<div class="photo" style='--img:${COVERBG}'></div>`;
  const id="s"+(sid++);
  if(k==="fork")return `<svg viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FA8C9"/><stop offset=".5" stop-color="#F6D9A8"/></linearGradient><radialGradient id="${id}g" cx=".5" cy=".36" r=".5"><stop offset="0" stop-color="#FFF4CF" stop-opacity=".95"/><stop offset="1" stop-color="#FFF4CF" stop-opacity="0"/></radialGradient></defs><rect width="400" height="700" fill="url(#${id}a)"/><rect width="400" height="700" fill="url(#${id}g)"/><circle cx="200" cy="250" r="30" fill="#FFF8E1"/><path d="M0 420 L70 340 L130 400 L200 320 L270 400 L330 350 L400 410V470H0Z" fill="#A9B9CE" opacity=".85"/><path d="M0 470 Q120 420 200 450 T400 440 V700H0Z" fill="#8FB07A"/><path d="M0 520 Q100 480 200 510 T400 500 V700H0Z" fill="#7DA06B"/><g stroke="#C9B382" stroke-width="2.5" stroke-linejoin="round"><path d="M165 700 Q160 590 84 478 L104 470 Q196 560 222 700Z" fill="#E7D2A0"/><path d="M235 700 Q240 590 316 478 L296 470 Q204 560 178 700Z" fill="#E7D2A0"/><path d="M176 700 L224 700 L208 410 L192 410Z" fill="#EBD9AE"/></g><g fill="#4F7A57"><path d="M20 520 L40 470 L60 520Z"/><path d="M340 510 L362 456 L384 510Z"/><path d="M130 480 L145 446 L160 480Z"/><path d="M250 480 L266 442 L282 480Z"/></g><path d="M0 610 Q140 580 260 614 T400 600 V700H0Z" fill="#000" opacity=".3"/></svg>`;
  const[a,b,sh]=M[k];
  return `<svg viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".62" stop-color="${b}"/></linearGradient><radialGradient id="${id}g" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><filter id="${id}f"><feGaussianBlur stdDeviation="1.6"/></filter></defs><rect width="400" height="700" fill="url(#${id}a)"/><rect width="400" height="700" fill="url(#${id}g)"/><path d="M0 360 Q80 300 170 340 T330 320 T400 340 V700H0Z" fill="#000" opacity=".1"/><path d="M0 430 Q110 370 230 420 T400 400 V700H0Z" fill="#000" opacity=".16"/><g filter="url(#${id}f)"><svg x="-120" y="250" width="640" height="192" viewBox="0 0 300 90" overflow="visible">${sh}</svg></g><path d="M0 560 Q100 520 210 556 T400 540 V700H0Z" fill="#000" opacity=".3"/><path d="M0 620 Q140 590 260 624 T400 610 V700H0Z" fill="#000" opacity=".28"/></svg>`;
}
const FOC={"m_cafe": {"u": 0.52, "v": 0.5, "ar": 1.3333}, "m_club": {"u": 0.52, "v": 0.5, "ar": 1.7768}, "m_market": {"u": 0.5, "v": 0.5, "ar": 1.7768}, "m_buffet": {"u": 0.5, "v": 0.5, "ar": 1.3333}, "m_opera": {"u": 0.3, "v": 0.4, "ar": 1.3333, "r": 1, "tx": 0.76}, "m_bad": {"u": 0.66, "v": 0.5, "ar": 1.5, "r": 1, "tx": 0.235}, "m_viral": {"u": 0.45, "v": 0.5, "ar": 1.5}, "m_park": {"u": 0.4, "v": 0.5, "ar": 1.7768}, "m_roof": {"u": 0.55, "v": 0.5, "ar": 1.7768}, "m_food": {"u": 0.45, "v": 0.5, "ar": 1.7768}, "m_movie": {"u": 0.6, "v": 0.5, "ar": 1.7768}, "m_shop": {"u": 0.45, "v": 0.5, "ar": 1.7768}, "sausage": {"u": 0.335, "v": 0.5, "ar": 1.7768, "r": 1, "tx": 0.78}, "snork": {"u": 0.545, "v": 0.43, "ar": 1.7768, "r": 1, "tx": 0.345}, "volley": {"u": 0.33, "v": 0.55, "ar": 1.7768}, "market": {"u": 0.3, "v": 0.3, "ar": 1.7768, "r": 1, "tx": 0.76, "ty": 0.4, "z": 1.35}, "phone": {"u": 0.53, "v": 0.55, "ar": 1.7768, "r": 1, "tx": 0.245}, "letter": {"u": 0.61, "v": 0.55, "ar": 1.7768, "tx": 0.8}, "teddy": {"u": 0.5, "v": 0.55, "ar": 1.7768, "r": 1, "tx": 0.27}, "f_resto": {"u": 0.5, "v": 0.5, "ar": 1.7768, "r": 1}, "f_good": {"u": 0.45, "v": 0.5, "ar": 1.7768, "r": 1}, "f_conf": {"u": 0.52, "v": 0.5, "ar": 1.7768, "r": 1}, "f_win": {"u": 0.52, "v": 0.5, "ar": 1.7768, "r": 1}, "f_chick": {"u": 0.45, "v": 0.5, "ar": 1.7768, "r": 1}, "f_fire": {"u": 0.55, "v": 0.5, "ar": 1.7768, "r": 1, "tx": 0.745}, "f_park": {"u": 0.45, "v": 0.5, "ar": 1.7768, "r": 1}, "f_mich": {"u": 0.52, "v": 0.5, "ar": 1.7747, "r": 1}, "f_ac": {"u": 0.58, "v": 0.5, "ar": 1.7768, "r": 1}, "f_ring": {"u": 0.465, "v": 0.5, "ar": 1.7768, "r": 1, "tx": 0.21}, "f_ward": {"u": 0.5, "v": 0.5, "ar": 1.7768, "r": 1}, "f_clean": {"u": 0.5, "v": 0.62, "ar": 1.7768, "r": 1, "tx": 0.72, "ty": 0.4, "z": 1.15, "ry": 1}, "f_cook": {"u": 0.55, "v": 0.5, "ar": 1.7768, "r": 1}, "f_deliv": {"u": 0.48, "v": 0.5, "ar": 1.7768, "r": 1}, "f_binge": {"u": 0.36, "v": 0.5, "ar": 1.7768, "r": 1, "tx": 0.79}, "f_switch": {"u": 0.52, "v": 0.5, "ar": 1.7768, "r": 1}, "f_home": {"u": 0.44, "v": 0.55, "ar": 1.7768, "r": 1, "tx": 0.78, "ty": 0.55, "z": 1.3}, "f_airport": {"u": 0.72, "v": 0.58, "ar": 1.7768, "r": 1}, "n_view": {"u": 0.5, "v": 0.5, "ar": 1.7773, "r": 1}, "n_mart": {"u": 0.35, "v": 0.5, "ar": 1.7917, "r": 1}, "n_fine": {"u": 0.45, "v": 0.5, "ar": 1.7917, "r": 1}, "n_sunset": {"u": 0.33, "v": 0.5, "ar": 1.7917, "r": 1}, "n_gym": {"u": 0.38, "v": 0.5, "ar": 1.7917, "r": 1}, "n_lake": {"u": 0.4, "v": 0.5, "ar": 1.7917, "r": 1}, "n_spa": {"u": 0.4, "v": 0.5, "ar": 1.7917, "r": 1}, "n_truck": {"u": 0.45, "v": 0.5, "ar": 1.7917, "r": 1}, "i_ootd": {"u": 0.52, "v": 0.5, "ar": 1.7917, "r": 1}, "i_bar": {"u": 0.65, "v": 0.6, "ar": 1.7917, "r": 1}, "i_view": {"u": 0.4, "v": 0.5, "ar": 1.7917, "r": 1}, "i_cook": {"u": 0.5, "v": 0.5, "ar": 1.7917, "r": 1}, "i_hotel": {"u": 0.52, "v": 0.5, "ar": 1.7773, "r": 1}, "i_bike": {"u": 0.5, "v": 0.5, "ar": 1.7773, "r": 1}, "i_selfie": {"u": 0.55, "v": 0.5, "ar": 1.7917, "r": 1}, "i_museum": {"u": 0.55, "v": 0.5, "ar": 1.7773, "r": 1}, "d_run": {"u": 0.55, "v": 0.5, "ar": 1.3333, "r": 1}, "d_gamenight": {"u": 0.5, "v": 0.5, "ar": 1.3333, "r": 1}, "d_street": {"u": 0.55, "v": 0.5, "ar": 1.3333, "r": 1}, "d_dinner": {"u": 0.5, "v": 0.5, "ar": 1.3333, "r": 1}, "d_piano": {"u": 0.72, "v": 0.6, "ar": 1.3333, "r": 1}, "d_vball": {"u": 0.55, "v": 0.5, "ar": 1.3333, "r": 1}, "d_booth": {"u": 0.55, "v": 0.5, "ar": 1.3333, "r": 1}, "d_game": {"u": 0.5, "v": 0.5, "ar": 1.3333, "r": 1}, "n_hug": {"u": 0.5, "v": 0.5, "ar": 1.7768, "r": 1}, "n_mahjong": {"u": 0.46, "v": 0.5, "ar": 1.7773, "r": 1}, "x_leave": {"u": 0.5, "v": 0.5, "ar": 1.7768, "r": 1}, "d_mori": {"u": 0.45, "v": 0.55, "ar": 1.3333, "r": 1}, "d_alley": {"u": 0.55, "v": 0.5, "ar": 1.3333, "r": 1}, "d_acc": {"u": 0.5, "v": 0.5, "ar": 1.3333, "r": 1}, "d_cake": {"u": 0.52, "v": 0.5, "ar": 1.3333, "r": 1}, "x_call": {"u": 0.42, "v": 0.45, "ar": 1.3333, "r": 1}, "w_bbq": {"nat": 1, "u": 0.5, "v": 0.68, "ar": 1.1093, "pl": 0.03, "pr": 0.36, "pt": 0.06, "pb": 0.06}, "w_ramen": {"nat": 1, "u": 0.5, "v": 0.6, "ar": 1.1093, "pl": 0.36, "pr": 0.03, "pt": 0.06, "pb": 0.06}, "w_stars": {"nat": 1, "u": 0.4, "v": 0.4, "ar": 1.1093, "pl": 0.03, "pr": 0.36, "pt": 0.06, "pb": 0.06}, "w_tent": {"nat": 1, "u": 0.62, "v": 0.55, "ar": 1.1093, "pl": 0.36, "pr": 0.03, "pt": 0.06, "pb": 0.06}, "w_stream": {"nat": 1, "u": 0.6, "v": 0.6, "ar": 1.0983, "pl": 0.03, "pr": 0.36, "pt": 0.06, "pb": 0.06}, "w_board": {"nat": 1, "u": 0.6, "v": 0.55, "ar": 1.0983, "pl": 0.36, "pr": 0.03, "pt": 0.06, "pb": 0.06}, "w_buf": {"nat": 1, "u": 0.35, "v": 0.6, "ar": 1.0983, "pl": 0.03, "pr": 0.36, "pt": 0.06, "pb": 0.06}, "w_pot": {"nat": 1, "u": 0.45, "v": 0.6, "ar": 1.0983, "pl": 0.36, "pr": 0.03, "pt": 0.06, "pb": 0.06}, "w_camp": {"nat": 1, "u": 0.6, "v": 0.62, "ar": 0.8946, "pl": 0.03, "pr": 0.36, "pt": 0.06, "pb": 0.06}, "w_vol": {"nat": 1, "u": 0.55, "v": 0.6, "ar": 0.9725, "pl": 0.36, "pr": 0.03, "pt": 0.06, "pb": 0.06}, "w_wall": {"u": 0.62, "v": 0.55, "ar": 1.7768, "r": 1}, "x_talk": {"u": 0.45, "v": 0.5, "ar": 1.3333, "r": 1}};
function fit(root){
  root.querySelectorAll(".lay").forEach(l=>{
    const p=l.querySelector(".photo"),f=p&&FOC[p.dataset.k];if(!f)return;
    const vw=innerWidth,bw=l.clientWidth,bh=l.clientHeight,m=(bw-vw)/2;
    const r=l.dataset.side==="r";
    if(f.nat){                                   // pictures shown at their ORIGINAL size, edges extended naturally
      const W=1+f.pl+f.pr,Hh=1+f.pt+f.pb,port=vw/innerHeight<1.25;
      let dw,dh,ox,oy;
      if(!port){
        dw=.5*vw*W;dh=dw/f.ar;
        if(dh<bh){const k=bh/dh;dw*=k;dh*=k}
        ox=(r?.5*vw:0)-f.pl*(dw/W)+m;oy=(bh-dh)/2;
      }else{                                      // tall phone screen: fill the height, keep the subject in its half
        dh=bh;dw=dh*f.ar;const su=(f.pl+f.u)/W,sv=(f.pt+f.v)/Hh;
        ox=(r?.78:.22)*vw+m-su*dw;oy=.5*bh-sv*dh;
        ox=Math.min(r?.5*vw+m:0,Math.max(r?bw-dw:.5*vw+m-dw,ox));oy=Math.min(0,Math.max(bh-dh,oy));
      }
      p.style.backgroundSize=dw+"px "+dh+"px";p.style.backgroundPosition=ox+"px "+oy+"px";return;
    }
    const dh=Math.max(bh,(f.mw?f.mw*vw:bw)/f.ar)*(f.z||1),dw=dh*f.ar,same=l.dataset.same==="1";
    const tx=same?.5:(f.tx!=null?f.tx:(f.r?(r?.78:.22):(r?.75:.25)));
    let ox=tx*vw+m-f.u*dw,oy=(f.ty!=null?f.ty:.5)*bh-f.v*dh,hi=0,lo=bw-dw;
    if(f.r&&!same){if(r)hi=.5*vw+m;else lo=.5*vw+m-dw}
    ox=Math.min(hi,Math.max(lo,ox));oy=Math.min(0,Math.max(bh-dh-(f.ry?.35*bh:0),oy));
    p.style.backgroundSize=f.z?dw+"px "+dh+"px":"cover";
    p.style.backgroundPosition=ox+"px "+oy+"px";
  });
}
addEventListener("resize",()=>document.querySelectorAll("#pairs .pair").forEach(fit));
function setWorld(keys){
  $("world").classList.remove("hidden");
  const old=[...$("pairs").children],pr=document.createElement("div");pr.className="pair";
  pr.innerHTML=`<div class="lay a">${scn(keys[0])}</div>`+(keys[1]?`<div class="lay b">${scn(keys[1])}</div>`:"");
  $("pairs").appendChild(pr);pr.querySelectorAll(".lay").forEach(l=>{l.dataset.side=l.classList.contains("b")?"r":"l";l.dataset.same=(!keys[1]||keys[0]===keys[1])?"1":"0"});fit(pr);setTimeout(()=>old.forEach(o=>o.remove()),1100);
  return pr;
}
function angle(){document.documentElement.style.setProperty("--ang",(90+Math.atan(.2*innerWidth/innerHeight)*180/Math.PI).toFixed(1)+"deg")}
addEventListener("resize",angle);angle();
for(let i=0;i<22;i++){const e=document.createElement("span"),z=2+Math.random()*3;e.style.cssText=`left:${Math.random()*100}%;width:${z}px;height:${z}px;animation-duration:${9+Math.random()*12}s;animation-delay:-${Math.random()*14}s`;$("parts").appendChild(e)}

function ask(t,q,label,lead,opts,n){
  bar(t);
  const pr=setWorld(n===0?["fork"]:n===1?opts.slice(0,2).map(o=>akey(o[0])):ok(opts,n));
  const qb=`<div class="qbox"><div class="time">${TD[t]}</div>${lead?`<p class="lead">${lead}</p>`:""}<h2>${q}</h2></div>`;
  $("stage").innerHTML=`<div class="stg${n===0?" first":""}">${n===0?`<div class="tp">${qb}</div>`:""}<div class="bt">${n===0?"":qb}<div class="opts" id="o" style="--n:${opts.length}"></div></div></div>`;
  window.scrollTo({top:0});
  opts.forEach(([text,tag,fn],i)=>{
    const b=document.createElement("button");b.className="opt";b.textContent=text;b.style.animationDelay=(.25+i*.12)+"s";
    const hl=v=>{if(opts.length===2){pr.classList.toggle("hl0",v===0);pr.classList.toggle("hl1",v===1)}};
    b.onmouseenter=b.onfocus=()=>hl(i);b.onmouseleave=b.onblur=()=>hl(-1);
    b.onclick=()=>{log.push({t,q,text,tag});if(tag&&tag!=="w")tags.push(tag==="m"?(who==="fa"?"k":"f"):tag);if(fn)fn();go(n+1)};
    $("o").appendChild(b);
  });
}
function slot(i,n){const[t,q,l,ld]=SL[i];ask(t,q,l,ld,parse(SC[scene][i]),n)}

function go(n){
  if(n===0)ask("08:00","How do you want to spend your day?","","",
    [["Spend the day alone","n",()=>{who="a";startMusic("a")}],["Invite friends to spend it with you","f",()=>{who="fr";startMusic("fr")}],["Invite family to spend it with you","k",()=>{who="fa";startMusic("fa")}]],n);
  else if(n===1)ask("10:00","Where do you want to go?","","",PL[who].map(x=>{const[t,c]=x.split("|");return[t,"",()=>place=c]}),n);
  else if(n===2)ask("11:00","What do you want to do?","","",parse(ACT[place]).map(([t,g],i)=>[t,g==="w"?"":g,()=>scene=place==="O"?(i?"I":"N"):place]),n);
  else if(n===3)slot(0,n);
  else if(n===4){bar("15:00");setWorld(sk());$("stage").innerHTML=`<div class="stg mid"><div class="qbox big">Time reaches 3:00 PM;<br>9 hours left until midnight.</div><button class="btn" id="c">Continue</button></div>`;$("c").onclick=()=>go(5)}
  else if(n>=5&&n<=9)slot(n-4,n);
  else if(n===10){bar("23:50");setWorld(sk()).classList.add("dim");$("stage").innerHTML=`<div class="stg mid"><div class="qbox big"><p>You only have the last ten minutes left.</p><p>You cannot finish everything you want to do, nor can you know which choice would be best.</p><p>This time, choose the thing you least want to leave as a regret.</p></div><button class="btn" id="c">I’m ready</button></div>`;$("c").onclick=()=>go(11)}
  else if(n===11)slot(6,n);
  else if(n===12){bar("24:00");setWorld(["cover"]);$("stage").innerHTML=`<div class="stg mid"><div class="qbox wide"><div class="time">${TD["24:00"]}</div><h2>After a day’s journey, are you satisfied with all the choices along the way? Would you regret making any particular choice?</h2><textarea id="ans" class="ans" rows="5" placeholder="Write your answer here…" aria-label="Your answer"></textarea><div class="row"><button class="btn" id="c">Continue</button></div></div></div>`;$("c").onclick=()=>{reflect=$("ans").value.trim();go(13)}}
  else finish();
}

function finish(){
  const cnt={};"fkcdgbsn".split("").forEach(k=>cnt[k]=0);tags.forEach(t=>cnt[t]++);
  const max=Math.max(...Object.values(cnt));
  let win=null;for(let i=tags.length-1;i>=0;i--){if(cnt[tags[i]]===max){win=tags[i];break}}
  if(!win)win="n";
  const[name,desc]=R[win];
  const last=log[log.length-1];
  $("game").classList.add("hidden");setWorld(["cover"]);
  const el=$("result");el.classList.remove("hidden");
  el.innerHTML=`<div class="time" style="justify-content:center">12:00 AM</div>
  <p class="muted" style="text-align:center;margin:0;letter-spacing:.3em;font-style:italic">Journey’s End</p>
  <div style="text-align:center"><div class="seal">${name}</div></div>
  <p class="ef" style="text-align:center;margin-top:16px;font-size:1.25rem">At the end of the day, the one still beside you is ${name}.<br>${desc}</p>
  <div class="chips">${Object.keys(R).map(k=>`<span class="chip${k===win?" top":""}">${R[k][0]} ${cnt[k]}</span>`).join("")}</div>
  <div class="panel"><h3>Your Day</h3><ul class="log">${log.map((l,i)=>`<li class="${i===log.length-1?"last":""}"><b>${TD[l.t]}</b><span class="ef">${l.text}</span></li>`).join("")}</ul></div>
  <div class="panel"><h3>The Last Ten Minutes</h3>
  <p>In the final ten minutes, you chose:<br><span class="ef big2">${last.text}</span></p>
  <div id="rfw"><p class="muted" style="margin-bottom:4px">Your reflection</p><blockquote id="rf" class="rf"></blockquote></div>
  <p class="muted ef note">We believe the final choice is especially important because when time is running out, what can actually be accomplished is quite limited. At this point, which character a choice corresponds to matters less; what truly deserves reflection is whether spending the final ten minutes of life on this thing is worthwhile. Therefore, through these choices, we hope players reflect after the game ends: if life truly had only ten minutes left, would they still make the same choices? And would they regret the decisions they made at the very end?</p></div>
  <div class="row"><button class="btn" id="again">Live the day again</button></div>`;
  if(reflect)$("rf").textContent=reflect;else $("rfw").classList.add("hidden");
  $("again").onclick=()=>{stopMusic();startRain();$("world").classList.add("hidden");el.classList.add("hidden");$("cover").classList.remove("hidden");window.scrollTo({top:0})};
  window.scrollTo({top:0});
}

/* ---- Live-generated music (Web Audio): one piece per branch ---- */
const Mu={ctx:null,on:true,cur:null,timer:null,t:0,step:0};
const mtof=m=>440*Math.pow(2,(m-69)/12), pick=a=>a[Math.floor(Math.random()*a.length)];
const NAMES={a:"Quiet Walk",fr:"Golden Hour",fa:"Home Lights"};
function initAudio(){
  if(Mu.ctx)return true;
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;
  const x=Mu.ctx=new C();
  Mu.master=x.createGain();Mu.master.connect(x.destination);
  Mu.bus=x.createGain();Mu.bus.connect(Mu.master);
  Mu.mg=x.createGain();Mu.mg.gain.value=0;Mu.mg.connect(Mu.bus);
  const len=Math.floor(x.sampleRate*2.6),buf=x.createBuffer(2,len,x.sampleRate);
  for(let c=0;c<2;c++){const d=buf.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
  const cv=x.createConvolver();cv.buffer=buf;const wet=x.createGain();wet.gain.value=.38;
  Mu.bus.connect(cv);cv.connect(wet);wet.connect(Mu.master);
  const nl=Math.floor(x.sampleRate*.25);Mu.noise=x.createBuffer(1,nl,x.sampleRate);
  const nd=Mu.noise.getChannelData(0);for(let i=0;i<nl;i++)nd[i]=Math.random()*2-1;
  return true;
}
function tone(f,t,dur,o){
  const x=Mu.ctx,g=x.createGain(),os=x.createOscillator();
  os.type=o.type||"sine";os.frequency.value=f;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(o.vol,t+(o.att||.01));g.gain.exponentialRampToValueAtTime(.0008,t+dur);
  let n=os;
  if(o.lp){const l=x.createBiquadFilter();l.type="lowpass";l.frequency.value=o.lp;os.connect(l);n=l}
  n.connect(g);g.connect(Mu.mg);os.start(t);os.stop(t+dur+.05);
}
function pad(n,t,d,v){n.forEach(m=>{tone(mtof(m),t,d,{type:"triangle",vol:v,att:d*.25,lp:1100});tone(mtof(m)*1.006,t,d,{vol:v*.7,att:d*.25})})}
function box(f,t,d,v){tone(f,t,d,{vol:v});tone(f*2,t,d*.5,{vol:v*.3});tone(f*3,t,d*.25,{vol:v*.12})}
function hit(t,vol,hp,dur){const x=Mu.ctx,s=x.createBufferSource();s.buffer=Mu.noise;const f=x.createBiquadFilter();f.type="highpass";f.frequency.value=hp;const g=x.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(f);f.connect(g);g.connect(Mu.mg);s.start(t);s.stop(t+dur+.02)}
function kick(t){const x=Mu.ctx,o=x.createOscillator(),g=x.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);g.gain.setValueAtTime(.2,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(g);g.connect(Mu.mg);o.start(t);o.stop(t+.25)}
const TR={
 a:{bpm:60,spc:16,ch:[[45,[57,60,64,67]],[41,[57,60,64,65]],[48,[55,59,60,64]],[43,[59,62,64,67]]],
  play(t,c,p,sd){const[b,n]=this.ch[c];
   if(p===0){pad(n,t,sd*16,.04);tone(mtof(b),t,sd*16,{vol:.1,att:.8})}
   if(p%4===0)tone(mtof(n[(p/4)%4]+12),t,2.6,{type:"triangle",vol:.07,lp:2200});
   if(p%2===1&&Math.random()<.22)box(mtof(pick([72,74,76,79,81,84])),t,3,.045)}},
 fr:{bpm:104,spc:8,ch:[[36,[60,64,67]],[43,[59,62,67]],[45,[57,60,64]],[41,[57,60,65]]],
  play(t,c,p,sd){const[b,n]=this.ch[c];
   if(p===0)pad(n,t,sd*8,.03);
   tone(mtof(n[[0,1,2,1,0,1,2,1][p]]+12),t,.45,{type:"triangle",vol:.085,lp:2600});
   if(p%4===0){tone(mtof(b+12),t,.6,{vol:.13});kick(t)}
   if(p%2===1)hit(t,.05,7000,.06);
   if((p===0||p===4)&&Math.random()<.45)box(mtof(pick([72,74,76,79,81,84])),t,1.4,.05)}},
 fa:{bpm:70,spc:12,ch:[[41,[65,69,72]],[36,[64,67,72]],[38,[62,65,69]],[46,[62,65,70]]],
  play(t,c,p,sd){const[b,n]=this.ch[c],h=p%6;
   if(p===0)pad(n.map(m=>m-12),t,sd*12,.03);
   if(h===0)tone(mtof(b),t,sd*5,{vol:.11,att:.05});
   if(h%2===0)box(mtof(n[h/2]),t,1.6,.08);
   if((h===0||h===3)&&Math.random()<.55)box(mtof(pick([77,79,81,84,86])),t,2.2,.06)}}
};
function tick(){const tr=TR[Mu.cur];if(!tr)return;const x=Mu.ctx,sd=30/tr.bpm;
  while(Mu.t<x.currentTime+.5){tr.play(Mu.t,Math.floor(Mu.step/tr.spc)%tr.ch.length,Mu.step%tr.spc,sd);Mu.t+=sd;Mu.step++}}
function paintMus(){const b=$("mus"),m=Mu.cur;b.textContent=(Mu.on?(m?"♪ ":"☂ "):"✕ ")+(m?NAMES[m]:"Forest Rain")+(Mu.on?"":" (muted)");b.setAttribute("aria-pressed",Mu.on)}
function startMusic(k){
  if(!initAudio())return;
  const x=Mu.ctx;clearInterval(Mu.timer);stopRain();
  Mu.cur=k;Mu.step=0;Mu.t=x.currentTime+.15;
  Mu.mg.gain.cancelScheduledValues(x.currentTime);Mu.mg.gain.setValueAtTime(0,x.currentTime);Mu.mg.gain.linearRampToValueAtTime(.85,x.currentTime+2.5);
  if(Mu.on)x.resume();
  Mu.timer=setInterval(tick,120);tick();
  $("mus").classList.remove("hidden");paintMus();
}
function stopMusic(){clearInterval(Mu.timer);Mu.cur=null;$("mus").classList.add("hidden");if(Mu.ctx)Mu.mg.gain.setValueAtTime(0,Mu.ctx.currentTime)}
/* ---- Forest drizzle (plays on pages without music) ---- */
function buildRain(){
  const x=Mu.ctx,len=x.sampleRate*4,buf=x.createBuffer(2,len,x.sampleRate);
  for(let c=0;c<2;c++){const d=buf.getChannelData(c);for(let i=0;i<len;i++)d[i]=Math.random()*2-1}
  Mu.rainG=x.createGain();Mu.rainG.gain.value=0;Mu.rainG.connect(Mu.bus);
  const layer=(type,f,q,v)=>{const sr=x.createBufferSource();sr.buffer=buf;sr.loop=true;const fl=x.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=x.createGain();g.gain.value=v;sr.connect(fl);fl.connect(g);g.connect(Mu.rainG);sr.start(0,Math.random()*3);return g};
  layer("bandpass",4500,.4,.05);
  const w=layer("lowpass",1500,.5,.07);
  layer("lowpass",380,.7,.05);
  const lfo=x.createOscillator(),lg=x.createGain();lfo.frequency.value=.11;lg.gain.value=.025;lfo.connect(lg);lg.connect(w.gain);lfo.start();
}
function drip(){
  const x=Mu.ctx;if(!Mu.rainOn||x.state!=="running")return;
  const n=Math.random()<.5?1:(Math.random()<.5?2:0);
  for(let i=0;i<n;i++){
    const t=x.currentTime+Math.random()*.12,big=Math.random()<.12,f=big?650+Math.random()*500:1800+Math.random()*2600;
    const o=x.createOscillator(),g=x.createGain(),pn=x.createStereoPanner?x.createStereoPanner():null;
    o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.5,t+(big?.09:.035));
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(big?.05:.012+Math.random()*.014,t+.004);g.gain.exponentialRampToValueAtTime(.0008,t+(big?.22:.06));
    o.connect(g);if(pn){pn.pan.value=Math.random()*2-1;g.connect(pn);pn.connect(Mu.rainG)}else g.connect(Mu.rainG);
    o.start(t);o.stop(t+.3);
  }
}
function rainTo(v,sec){const x=Mu.ctx,g=Mu.rainG.gain;g.cancelScheduledValues(x.currentTime);g.setValueAtTime(g.value,x.currentTime);g.linearRampToValueAtTime(v,x.currentTime+sec)}
function startRain(){
  if(!initAudio())return;
  if(!Mu.rainG)buildRain();
  Mu.rainOn=true;rainTo(1,3);
  clearInterval(Mu.rainTimer);Mu.rainTimer=setInterval(drip,100);
  if(Mu.on&&!Mu.cur)Mu.ctx.resume();
  if(!Mu.cur){$("mus").classList.remove("hidden");paintMus()}
}
function stopRain(){Mu.rainOn=false;clearInterval(Mu.rainTimer);if(Mu.rainG)rainTo(0,2.5)}
function wake(){if(Mu.on&&Mu.ctx&&Mu.ctx.state==="suspended"&&Mu.rainOn)Mu.ctx.resume()}
["pointerdown","keydown","touchend"].forEach(e=>addEventListener(e,wake,{passive:true}));

$("mus").onclick=()=>{if(!Mu.ctx)return;Mu.on=!Mu.on;Mu.on?Mu.ctx.resume():Mu.ctx.suspend();paintMus()};

$("start").onclick=()=>{startRain();who=place=scene=null;log=[];tags=[];reflect="";$("cover").classList.add("hidden");$("game").classList.remove("hidden");go(0)};
startRain();

/* warm the cache with the first screens (8:00 fork + the six 10:00 places) */
window.addEventListener("load",()=>setTimeout(()=>["fork","forest","sea","mall","palette","house","suitcase"].forEach(k=>{const i=new Image();i.src="images/"+k+".jpg"}),400));
