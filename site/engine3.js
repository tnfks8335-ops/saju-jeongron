function wealthText(a,male){
  const g=a.grp, j=g.재성, sik=g.식상, st=a.strength; const out=[];
  if(j===0) out.push('사주에 재물 글자가 드러나 있지 않아요. 돈을 직접 쫓기보다 실력과 신용을 먼저 쌓으면 재물이 뒤따라오는 구조예요. 들어온 돈이 새지 않도록 자동 저축처럼 정해진 규칙을 만들어 두면 큰 도움이 돼요.');
  else if(j>=3 && st==='신약') out.push('재물의 기회는 많은데 그것을 담을 그릇이 조금 작은 구조예요. 돈이 들어올 일은 자주 생기지만 지키기가 어려울 수 있으니, 무리한 투자나 보증은 피하고 확실한 것 위주로 가져가세요.');
  else if(j>=3) out.push('재물 글자가 많고 그것을 다룰 힘도 있어 돈의 흐름을 크게 굴릴 수 있는 사주예요. 사업, 투자, 영업처럼 돈이 직접 움직이는 분야에서 수완을 발휘해요.');
  else if(st==='신강') out.push('재물을 다루는 힘이 튼튼해 벌어들이는 능력이 좋아요. 기회가 왔을 때 과감하게 잡으면 재산을 크게 늘릴 수 있어요.');
  else out.push('재물운이 적당히 자리 잡고 있어요. 한 번에 크게 벌기보다 꾸준히 모아 가는 방식이 잘 맞고, 시간이 지날수록 재산이 단단해져요.');
  if(sik>=2) out.push('재능과 기술이 돈으로 이어지는 흐름이 있어, 내가 잘하는 것을 상품으로 만들면 수입이 늘어요.');
  if(g.비겁>=3) out.push('주변 사람에게 돈이 나가기 쉬우니 돈거래와 동업은 문서로 분명히 해 두세요.');
  return out.join(' ');
}
function careerText(a){
  const g=a.grp; const order=Object.entries(g).sort((x,y)=>y[1]-x[1]);
  const T={
    관성:'조직 안에서 인정받는 힘이 강해요. 공무원, 공기업, 대기업, 관리직처럼 체계와 규칙이 분명한 곳에서 꾸준히 올라가는 타입이에요.',
    식상:'표현하고 만들어 내는 재능이 두드러져요. 창작, 콘텐츠, 강의, 기술, 영업처럼 내 손과 말로 결과를 내는 일, 혹은 프리랜서가 잘 맞아요.',
    인성:'배우고 익히는 힘이 깊어요. 교육, 연구, 상담, 의료, 자격증이 필요한 전문직처럼 지식을 쌓아 인정받는 길이 잘 맞아요.',
    재성:'현실 감각과 돈의 흐름을 읽는 눈이 있어요. 사업, 금융, 유통, 부동산, 기획처럼 성과가 숫자로 드러나는 분야에서 빛나요.',
    비겁:'독립심과 승부욕이 강해요. 남 밑에 있기보다 내 일을 꾸리는 창업, 운동, 경쟁이 있는 분야, 뜻 맞는 사람과 함께하는 일이 잘 맞아요.'
  };
  let s=T[order[0][0]];
  if(order[1][1]>=2 && order[1][1]>=order[0][1]-1) s+=' 여기에 '+({관성:'조직력',식상:'표현력',인성:'전문성',재성:'수완',비겁:'추진력'})[order[1][0]]+'도 함께 갖추고 있어 두 가지를 섞은 일에서 특히 강해요.';
  if(g.관성===0) s+=' 정해진 틀에 매이는 것을 답답해할 수 있으니, 자율성이 보장되는 환경을 고르는 것이 좋아요.';
  return s;
}
function loveText(a,male,P){
  const g=a.grp; const n=male?g.재성:g.관성; const who=male?'아내와 연인을 뜻하는 재물(재성)':'남편과 연인을 뜻하는 관(관성)';
  let s;
  if(n===0) s=`사주에 ${who} 글자가 드러나 있지 않아요. 인연이 저절로 찾아오기보다 내가 움직일 때 닿는 편이라, 모임이나 소개처럼 적극적인 만남이 도움이 돼요. 늦게 만난 인연이 오히려 오래가요.`;
  else if(n===1) s=`${who} 글자가 하나로 뚜렷해요. 여러 사람보다 한 사람에게 깊이 마음을 주는 타입이고, 좋은 인연을 만나면 오래 안정적으로 이어 가요.`;
  else s=`${who} 글자가 여럿이라 이성에게 인기가 많고 인연의 기회가 자주 와요. 그만큼 선택이 중요하니 처음의 설렘보다 오래 함께할 수 있는 사람인지 천천히 살펴보세요.`;
  s+=' '+ILJI_SPOUSE[S.tenGod(P.day.s,S.JI_MAIN[P.day.b])];
  return s;
}
function healthText(a){
  const el=a.el; let mx=0,mn=0; el.forEach((v,i)=>{if(v>el[mx])mx=i; if(v<el[mn])mn=i;});
  let s=`오행 가운데 ${EL_INFO[mn].nm} 기운이 가장 약해서 ${EL_INFO[mn].organ} 쪽을 먼저 챙기는 것이 좋아요.`;
  if(el[mx]>=4) s+=` 또 ${EL_INFO[mx].nm} 기운이 넘쳐서 ${EL_INFO[mx].organ}에 무리가 가기 쉬우니 과로를 조심하세요.`;
  s+=` 생활 속에서는 ${EL_INFO[a.yong].act}처럼 ${EL_INFO[a.yong].nm} 기운을 채우는 습관이 몸과 마음의 균형을 잡아 줘요.`;
  return s;
}
const yr=s=>s.replace(/이달의/g,'올해의').replace(/이달에는/g,'올해에는').replace(/이달은/g,'올해는').replace(/이달에/g,'올해에').replace(/이달 /g,'올해 ').replace(/이달/g,'올해').replace(/달이에요/g,'해예요').replace(/좋은 달/g,'좋은 해');
const YANGIN={0:3,2:6,4:6,6:9,8:0};
const GOEGANG=['庚辰','庚戌','壬辰','壬戌','戊戌'];
const NATAL_US={
 장생:'새로운 것을 받아들이는 힘이 좋고 어디서든 귀여움과 도움을 받는',목욕:'멋을 알고 감각이 뛰어나지만 마음이 자주 바뀌는',관대:'자존심과 의욕이 강해 앞장서기를 좋아하는',건록:'스스로 일어서는 자립심이 강하고 실속 있는',제왕:'기운이 왕성하고 리더십이 강한',쇠:'노련하고 차분하며 판단이 신중한',병:'감수성이 풍부하고 남을 잘 돌보는',사:'생각이 깊고 한 가지에 몰두하는',묘:'아끼고 모으는 데 능하며 속이 깊은',절:'변화가 많고 새로운 길을 개척하는',태:'꿈과 아이디어가 많고 순수한',양:'보살핌 속에서 차근차근 성장하는'
};
const STAGE=[['year','초년','어린 시절과 10대'],['month','청년','20~30대와 사회생활'],['day','중년','40~50대와 가정'],['hour','말년','60대 이후와 자녀']];
const STAGE_G={
 비겁:'형제, 친구, 동료의 영향이 큰 시기예요. 경쟁 속에서 스스로 서는 법을 배우고, 독립심이 자라요.',
 식상:'재능과 표현력이 드러나는 시기예요. 하고 싶은 것이 많고, 내 손으로 무언가를 만들어 내며 즐거움을 얻어요.',
 재성:'현실 감각이 자라고 재물과 관련된 일이 중심이 되는 시기예요. 부지런히 움직인 만큼 손에 쥐는 것이 생겨요.',
 관성:'책임과 규칙 속에서 자리를 잡는 시기예요. 조직이나 사회에서 인정받으며 이름을 얻어요.',
 인성:'배움과 보살핌이 함께하는 시기예요. 어른이나 스승의 도움을 받고, 마음의 안정 속에서 실력을 쌓아요.'
};
const STAGE_G2={
 비겁:'혼자 힘으로 길을 열어 가는 때예요. 남과 견주며 자존심이 자라고, 뜻 맞는 동료가 큰 힘이 돼요.',
 식상:'내 안의 끼와 생각을 마음껏 펼치는 때예요. 말과 손재주로 사람들의 인정을 받고, 새로운 시도가 즐거움이 돼요.',
 재성:'돈과 현실을 다루는 감각이 무르익는 때예요. 계획을 숫자로 옮기는 힘이 생겨 실속 있는 결과를 거둬요.',
 관성:'맡은 자리에서 책임을 다하며 이름을 알리는 때예요. 규칙 안에서 신뢰를 쌓을수록 위치가 단단해져요.',
 인성:'지혜와 경험이 깊어지는 때예요. 배운 것을 나누고 아랫사람을 이끄는 어른의 역할이 자연스럽게 주어져요.'
};
const PAIR_AREA={'year-month':['어린 시절의 환경','부모와 형제'],'month-day':['직장과 사회생활','가정과 배우자'],'day-hour':['나와 배우자','자녀와 앞으로의 계획'],'year-day':['집안 어른','나의 가정'],'month-hour':['사회생활','노후 계획'],'year-hour':['뿌리','말년']};
const NATAL_REL={
 hap:(a,b)=>`사주 안에서 ${a}을 뜻하는 자리와 ${b}을 뜻하는 자리가 <b>합</b>으로 묶여 있어요. 두 영역이 서로 돕는 구조라 한쪽이 힘들 때 다른 쪽이 버팀목이 되어 줘요.`,
 chung:(a,b)=>`사주 안에서 ${a}을 뜻하는 자리와 ${b}을 뜻하는 자리가 <b>충</b>으로 부딪혀요. 두 영역 사이에서 갈등하거나 이동, 변화가 잦을 수 있어요. 대신 변화에 강하고 새로운 환경에 빨리 적응하는 힘이 생겨요.`,
 hyung:(a,b)=>`사주 안에서 ${a}을 뜻하는 자리와 ${b}을 뜻하는 자리가 <b>형</b>을 이뤄요. 스스로에게 엄격하고 문제를 날카롭게 짚어 내는 능력이 있어 법, 의료, 감사처럼 바로잡는 일에 재능이 있어요. 다만 그 날카로움이 나 자신을 다치게 하지 않도록 쉬어 가세요.`,
 wonjin:(a,b)=>`사주 안에서 ${a}을 뜻하는 자리와 ${b}을 뜻하는 자리가 <b>원진</b>을 이뤄요. 가까운 사이일수록 서운함이 쌓이기 쉬우니, 마음을 표현하는 습관이 관계를 지켜 줘요.`
};
const NSINSAL={
 도화:'사주에 <b>도화살</b>이 있어요. 사람을 끄는 매력과 끼가 있어 인기가 많고, 예술, 방송, 서비스, 영업처럼 사람 앞에 서는 일에서 빛나요. 연애에서는 인연이 많은 만큼 신중한 선택이 중요해요.',
 역마:'사주에 <b>역마살</b>이 있어요. 한곳에 머무르기보다 움직이며 기회를 잡는 타입이에요. 여행, 출장, 이사, 해외와 인연이 깊고, 무역, 운송, 영업, 여행업처럼 이동이 많은 일과 잘 맞아요.',
 화개:'사주에 <b>화개살</b>이 있어요. 예술, 학문, 종교, 철학처럼 정신적인 세계에 끌리고, 혼자 깊이 파고드는 집중력이 뛰어나요. 연구, 글쓰기, 예술 분야에서 남다른 성과를 낼 수 있어요.',
 천을귀인:'사주에 <b>천을귀인</b>이 있어요. 가장 좋은 귀인의 기운으로, 살면서 어려운 고비마다 도와주는 사람이 나타나요. 위기가 기회로 바뀌는 복이 있으니 사람과의 인연을 소중히 하세요.',
 문창귀인:'사주에 <b>문창귀인</b>이 있어요. 머리가 총명하고 글과 학문에 재능이 있어, 시험, 자격증, 글쓰기에서 좋은 결과를 얻기 쉬워요.',
 양인:'사주에 <b>양인</b>이 있어요. 칼처럼 강한 기운이라 결단력과 추진력이 대단하고, 위기에서 오히려 강해져요. 군인, 경찰, 의사, 운동선수처럼 강한 기운을 쓰는 일에 잘 맞지만, 성격이 급해지지 않도록 다스리는 것이 중요해요.',
 괴강:'일주가 <b>괴강</b>이에요. 기운이 매우 강하고 총명하며, 남다른 카리스마로 큰일을 해내는 힘이 있어요. 다만 고집이 세서 주변과 부딪히기 쉬우니 부드러움을 함께 갖추면 크게 성공해요.'
};
const EL_JOB=['교육, 출판, 디자인, 패션, 원예, 의류','방송, 미디어, IT, 광고, 요식업, 뷰티','부동산, 건설, 중개, 컨설팅, 농업, 공공기관','금융, 법률, 기계, 의료, 군경, 회계','무역, 유통, 물류, 여행, 연구, 상담'];
const POS_JAE={year:'조상이나 집안에서 물려받는 재물 복이 있어요.',month:'직장과 사회생활을 통해 꾸준히 재물을 모으는 구조예요.',day:'스스로 일군 재물이 내 곁에 오래 머물고, 배우자를 통해 재물이 늘기도 해요.',hour:'시간이 갈수록 재물이 늘어 말년에 넉넉해지는 구조예요.'};
const POS_SPOUSE={year:'배우자 인연이 어린 시절 환경이나 오래된 인맥에서 닿기 쉬워요.',month:'배우자 인연이 직장이나 사회 활동 속에서 닿기 쉬워요.',day:'배우자 별이 배우자 자리 가까이에 있어 부부 인연이 깊고 단단해요.',hour:'인연이 늦게 닿는 편이지만 늦게 만난 인연이 오래가요.'};
function natalDeep(a,male){
  const P=a.P, ds=P.day.s; const keys=['year','month','day','hour'].filter(k=>P[k]);
  // 신살
  const ss=new Set();
  for(const k of keys){const b=P[k].b;
    for(const base of [P.day.b,P.year.b]) for(const x of sinsalOf(base,b)) if(!(k==='day'&&base===P.day.b)&&!(k==='year'&&base===P.year.b)) ss.add(x);
    if(CHEONEUL[ds].includes(b))ss.add('천을귀인'); if(MUNCHANG[ds]===b)ss.add('문창귀인'); if(YANGIN[ds]===b)ss.add('양인');}
  if(GOEGANG.includes(P.day.gan+P.day.ji))ss.add('괴강');
  // 원국 내 관계
  const rels=[]; for(let i=0;i<keys.length;i++)for(let j=i+1;j<keys.length;j++){const x=keys[i],y=keys[j];
    for(const t of jiRels(P[x].b,P[y].b)) if(NATAL_REL[t]) rels.push({x,y,t});}
  const stemHaps=[]; for(let i=0;i<keys.length;i++)for(let j=i+1;j<keys.length;j++) if(ganHap(P[keys[i]].s,P[keys[j]].s)) stemHaps.push([keys[i],keys[j]]);
  // 운성
  const us={}; keys.forEach(k=>us[k]=UNSEONG[unseong(ds,P[k].b)]);
  // 재성·배우자 위치
  const posOf=grp=>keys.filter(k=>(k!=='day'&&S.TG_GROUP[S.tenGod(ds,P[k].s)]===grp)||S.TG_GROUP[S.tenGod(ds,S.JI_MAIN[P[k].b])]===grp);
  const jaePos=posOf('재성'), spPos=posOf(male?'재성':'관성');
  // 시기별
  const stages=STAGE.filter(([k])=>P[k]).map(([k,nm,desc])=>{const g1=k==='day'?S.TG_GROUP[S.tenGod(ds,S.JI_MAIN[P[k].b])]:S.TG_GROUP[S.tenGod(ds,P[k].s)];
    const u=us[k]; const strong=['장생','관대','건록','제왕'].includes(u), weak=['병','사','묘','절'].includes(u);
    const yongIn=[S.GAN_EL[P[k].s],S.JI_EL[P[k].b]].includes(a.yong);
    const gtxt=(STAGE.findIndex(s=>s[0]===k)%2?STAGE_G2:STAGE_G)[g1]; return {nm,desc,u,txt:`${gtxt} 이 자리의 12운성은 <b>${u}</b>이라 ${NATAL_US[u]} 기운이 이 시기를 이끌어요.${strong?' 기운이 힘차게 살아 있어 이 시기에 큰 성취를 이루기 쉬워요.':weak?' 기운이 조용한 편이라 겉으로 드러나는 성과보다 안으로 다지는 것이 많은 시기예요.':''}${yongIn?' 특히 이 자리에 나에게 필요한 기운(용신)이 있어 운이 밝게 열리는 시기예요.':''}`};});
  // 대운 점수
  const daeSc=a.dae.map(d=>{const t=S.tenGod(ds,d.s);return {d,t,s:tgScore(a,t,[S.GAN_EL[d.s],S.JI_EL[d.b]])+(jiRels(P.day.b,d.b).includes('chung')?-6:0)+(jiRels(P.day.b,d.b).includes('hap')?5:0)};});
  return {ss:[...ss],rels,stemHaps,us,jaePos,spPos,stages,daeSc};
}
/* 삼재 */
function samjae(yb,Y){const g=[[8,0,4],[2,6,10],[5,9,1],[11,3,7]].findIndex(x=>x.includes(yb));
  const st=[2,8,11,5][g]; const yb2=((Y-4)%12+12)%12; const d=(yb2-st+12)%12; return d<3?['들삼재','눌삼재','날삼재'][d]:null;}
