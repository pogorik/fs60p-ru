const close='Закрыть',color='Цвет',model='Модель',weight='146 г';
const meta={title:'FS 60P — автоматические часы',description:'FS 60P — механика времени в каждой детали'};
const cursor={hold:'УДЕРЖИВАЙТЕ,<br />ЧТОБЫ ИЗУЧИТЬ',selectModel:'ВЫБРАТЬ<br />МОДЕЛЬ',swap:'СМЕНИТЬ'};
const colors={silver:'Сталь',black:'Чёрный',gold:'Золото',rose:'Розовое золото'};
const timeless={firstLabel:'Хронограф',firstText:'Современный взгляд на хронограф: точная механика и выразительный дизайн. Каждая секунда — в центре внимания.',secondLabel:'Автоматический механизм',secondText:'Механизм с автоподзаводом поддерживает ровный ход. Его работа раскрывается в деталях циферблата.',description:'механика<br /><br>времени<br /><br>в каждом<br /><br>движении'};
const vertical={firstLabel:'Корпус и отделка',firstText:'Полированные и матовые поверхности создают тонкий контраст и по-разному отражают свет.',secondLabel:'Циферблат',secondText:'Многослойная композиция, фактура и дополнительные шкалы добавляют глубину, сохраняя удобство считывания времени.'};
const disassembly={drag:'Потяните и нажмите,<br /><span>чтобы рассмотреть</span>',click:'Нажмите,<span> чтобы рассмотреть</span>',name:'Деталь',function:'Назначение',parts:[
 {id:'tourbillon',title:'Баланс',titleText:'Баланс',description:'Регулирует ход механизма и задаёт ритм движения стрелок.'},
 {id:'mainplate',title:'Платина',titleText:'Платина',description:'Основа механизма, на которой закреплены его ключевые элементы.'},
 {id:'dial',title:'Циферблат',titleText:'Циферблат',description:'Многослойная поверхность с чёткой разметкой для удобного считывания времени.'},
 {id:'barrel',title:'Барабан',titleText:'Барабан',description:'Сохраняет энергию заводной пружины для работы часов.'},
 {id:'backplate',title:'Задняя крышка',titleText:'Задняя крышка',description:'Завершает корпус и защищает механизм.'},
 {id:'weight',title:'Ротор',titleText:'Ротор',description:'Подзаводит пружину при естественных движениях руки.'}
]};
const mechanism={title:'<span>Механическое</span><br />сердце',firstLabel:'Автоматический механизм',firstText:'Регулярные колебания баланса поддерживают точный ход.',secondLabel:'Диаметр',secondText:'60<span>мм</span>'};
const movement={firstLabel:'Автоподзавод',firstText:'Ротор преобразует движения руки в запас энергии.',secondLabel:'Надёжность',secondText:'Продуманная конструкция помогает сохранять стабильную работу.',description:'точность<br /><br>в каждом<br /><br>движении<br /><br>механизма'};
const curves={preTitle:'34 / 62',title:'Чёткие линии',description:'Изгиб циферблата и скошенные грани подчёркивают форму корпуса.'};
const watchRight={firstLabel:'Фактурный циферблат',firstText:'Чистая композиция для удобного считывания времени.',secondLabel:'Полированные стрелки',secondText:'Плавное движение стрелок раскрывает характер механизма.',thirdLabel:'Выразительный безель',thirdText:'Грани и отделка безеля придают корпусу глубину.'};
const hands={preTitle:'35 / 62',title:'Тонкий профиль',description:'Вид сбоку показывает плавный силуэт корпуса и тщательно отполированные грани.'};
const bracelet={preTitle:'36 / 62',title:'Браслет',description:'Полированные звенья сочетают прочность и комфорт, продолжая геометрию корпуса.'};
const images={description:'механика<br /><br>времени<br /><br>в каждом<br /><br>движении',firstLabel:'Классическое исполнение',firstText:'Сдержанный дизайн для каждого дня.',secondLabel:'Спортивный хронограф',secondText:'Динамичный характер и выразительные детали.'};
const partsSection={title:'<span class="grey">МОДЕЛЬ</span><br /><span>146 Г</span>'};
const parts=[['Циферблат','dial',11],['Стрелки','hands',1],['Стекло','crystal',12],['Безель','bezel',16],['Крепления','lugs',18],['Браслет','strap',34],['Застёжка','buckle',8],['Головка','crown',3],['Крышка','caseback',14],['Механизм','movement',29]].map(([name,id,grams])=>({name,id,type:'Деталь',weight:`${grams} г`}));
const all={close,color,model,weight,meta,cursor,colors,timeless,vertical,disassembly,mechanism,movement,curves,watchRight,hands,bracelet,images,partsSection,parts};
export {bracelet,close,color,colors,cursor,curves,all as default,disassembly,hands,images,mechanism,meta,model,movement,parts,partsSection,timeless,vertical,watchRight,weight};
