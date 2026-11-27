const questions = [
 {id:'meals',title:'하루에 보통 몇 끼를 먹나요?',options:['1끼 이하','2끼','3끼','3끼 이상']},
 {id:'breakfast',title:'아침 식사를 얼마나 자주 하나요?',options:['거의 먹지 않음','주 1~2회','주 3~4회','거의 매일']},
 {id:'variety',title:'평소 음식을 골고루 먹는 편인가요?',options:['매우 편식하는 편','좋아하는 음식 위주','대체로 골고루','매우 골고루']},
 {id:'vegetables',title:'채소를 얼마나 자주 섭취하나요?',options:['거의 먹지 않음','주 1~2회','하루 1회 정도','매 끼니 섭취']},
 {id:'regular',title:'식사 시간은 얼마나 규칙적인가요?',options:['매우 불규칙함','대체로 불규칙함','대체로 규칙적','매우 규칙적']},
 {id:'water',title:'하루에 물을 얼마나 마시나요?',options:['1L 미만','약 1~2L','2L 이상']},
 {id:'snack',title:'간식이나 야식을 얼마나 자주 먹나요?',options:['거의 먹지 않음','주 1~2회','주 3~4회','거의 매일']},
 {id:'delivery',title:'외식이나 배달 음식을 얼마나 자주 먹나요?',options:['거의 먹지 않음','주 1~2회','주 3~4회','거의 매일']}
];
const meals = {
 breakfast:[
  {id:'b1',name:'달걀 치즈 샌드위치',type:'간편식',img:'img/food_01.svg',tags:['단백질','탄수화물','칼슘'],desc:'통밀빵과 달걀, 치즈에 과일이나 우유를 곁들여 간편하게 먹을 수 있어요.',reason:'아침을 거르기 쉬운 날에도 준비와 섭취가 간편한 메뉴예요.',ingredients:['달걀','치즈','우유']},
  {id:'b2',name:'든든한 생선구이 밥상',type:'일반식',img:'img/food_02.svg',tags:['단백질','식이섬유','비타민'],desc:'밥과 생선구이, 나물, 된장국으로 구성한 균형 잡힌 한 끼예요.',reason:'여러 식품군을 함께 먹으며 다양한 영양소를 섭취할 수 있어요.',ingredients:['생선','된장']}
 ],
 lunch:[
  {id:'l1',name:'닭고기 채소 덮밥',type:'간편식',img:'img/food_03.svg',tags:['단백질','식이섬유','비타민'],desc:'닭고기와 당근, 애호박, 버섯 등을 밥과 함께 먹는 메뉴예요.',reason:'채소를 한 그릇에 담아 채소 섭취를 늘리기 좋아요.',ingredients:['닭고기','당근','애호박','버섯']},
  {id:'l2',name:'고등어구이 정식',type:'일반식',img:'img/food_04.svg',tags:['오메가-3','단백질','칼슘'],desc:'밥과 고등어구이, 두부 반찬, 나물과 국으로 구성했어요.',reason:'생선과 두부, 채소를 함께 먹을 수 있는 한 끼예요.',ingredients:['고등어','두부']}
 ],
 dinner:[
  {id:'d1',name:'두부 달걀 채소 덮밥',type:'간편식',img:'img/food_05.svg',tags:['식물성 단백질','단백질','식이섬유'],desc:'두부와 달걀, 브로콜리, 당근을 넣어 간단하게 만들 수 있어요.',reason:'간단한 조리로 단백질과 채소를 함께 챙길 수 있어요.',ingredients:['두부','달걀','브로콜리','당근']},
  {id:'d2',name:'소불고기 정식',type:'일반식',img:'img/food_06.svg',tags:['단백질','철분','식이섬유'],desc:'소불고기에 밥, 숙주나물, 시금치나물과 국을 곁들였어요.',reason:'단백질 반찬과 채소 반찬을 함께 구성한 일반식이에요.',ingredients:['소고기','숙주','시금치']}
 ]
};
let answers={};let activeMeal='breakfast';let mealPlan={};
const $=id=>document.getElementById(id);
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo({top:0,behavior:'smooth'});}
function renderQuestions(){
 $('questionList').innerHTML=questions.map((q,i)=>`<section class="question-card"><h3><span>Q${i+1}.</span>${q.title}</h3><div class="options">${q.options.map((o,j)=>`<div class="option"><input type="radio" id="${q.id}_${j}" name="${q.id}" value="${j}" ${answers[q.id]===j?'checked':''}><label for="${q.id}_${j}">${o}</label></div>`).join('')}</div></section>`).join('');
 $('questionList').querySelectorAll('input').forEach(input=>input.addEventListener('change',()=>{answers[input.name]=Number(input.value);updateProgress();}));
 updateProgress();
}
function updateProgress(){const n=questions.filter(q=>answers[q.id]!==undefined).length;$('progressText').textContent=`${n} / ${questions.length}`;$('progressBar').style.width=`${n/questions.length*100}%`;}
function has(id,vals){return vals.includes(answers[id]);}
function makeResult(){
 const good=[],improve=[];
 if(has('breakfast',[3]))good.push('아침 식사를 거의 매일 챙기고 있습니다.');
 if(has('vegetables',[2,3]))good.push('채소를 비교적 자주 섭취하고 있습니다.');
 if(has('variety',[2,3]))good.push('여러 종류의 음식을 골고루 먹으려는 편입니다.');
 if(has('regular',[2,3]))good.push('식사 시간을 비교적 규칙적으로 유지하고 있습니다.');
 if(has('water',[1,2]))good.push('하루 물 섭취량을 어느 정도 챙기고 있습니다.');
 if(!good.length)good.push('자가진단을 통해 현재 식습관을 확인하고 개선점을 찾으려는 점이 좋습니다.');
 if(has('breakfast',[0,1]))improve.push('아침 식사 빈도가 낮습니다. 바나나, 우유, 샌드위치처럼 간편한 음식부터 시작해 보세요.');
 if(has('vegetables',[0,1]))improve.push('채소 섭취가 부족할 수 있습니다. 한 끼에 채소 반찬 한 가지를 추가해 보세요.');
 if(has('variety',[0,1]))improve.push('먹는 음식의 종류가 제한적일 수 있습니다. 익숙한 음식에 새로운 재료를 조금씩 더해 보세요.');
 if(has('regular',[0,1]))improve.push('식사 시간이 불규칙합니다. 가능한 일정한 시간에 식사하도록 계획해 보세요.');
 if(has('meals',[0,1]))improve.push('하루 식사 횟수가 적은 편입니다. 끼니를 거르지 않도록 간단한 식사 계획을 세워 보세요.');
 if(has('water',[0]))improve.push('물 섭취가 부족할 수 있습니다. 물병을 가까이 두고 조금씩 자주 마셔 보세요.');
 if(has('snack',[3]))improve.push('간식이나 야식 빈도가 높습니다. 식사 시간을 규칙적으로 하고 간식은 과일 등으로 조절해 보세요.');
 if(has('delivery',[3]))improve.push('외식과 배달 음식이 잦습니다. 메뉴를 고를 때 채소 반찬과 단백질 식품을 함께 선택해 보세요.');
 if(!improve.length)improve.push('현재 식습관을 유지하면서 식품군을 다양하게 구성하고 규칙적인 식사를 이어가 보세요.');
 const count=improve.length;const title=count>=4?'식습관 개선에 조금 더 신경 써봐요':count>=2?'건강한 식습관을 만들어 가는 중이에요':'좋은 식습관을 잘 유지하고 있어요';
 $('resultSummary').innerHTML=`<div class="result-label">나의 식습관 유형</div><h3>${title}</h3><p>확인된 개선 항목 ${count}가지 · 나에게 맞는 실천 방법을 확인해 보세요.</p>`;
 $('strengthList').innerHTML=good.map(x=>`<li>${x}</li>`).join('');$('improveList').innerHTML=improve.map(x=>`<li>${x}</li>`).join('');
 $('firstTip').textContent=improve[0];
}
function choosePlan(){
 const style=$('mealStyle').value;const avoid=$('avoidFood').value.trim().toLowerCase();
 const lowVeg=has('vegetables',[0,1]),skipBreakfast=has('breakfast',[0,1]),picky=has('variety',[0,1]),irregular=has('regular',[0,1]),delivery=has('delivery',[2,3]);
 mealPlan={};
 Object.keys(meals).forEach(key=>{
  let options=meals[key].map(x=>({...x}));
  if(style==='quick')options.sort((a,b)=>(a.type==='간편식'?-1:1));
  if(style==='meal')options.sort((a,b)=>(a.type==='일반식'?-1:1));
  options.forEach(item=>{
   if(lowVeg&&item.ingredients.some(x=>['당근','애호박','버섯','브로콜리','숙주','시금치'].includes(x)))item.reason='채소 섭취를 늘릴 수 있도록 채소가 포함된 메뉴로 골랐어요.';
   if(picky)item.reason='익숙한 재료부터 시작해 새로운 식재료를 조금씩 시도해 보세요.';
   if(irregular)item.reason='식사 준비가 어렵지 않도록 한 끼 메뉴를 미리 정해 규칙적으로 먹는 데 활용해 보세요.';
   if(delivery&&key!=='breakfast')item.reason='배달 음식 대신 집이나 학교에서 선택할 수 있는 균형 잡힌 한 끼 예시예요.';
  });
  if(avoid){
   const terms=avoid.split(/[,，、/\s]+/).filter(Boolean);
   options=options.map(item=>{
    const hit=item.ingredients.some(ing=>terms.some(t=>ing.toLowerCase().includes(t)));
    if(hit){item.name='대체 메뉴를 선택해 주세요';item.desc='입력한 회피 식재료가 포함될 수 있어 이 메뉴는 추천하지 않습니다. 해당 재료를 제외하거나 안전한 대체 식품으로 바꾸어 주세요.';item.reason='알레르기가 있는 경우 성분표와 조리 과정의 교차접촉 여부까지 반드시 확인해야 합니다.';item.tags=['재료 확인 필요'];}
    return item;
   });
  }
  mealPlan[key]=options;
 });
 if(skipBreakfast)mealPlan.breakfast[0].reason='아침 식사를 거르지 않도록 준비가 간단한 메뉴를 우선 추천했어요.';
}
function renderMeal(key){
 activeMeal=key;document.querySelectorAll('.meal-tab').forEach(b=>b.classList.toggle('active',b.dataset.meal===key));
 const names={breakfast:'아침',lunch:'점심',dinner:'저녁'};
 $('mealIntro').textContent=`자가진단 답변과 식사 선호를 반영한 ${names[key]} 메뉴예요.`;
 $('mealCards').innerHTML=mealPlan[key].map(item=>`<article class="meal-card"><img src="${item.img}" alt="${item.name}" onerror="this.style.display='none'"><div class="meal-content"><div class="meal-type">${item.type}</div><h3>${item.name}</h3><div class="tags">${item.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div><p>${item.desc}</p><p class="meal-reason"><strong>추천 이유</strong> · ${item.reason}</p></div></article>`).join('');
}
$('startBtn').addEventListener('click',()=>{renderQuestions();show('quiz');});
$('backHome').addEventListener('click',()=>show('home'));
$('quizForm').addEventListener('submit',e=>{e.preventDefault();const missing=questions.filter(q=>answers[q.id]===undefined);if(missing.length){$('formError').textContent=`아직 답변하지 않은 질문이 ${missing.length}개 있습니다. 모든 질문에 답해 주세요.`;const card=document.querySelector(`[name="${missing[0].id}"]`);card?.scrollIntoView({behavior:'smooth',block:'center'});return;}$('formError').textContent='';makeResult();choosePlan();show('result');});
$('toMeals').addEventListener('click',()=>{renderMeal('breakfast');show('meals');});
document.querySelectorAll('.meal-tab').forEach(b=>b.addEventListener('click',()=>renderMeal(b.dataset.meal)));
$('toEducation').addEventListener('click',()=>show('education'));
function restart(){answers={};mealPlan={};$('mealStyle').value='any';$('avoidFood').value='';$('formError').textContent='';renderQuestions();show('home');}
$('restartBtn').addEventListener('click',restart);$('brandHome').addEventListener('click',e=>{e.preventDefault();show('home');});
