const DEMO={
 version:1,
 projects:[
  {id:'atlas',name:'Atlas',total:120,covered:79,criticalTotal:30,criticalCovered:25,participants:8,independent:4,flaky:2.1,baseline:45,trend:[45,48,53,58,62,66]},
  {id:'orbit',name:'Orbit',total:80,covered:42,criticalTotal:20,criticalCovered:15,participants:6,independent:3,flaky:1.5,baseline:40,trend:[40,42,45,46,49,53]},
  {id:'nova',name:'Nova',total:50,covered:22,criticalTotal:10,criticalCovered:7,participants:6,independent:3,flaky:3.2,baseline:32,trend:[32,35,36,39,42,44]}
 ],
 quests:[
  {id:'TC-1042',project:'atlas',title:'Проверить авторизацию пользователя',desc:'Проверить получение токена и обработку неверного пароля.',difficulty:'standard',kind:'test',critical:false,type:'API',skills:['http','assertions'],status:'verified'},
  {id:'TC-1087',project:'atlas',title:'Создать и удалить объект',desc:'Реализовать CRUD-проверку с управлением тестовыми данными.',difficulty:'medium',kind:'test',critical:true,type:'API',skills:['fixtures','crud'],status:'review'},
  {id:'TC-1204',project:'atlas',title:'Проверить доступ по ролям',desc:'Параметризовать матрицу прав доступа для разных ролей.',difficulty:'complex',kind:'test',critical:true,type:'API',skills:['param','auth'],status:'available'},
  {id:'TC-2041',project:'orbit',title:'Поиск и фильтрация элементов',desc:'Проверить результат поиска и обработку пустого ответа.',difficulty:'standard',kind:'test',critical:false,type:'UI',skills:['locators','waits'],status:'active'},
  {id:'TC-2180',project:'orbit',title:'Проверить контракт ответа',desc:'Проверить обязательные поля, типы и ошибочные ответы.',difficulty:'medium',kind:'test',critical:false,type:'API',skills:['contract','assertions'],status:'available'},
  {id:'ENG-017',project:'nova',title:'Устранить flaky-тест',desc:'Установить причину нестабильности и подтвердить исправление.',difficulty:'medium',kind:'engineering',critical:false,type:'Engineering',skills:['diagnostics'],status:'available'},
  {id:'TC-3012',project:'nova',title:'Проверить обязательные поля',desc:'Негативный сценарий валидации входных данных.',difficulty:'standard',kind:'test',critical:false,type:'API',skills:['assertions','http'],status:'available'},
  {id:'TC-1072',project:'atlas',title:'Проверить изменение объекта',desc:'Убедиться, что объект обновляется и возвращает новые поля.',difficulty:'standard',kind:'test',critical:false,type:'API',skills:['crud'],status:'verified'},
  {id:'TC-2002',project:'orbit',title:'Проверить вход в систему',desc:'Проверка успешного входа через интерфейс.',difficulty:'standard',kind:'test',critical:false,type:'UI',skills:['locators'],status:'merged'}
 ],
 skills:['python','git','http','assertions','crud','locators'],
 events:[
  {id:'onboarding',project:'atlas',title:'Первый запуск',phase:'milestone',xp:20,at:'2026-12-01T10:00:00Z'},
  {id:'first-mr',project:'atlas',title:'Первый принятый MR',phase:'milestone',xp:50,at:'2026-12-03T10:00:00Z'},
  {id:'atlas:TC-1042:merge',project:'atlas',questId:'TC-1042',title:'Проверить авторизацию пользователя',phase:'merge',xp:30,at:'2026-12-03T10:00:00Z'},
  {id:'atlas:TC-1042:quality',project:'atlas',questId:'TC-1042',title:'Проверить авторизацию пользователя',phase:'quality',xp:15,at:'2026-12-10T10:00:00Z'},
  {id:'atlas:TC-1072:merge',project:'atlas',questId:'TC-1072',title:'Проверить изменение объекта',phase:'merge',xp:30,at:'2026-12-09T10:00:00Z'},
  {id:'atlas:TC-1072:quality',project:'atlas',questId:'TC-1072',title:'Проверить изменение объекта',phase:'quality',xp:15,at:'2026-12-16T10:00:00Z'},
  {id:'orbit:TC-2002:merge',project:'orbit',questId:'TC-2002',title:'Проверить вход в систему',phase:'merge',xp:30,at:'2026-12-24T10:00:00Z'}
 ]
};
const SKILL_GROUPS=[
 ['Python','⌘',[['python','Базовый синтаксис'],['oop','ООП и исключения'],['async','Асинхронность']]],
 ['pytest','⚗',[['assertions','Assertions и marks'],['fixtures','Fixtures'],['param','Параметризация']]],
 ['API Automation','↔',[['http','HTTP и JSON'],['crud','CRUD-сценарии'],['auth','Авторизация'],['contract','Контрактные проверки']]],
 ['UI Automation','▣',[['locators','Локаторы'],['waits','Ожидания'],['pageobjects','Page Object']]],
 ['CI/CD','⤴',[['git','Git и MR'],['pipeline','Jenkins'],['diagnostics','Диагностика прогонов']]],
 ['Engineering','◇',[['refactor','Рефакторинг'],['review','Code review'],['mentor','Наставничество']]]
];
