const CATEGORIES = [ 
  {  
    id: "sports",  
    label: "Спорт",  
    sub: "Тренировки, экипировка",  
    img: "https://img.icons8.com/color/96/dumbbell.png", 
    ads: [ 
      { title: "🔥 Выгодный абонемент в спортзал", url: "https://fitlime.ru/?ysclid=mfzjybd7v8464605593" }, 
      { title: "👟 Купи кроссовки со скидкой", url: "https://www.sportmaster.ru/catalog/sale/obuv/" }, 
      { title: "🏋️ Экипировка для тренировок", url: "https://compressport.ru/?ysclid=mfzjw6btzr823947171" } 
    ] 
  }, 
  {  
    id: "food",    
    label: "Еда",    
    sub: "Рестораны, рецепты",  
    img: "https://img.icons8.com/color/96/hamburger.png", 
    ads: [ 
      { title: "🍕 Выгодная пицца только здесь", url: "https://dodopizza.ru/orenburg#nkank" }, 
      { title: "🥗 Быстрая доставка продуктов на дом", url: "https://samokat.ru/?utm_source=yandex_sm&utm_medium=cpc&utm_campaign=sm_samokat_god_person_rk532248gr6166_context_master_general_rus%7C112161745&utm_content=cid%7C112161745%7Cgid%7C5461398848%7Cad%7C17129413940_17129413940%7Cph_id%7C52259735935%7Crtg_id%7C52259735935%7Csrc%7Cnone_search%7Cposition_type%7Cpremium%7Cgeo%7CОренбург_48%7Cdvc%7Cdesktop%7C&utm_term=---autotargeting&yclid=1218329639129186303" }, 
      { title: "🍔 Рецепты на любой вкус", url: "https://food.ru/" } 
    ] 
  }, 
  {  
    id: "tech",    
    label: "Техника",  
    sub: "Гаджеты, софт",  
    img: "https://img.icons8.com/color/96/laptop.png", 
    ads: [ 
      { title: "💻 Новые ноутбуки 2025", url: "https://www.dns-shop.ru/catalog/17a892f816404e77/noutbuki/?ysclid=mfzkl5f1fv529331715&utm_medium=organic&utm_source=yandex&utm_referrer=https%3A%2F%2Fya.ru%2F" }, 
      { title: "📱 Оригинальная техника apple", url: "https://applehub.pro/" }, 
      { title: "🎧 Лучшие наушники", url: "https://www.sony.com" } 
    ] 
  }, 
  {  
    id: "beauty",  
    label: "Красота",  
    sub: "Косметика, уход",  
    img: "https://img.icons8.com/color/96/lipstick.png", 
    ads: [ 
      { title: "💄 Бестселлеры брендов", url: "https://rivegauche.ru/tags/sale?utm_source=yandex&utm_medium=cpc&utm_campaign=cid%3A27344891%7Ccn%3Amgcont_brand_general_p_regions&utm_content=k50id%7C0100000053771423493_53771423493%7Ccid%7C27344891%7Cgid%7C3365090145%7Caid%7C13016714398_ad4_promo_delim_18.09-21.09_mg_%7Cadp%7Cno%7Cpos%7Cpremium1%7Csrc%7Cpoisk_none%7Cdvc%7Cdesktop%7Cmain&utm_term=рив%20гош&referrer=reattribution%3D1&ybaip=1&yclid=9564636391985643519" }, 
      { title: "🌸 Уход за кожей", url: "https://goldapple.ru/uhod" }, 
      { title: "✨ Скидки на косметику", url: "https://goldapple.ru/offers" }, 
      { title: "❤️ Самые популярные ароматы", url: "https://randewoo.ru/sale?ysclid=mftsps8lsa199064667"} 
    ] 
  }, 
  {  
    id: "gaming",  
    label: "Игры",   
    sub: "Игры и киберспорт",  
    img: "https://img.icons8.com/color/96/controller.png", 
    ads: [ 
      { title: "🎮 Скидки в Steam", url: "https://store.steampowered.com" }, 
      { title: "🕹️ Игровые приставки", url: "https://market.yandex.ru/category/igrovyye-pristavki?wprid=1758814895337190-14374700805129488584-balancer-l7leveler-kubr-yp-klg-296-BAL&utm_source_service=web&clid=703&src_pof=703&icookie=aiKjTYaPUmOIpkiGi9qTH1hOB4ZGBhUxZX7FQcS5LyhqeDC0asAYofjE77WRya6vUW097KQ%252Flz7CPH6X%252BAg8cKAcvuA%253D&baobab_event_id=mfzkzayl3p" }, 
      { title: "🏆 Киберспортивные турниры мобильных игр", url: "https://cyberhero.t2.ru/cups?ysclid=mfzkvyojdo758782767" } 
    ] 
  }, 
  {  
    id: "travel",  
    label: "Путешествия",  
    sub: "Маршруты, отели",  
    img: "https://img.icons8.com/color/96/beach.png", 
    ads: [ 
      { title: "🌍 Горящие туры", url: "https://ctravl.com/?etext&yclid=16267399313113743359" }, 
      { title: "✈️ Дешёвые авиабилеты", url: "https://www.aviasales.ru/?marker=15468.ydallall2217&utm_term=купить+авиабилеты+авиосейл&utm_source=yd&utm_campaign=35060469&utm_medium=cpc&utm_content=5767034963&yclid=15976917140884422655" }, 
      { title: "🏨 Отели со скидкой", url: "https://ostrovok.ru/?utm_source=yandex&utm_term=сервис%20бронирования%20отелей&utm_medium=cpc&utm_campaign=79465252&from=sem-y7-00000000-79465252%7C5050236610%7C%7Bcreative%7D%7C41517005142%7C0%7Cno%7Ctype1%7Cdesktop%7C41517005142%7C0%7C%7C%7C41517005142%7C1%7Cpremium%7Cnone%7Csearch%7C48%7Cnone&yclid=3621591072192593919&sid=772d6e93-c685-4085-b260-7fb5ea7793aa" } 
    ] 
  } 
]; 
 