const SAMJAE_TXT={
 들삼재:'2027년은 삼재가 들어오는 <b>들삼재</b>의 해예요. 삼재는 9년마다 3년 동안 찾아오는 조심의 시기로, 들삼재는 그 시작이에요. 새로운 일을 크게 벌이기보다 준비하고 점검하는 해로 삼으면 삼재를 가볍게 지나갈 수 있어요.',
 눌삼재:'2027년은 삼재가 머무는 <b>눌삼재</b>의 해예요. 삼재 3년 가운데 한가운데라 크고 작은 일이 겹치기 쉬워요. 건강과 안전, 계약과 보증을 특히 조심하고, 무리한 확장은 피하세요.',
 날삼재:'2027년은 삼재가 나가는 <b>날삼재</b>의 해예요. 3년의 삼재가 마무리되는 해라 그동안 막혔던 일이 하나씩 풀리기 시작해요. 다만 끝까지 방심하지 말고, 하반기로 갈수록 새 출발을 준비하세요.'
};
function yearExtras(A,me,g,gB,ss,rk,W){
  const male=me.male, loveG=male?'재성':'관성', YE=EL_INFO[A.yong];
  const mx=[],lx=[],wx=[];
  if(g==='재성'||gB==='재성') mx.push(A.strength==='신약'?`다만 내 사주는 재물을 감당하는 힘이 약한 편이라, ${W} 들어오는 돈이 클수록 나누어 관리하고 무리한 확장은 피하세요.`:A.strength==='신강'?`내 사주는 재물을 다룰 힘이 충분해서 ${W} 찾아온 기회를 적극적으로 잡아도 좋아요.`:'재물을 다루는 힘과 들어오는 재물의 균형이 맞아 무리 없이 재산을 늘릴 수 있어요.');
  if(g==='비겁'||gB==='비겁') mx.push('비겁의 기운이 함께해 가까운 사람과 얽힌 돈이 새어 나가기 쉬워요. 보증과 동업은 특히 신중하세요.');
  if(g==='식상'||gB==='식상') mx.push('식상이 재물을 낳는 구조라 내 재능과 기술을 돈으로 바꾸는 일이 잘 풀려요.');
  if(ss.includes('역마')) mx.push('역마의 기운이 있어 이동, 출장, 먼 거래처, 온라인 판매처럼 범위를 넓히는 돈벌이에 기회가 있어요.');
  if(ss.includes('천을귀인')) mx.push('천을귀인이 함께해 돈 문제로 곤란할 때 도와줄 사람이 나타나요.');
  if(rk('chung').includes('month')) mx.push('월지와 충이 있어 직장이나 사업장 쪽 수입에 변동이 생길 수 있으니 고정 지출을 미리 점검해 두세요.');
  mx.push(`재물운을 끌어올리려면 지갑, 통장, 업무 공간에 ${YE.color} 계열을 두고, ${YE.dir} 방향의 기회에 관심을 가져 보세요.`);
  if(g===loveG||gB===loveG) lx.push(male?`${W} 남성에게 아내와 연인을 뜻하는 <b>재성</b>이 들어와 이성 인연이 강해져요. 솔로라면 진지한 만남이, 연인이 있다면 결혼 이야기가 자연스럽게 나올 수 있어요.`:`${W} 여성에게 남편과 연인을 뜻하는 <b>관성</b>이 들어와 이성 인연이 강해져요. 믿음직한 사람이 다가오고, 연인이 있다면 앞날을 약속하기 좋은 흐름이에요.`);
  else if(!male&&(g==='식상'||gB==='식상')) lx.push('여성에게 식상은 표현과 매력, 그리고 자녀의 기운이에요. 내 마음을 솔직하게 표현할수록 관계가 좋아지고, 출산이나 자녀와 관련된 기쁜 소식이 있을 수 있어요.');
  else if(male&&(g==='관성'||gB==='관성')) lx.push('남성에게 관성은 책임과 자녀의 기운이에요. 연애에서는 진지한 태도가 매력으로 보이고, 자녀와 관련된 일에 신경 쓸 일이 생길 수 있어요.');
  if(ss.includes('도화')) lx.push(SINSAL_TEXT.도화.love);
  if(rk('chung').includes('day')) lx.push('배우자 자리인 일지가 충을 맞아 연인이나 배우자와 생활 방식 문제로 부딪히기 쉬워요. 큰 결정은 충분히 대화한 뒤에 하세요.');
  if(rk('hap').includes('day')) lx.push('배우자 자리인 일지가 합을 이뤄 연인과의 관계가 한층 깊어지고, 인연이 맺어지기 좋아요.');
  if(rk('wonjin').includes('day')) lx.push('일지가 원진을 맞아 가까운 사이에서 서운함이 쌓이기 쉬워요. 오해는 그날 안에 푸세요.');
  if(g==='관성'||gB==='관성') wx.push('관성의 기운이 있어 승진, 평가, 책임 있는 역할이 주어져요. 원칙대로 처리할수록 인정받아요.');
  if(g==='식상'||gB==='식상') wx.push('식상의 기운이 있어 아이디어와 결과물로 실력을 증명하기 좋아요.');
  if(g==='인성'||gB==='인성') wx.push('인성의 기운이 있어 공부, 자격증, 시험, 문서 계약에 유리해요.');
  for(const k of ['문창귀인','화개','역마']) if(ss.includes(k)&&SINSAL_TEXT[k].work) wx.push(yr(SINSAL_TEXT[k].work));
  if(rk('chung').includes('month')) wx.push('사회 자리인 월지가 충을 맞아 이직, 부서 이동, 사업 방향 전환처럼 일의 자리에 변화가 생기기 쉬워요. 미리 준비한 사람에게는 오히려 도약의 기회예요.');
  if(rk('hap').includes('month')) wx.push('월지와 합을 이뤄 동료, 거래처와 손발이 잘 맞아 협업에서 큰 성과가 기대돼요.');
  return {mx,lx,wx};
}
function yearDeep(A,me,Y){
  const ds=A.P.day.s; const yp=S.yearPillar(Y);
  const tg=S.tenGod(ds,yp.s), tgB=S.tenGod(ds,S.JI_MAIN[yp.b]), g=S.TG_GROUP[tg], gB=S.TG_GROUP[tgB];
  const us=unseong(ds,yp.b);
  const ss=[...new Set([...sinsalOf(A.P.day.b,yp.b),...sinsalOf(A.P.year.b,yp.b)])];
  if(CHEONEUL[ds].includes(yp.b))ss.push('천을귀인'); if(MUNCHANG[ds]===yp.b)ss.push('문창귀인');
  const rels=[]; for(const k of ['year','month','day','hour']){const p=A.P[k]; if(!p)continue; for(const t of jiRels(p.b,yp.b))rels.push({k,t});}
  const rk=t=>rels.filter(r=>r.t===t).map(r=>r.k);
  const mEl=[S.GAN_EL[yp.s],S.JI_EL[yp.b]], gis=gisinOf(A);
  const yongHit=mEl.filter(x=>x===A.yong).length, gisHit=mEl.filter(x=>x===gis).length;
  const months=[]; for(let m=1;m<=12;m++) months.push(monthReading(A,me,Y,m));
  const h1=months.slice(0,6).reduce((s,x)=>s+x.sc,0)/6, h2=months.slice(6).reduce((s,x)=>s+x.sc,0)/6;
  const sj=samjae(A.P.year.b,Y);
  const age=Y-me.y; let dae=null; A.dae.forEach(d=>{if(age>=d.age&&age<d.age+10)dae=d;});
  const T=NY_TEXT[tg], YE=EL_INFO[A.yong], GE=EL_INFO[gis];
  const P1=[T[0]];
  P1.push(yr(BR_TG[tgB])+(gB===g?' 하늘과 땅이 같은 기운을 가리켜서 올해의 주제가 아주 뚜렷하게 드러나요.':` 하늘의 ${tg}와 땅의 ${tgB}가 함께 작용해서, 상반기와 하반기, 또는 겉과 속의 흐름이 조금 다르게 느껴질 수 있어요.`));
  P1.push(yr(US_TEXT[us]));
  if(yongHit) P1.push(`올해는 내 사주에 가장 필요한 <b>${YE.nm}</b> 기운(용신)이 ${yongHit===2?'하늘과 땅 모두에서':''} 들어와요. 오래 막혀 있던 일이 풀리고, 결정한 일에 힘이 실리는 해예요. 미뤄 둔 큰 계획이 있다면 올해 움직이세요.`);
  else if(gisHit) P1.push(`올해는 내 사주에 이미 넘치거나 부담이 되는 <b>${GE.nm}</b> 기운이 더해져요. 열심히 하는데도 결과가 더디게 느껴질 수 있으니, 목표를 작게 나누고 속도를 조절하는 것이 좋아요.`);
  if(dae){const dt=S.tenGod(ds,dae.s); P1.push(`큰 흐름으로 보면 2027년은 ${dae.ganK}${dae.jiK} 대운(${dae.age}~${dae.age+9}세, ${DAE_KW[dt]}) 안에 있어요. ${S.TG_GROUP[dt]===g?'10년의 흐름과 올해의 기운이 같은 방향을 가리켜, 인생의 방향이 크게 바뀌는 전환점이 될 수 있어요.':'10년의 큰 흐름 위에 올해의 기운이 더해지는 해라, 큰 방향은 지키되 올해 들어온 기회를 잡는 것이 중요해요.'}`);}
  P1.push(Math.abs(h1-h2)<2?'상반기와 하반기의 운이 고르게 이어지는 해라, 꾸준함이 가장 큰 무기예요.':h1>h2?'<b>상반기</b>에 운이 더 밝아요. 중요한 계획은 상반기 안에 시작하고, 하반기에는 거둔 것을 지키는 데 집중하세요.':'<b>하반기</b>로 갈수록 운이 밝아져요. 상반기에는 준비와 점검에 집중하고, 큰 결정은 하반기에 하는 것이 유리해요.');
  const P2=[];const seen=new Set();
  for(const r of rels){const key=r.t+r.k; if(seen.has(key))continue; seen.add(key); P2.push(yr(REL_TXT[r.t]({pos:POS_NM[r.k],area:POS_AREA[r.k]})).replace('올해의 지지가','올해의 지지(未)가'));}
  if(ganHap(ds,yp.s)) P2.push(`올해의 천간(丁)은 나를 뜻하는 일간(${A.P.day.gan})과 <b>천간합</b>을 이뤄요. 마음을 끄는 사람이나 좋은 제안이 다가오고, 계약과 약속이 맺어지기 쉬운 해예요.`);
  if(has(STEM_CHUNG,ds,yp.s)) P2.push(`올해의 천간(丁)은 일간(${A.P.day.gan})과 부딪히는 <b>천간충</b>이에요. 뜻하지 않은 반대나 갈등이 생길 수 있으니 정면 승부보다 우회하는 지혜가 필요해요.`);
  ss.forEach(k=>P2.push(`<b>${SINSAL_TEXT[k].nm}</b>: ${yr(SINSAL_TEXT[k].gen)}`));
  if(!P2.length) P2.push('올해의 기운은 내 사주와 특별히 부딪히거나 묶이는 곳이 없어요. 외부 변수 없이 내 계획대로 흘러가기 좋은 해라, 스스로 정한 목표에 집중하면 그만큼 결과가 돌아와요.');
  const X=yearExtras(A,me,g,gB,ss,rk,'올해');
  const el2=[...A.el]; mEl.forEach(x=>el2[x]++); const hx=[];
  el2.forEach((v,i)=>{if(v>=4)hx.push(`올해는 ${EL_INFO[i].nm} 기운이 넘쳐 ${EL_INFO[i].organ} 쪽에 무리가 가기 쉬워요.`)});
  let low=0; el2.forEach((v,i)=>{if(v<el2[low])low=i}); if(el2[low]===0)hx.push(`${EL_INFO[low].nm} 기운이 비어 있어 ${EL_INFO[low].organ} 건강을 미리 챙기세요.`);
  if(rk('chung').length)hx.push('충의 기운이 있어 이동 중 사고와 부딪힘을 조심하고, 여행이나 운전은 여유 있게 하세요.');
  if(rk('hyung').length)hx.push('형의 기운이 있어 검진, 치과, 작은 수술 같은 일이 생기기 쉬워요. 미뤄 둔 검진은 올해 상반기에 받아 두세요.');
  const quarters=[['봄','2~4월',[1,2,3]],['여름','5~7월',[4,5,6]],['가을','8~10월',[7,8,9]],['겨울','11~12월·1월',[10,11,0]]].map(([nm,rng,idx])=>{const xs=idx.map(i=>months[i]);const avg=Math.round(xs.reduce((s,x)=>s+x.sc,0)/3);const top=xs.reduce((a,b)=>b.sc>a.sc?b:a);return {nm,rng,avg,top,idx};});
  const bq=quarters.reduce((a,b)=>b.avg>a.avg?b:a);
  const kws=[DAE_KW[tg].split('·')[0],DAE_KW[tgB].split('·')[1]||DAE_KW[tgB],ss[0]?SINSAL_TEXT[ss[0]].nm:(yongHit?'용신의 해':UNSEONG[us])];
  return {tg,tgB,sc:null,P1,P2,X,hx,quarters,bq,months,sj,kws,rels,ss,us};
}
/* ===== PDF 리포트 ===== */