const STORAGE_KEY = "adExperimentData"; 
 
function defaultData() { 
  const obj = {}; 
  CATEGORIES.forEach(c => obj[c.id] = { clicks: 0, impressions: 0 }); 
  return { categories: obj, history: [] }; 
} 
 
let data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultData(); 
let chart = null; 
 
function saveData() { 
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); 
} 
 
function renderCategories() { 
  const el = document.getElementById("categories"); 
  el.innerHTML = ""; 
  CATEGORIES.forEach(c => { 
    const card = document.createElement("div"); 
    card.className = "cat"; 
    card.innerHTML = ` 
      <img src="${c.img}" alt="${c.label}"> 
      <div class="label">${c.label}</div> 
      <div class="sub">${c.sub}</div>`; 
    card.onclick = () => { 
      data.categories[c.id].clicks++; 
      data.history.push({ type: "click", cat: c.id, at: Date.now() }); 
      saveData(); 
      renderAds(); 
      updateChart(); 
      updateSummary(); 
    }; 
    el.appendChild(card); 
  }); 
} 
 
function renderAds() { 
  const el = document.getElementById("adFeed"); 
  el.innerHTML = ""; 
  CATEGORIES.forEach(c => { 
    const chance = data.categories[c.id].clicks + 1; 
    if (Math.random() * 5 < chance) { 
      data.categories[c.id].impressions++; 
 
      // случайное объявление из ads 
      const randomAd = c.ads[Math.floor(Math.random() * c.ads.length)]; 
 
      const ad = document.createElement("div"); 
      ad.className = "ad"; 
      ad.innerHTML = ` 
        <img src="${c.img}" alt=""> 
        <div> 
          <a href="${randomAd.url}" target="_blank" class="ad-title">${randomAd.title}</a> 
          <div class="ad-desc">Реклама, ориентированная на ваши интересы</div> 
        </div>`; 
      el.appendChild(ad); 
    } 
  }); 
  saveData(); 
} 
 
function updateChart() { 
  const ctx = document. 
  getElementById("chart").getContext("2d"); 
  const labels = CATEGORIES.map(c => c.label); 
  const clicks = CATEGORIES.map(c => data.categories[c.id].clicks); 
  const imps = CATEGORIES.map(c => data.categories[c.id].impressions); 
 
  if (chart) chart.destroy(); 
  chart = new Chart(ctx, { 
    type: "bar", 
    data: { 
      labels, 
      datasets: [ 
        { label: "Клики", data: clicks, backgroundColor: "#f06e9b" }, 
        { label: "Показы", data: imps, backgroundColor: "#ccc" } 
      ] 
    }, 
    options: { responsive: true, scales: { y: { beginAtZero: true } } } 
  }); 
} 
 
function updateSummary() { 
  const top = Object.entries(data.categories).sort((a,b)=>b[1].clicks-a[1].clicks)[0]; 
  const summary = document.getElementById("summaryText"); 
  if (!top || top[1].clicks === 0) { 
    summary.textContent = "Вы ещё не взаимодействовали с системой."; 
  } else { 
    const cat = CATEGORIES.find(c=>c.id===top[0]); 
    summary.textContent = `Алгоритм считает, что ваш главный интерес — ${cat.label}. Реклама будет всё чаще показывать похожий контент.`; 
  } 
} 
 
document.getElementById("resetBtn").onclick = function() {
  const userConfirmed = confirm("🔄 СБРОС ДАННЫХ\n\nВы уверены, что хотите удалить всю историю кликов и начать эксперимент заново?\n\n• Все клики будут обнулены\n• График очистится\n• Рекомендации сбросятся");
  
  if (userConfirmed) {
    data = defaultData();
    saveData();
    renderCategories();
    renderAds();
    updateChart();
    updateSummary();
  }
};
 
renderCategories(); 
renderAds(); 
updateChart(); 
updateSummary();
// Функция переключения страниц
function showPage(pageId) {
    // Скрыть все страницы
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Убрать активный класс со всех кнопок
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Показать выбранную страницу
    document.getElementById(pageId).classList.add('active');
    
    // Активировать соответствующую кнопку
    event.target.classList.add('active');
}