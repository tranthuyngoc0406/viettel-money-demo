(function site(assets){
  'use strict';
  const app = document.querySelector('#app');
  const modal = document.querySelector('#modal');
  const navigation = document.querySelector('#navigation');
  const menu = document.querySelector('#menu');
  const account = document.querySelector('#account');
  const money = amount => new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
  const safe = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const service = {home:'Nạp tiền điện thoại',data:'Nạp data',card:'Mua mã thẻ điện thoại'};
  const methods = {wallet:'Quét mã QR Viettel Money',atm:'Thẻ ATM / Ngân hàng nội địa',international:'Thẻ quốc tế'};
  const paymentText = {
    wallet:['wallet.webp','Quét mã trực tiếp qua ví Viettel Money','Giảm đến 50% khi thanh toán từ 30k'],
    atm:['atm.svg','Thanh toán qua tài khoản hoặc thẻ ngân hàng nội địa',''],
    international:['international.svg','Thanh toán bằng thẻ Visa, Mastercard, JCB quốc tế','Phí 2.000đ + 2% giá trị giao dịch']
  };
  const packs = {'30':'SD30 · 7GB / 7 ngày','70':'SD70 · 30GB / 30 ngày','110':'SD110 · 60GB / 30 ngày'};
  const productCards = [
    ['Di động','Nạp tiền điện thoại, data và mã thẻ.',assets.img78120250512113620113,'#vien-thong'],
    ['Mua sắm','Khám phá sản phẩm và ưu đãi.',assets.img78120250512113620116,'#san-pham'],
    ['Chất lượng online','Tìm hiểu các tiện ích số.',assets.img78120250512113620114,'#dich-vu'],
    ['Tài chính','Khám phá hệ sinh thái Viettel Money.',assets.img78120250512113620115,'#gioi-thieu']
  ];
  const news = [
    ['Chuyển tiền trên Viettel Money','Khám phá tiện ích chuyển tiền trên ứng dụng.',assets.imgDigigiftQuaTangDienTu8004002,'tin'],
    ['Nạp data cùng Viettel Money','Ưu đãi nạp data cho thuê bao Viettel.',assets.imgDigigiftQuaTangDienTu8004003,'uu-dai'],
    ['Dịch vụ số Viettel Money','Tìm hiểu thêm về các dịch vụ số.',assets.imgDigigiftQuaTangDienTu8004004,'tin']
  ];
  const demoName = 'Tú Quyên';
  const sampleRecords = [
    {id:'VM-DEMO-01',kind:'home',total:20000,success:true,carrier:'viettel',days:0,promo:false},
    {id:'VM-DEMO-02',kind:'home',total:20000,success:true,carrier:'vinaphone',days:27,promo:false},
    {id:'VM-DEMO-03',kind:'data',total:70000,success:true,carrier:'viettel',days:5,promo:true},
    {id:'VM-DEMO-04',kind:'home',total:50000,success:false,carrier:'mobifone',days:2,promo:false},
    {id:'VM-DEMO-05',kind:'home',total:20000,success:null,carrier:'viettel',days:1,promo:false},
    {id:'VM-DEMO-06',kind:'data',total:30000,success:null,carrier:'viettel',days:3,promo:true}
  ];
  const pages = {
    'gioi-thieu':['Hệ sinh thái tài chính toàn diện','Khám phá Viettel Money và các tiện ích số hằng ngày.'],
    'san-pham':['Sản phẩm dịch vụ đa dạng','Tìm kiếm các dịch vụ phù hợp với nhu cầu của bạn.'],
    'dich-vu':['Dịch vụ nổi bật','Nạp tiền điện thoại, nạp data và mua mã thẻ Viettel.'],
    'vien-thong':['Viễn thông','Truy cập nhanh các dịch vụ điện thoại và data.'],
    'tin-tuc':['Tin tức & Khuyến mại','Cập nhật thông tin và ưu đãi.'],
    'ho-tro':['Hỗ trợ','Hướng dẫn thao tác trên bản demo Viettel Money.']
  };
  const state = {signed:false, route:'home',kind:'home', phone:'', amount:null, method:'', bankMode:'qr', order:null,result:null,records:[...sampleRecords], profile:{name:demoName,email:'',gender:'',birth:'',avatar:'assets/profile/avatar.webp'}, newsFilter:'all', historyFilter:'all', historyCriteria:{days:0,carriers:[],services:[],limit:0,promo:''}};
  const go = key => {
    if (location.hash === '#'+key) render();
    else location.hash = key;
  };
  const button = (label, attributes='', type='primary') => `<button class="${type}" ${attributes}>${label}</button>`;
  const anchor = (label, route, type='primary') => `<a class="${type}" href="#${route}">${label}</a>`;
  const row = (label,value,style='') => `<div class="row ${style}"><span>${label}</span><b>${value}</b></div>`;
  const field = (text, name, options='') => `<label class="field">${text}<input name="${name}" ${options}></label>`;
  const select = (text, name, options) => `<label class="field">${text}<select name="${name}" required>${options}</select></label>`;
  const telecom = () => Object.entries(service).map(([id,title])=>anchor(title,id,'secondary')).join('');
  const tabs = () => `<nav class="tabs" aria-label="Dịch vụ thanh toán">${Object.entries(service).map(([id,label])=>`<a href="#${id}" ${id===state.kind?'aria-current="page"':''}>${label}</a>`).join('')}</nav>`;
  const drawCards = (items, variant='') => `<div class="grid">${items.map(([heading,desc,image,route])=>`<article class="card ${variant}">${image?`<img src="${image}" alt="" loading="lazy">`:''}<h3>${route?.startsWith('#')?`<a href="${route}">${heading}</a>`:heading}</h3><p>${desc}</p></article>`).join('')}</div>`;
  const title = (heading,subtitle='') => `<div class="title"><h2>${heading}</h2>${subtitle?`<p>${subtitle}</p>`:''}</div>`;
  const options = (name, choices, chosen, cls='') => `<div class="choices ${cls}">${choices.map(([value,label,description])=>`<label class="option"><input type="radio" name="${name}" value="${value}" ${String(chosen)===String(value)?'checked':''}><span>${label}${description?`<small>${description}</small>`:''}</span></label>`).join('')}</div>`;
  function paymentChoices(){
    return `<div class="choices methods">${Object.entries(methods).map(([id,label])=>{
      const [icon,description,promo]=paymentText[id];
      return `<label class="option"><input type="radio" name="method" value="${id}" ${state.method===id?'checked':''}>
        <img class="payment-choice-icon" src="assets/profile/method-${icon}" alt="">
        <span>${label}<small>${description}</small>${promo?`<small class="payment-choice-promo">${promo}</small>`:''}</span>
      </label>`;
    }).join('')}</div>`;
  }
  const fee = (amount,method) => method==='international' ? 2000+Math.round(amount*.02) : 0;
  const currentTotal = () => state.amount+fee(state.amount,state.method);
  const isPhone = value => /^0[35789]\d{8}$/.test(value);
  const isViettelDemoNumber = value => /^(03[2-9]|086|096|097|098)/.test(value);
  function hero(){
    return `<section class="hero" aria-label="Viettel Money">
      <video src="${assets.video}" poster="assets/home-poster.png" autoplay muted loop playsinline aria-hidden="true"></video>
      <div class="hero-controls">
        <div class="hero-promos" aria-label="Dịch vụ nổi bật">
          ${productCards.map(([heading,,image,route])=>`<a href="${route}" aria-label="${heading}"><img src="${image}" alt=""></a>`).join('')}
        </div>
        <button class="primary" type="button" id="hero-download">Tải app ngay</button>
      </div>
      <aside class="hero-qr"><b>Quét mã nhận quà 500k</b><img src="assets/app-download-qr.png" alt="QR tải Viettel Money"><span>Nhập <b>VIETTELSG</b>, nhận 500k</span><a href="#tin-tuc">Xem chi tiết</a></aside>
    </section>`;
  }
  function drawShop(){
    return `<section id="services" class="section tint"><div class="wrap">${title(state.kind==='card'?'Mua mã thẻ điện thoại':'Nạp ngay nhận quà khủng','Nhập số điện thoại, chọn mệnh giá, kiểm tra và thanh toán ngay. Không cần đăng nhập tài khoản.')} ${tabs()}
    <form id="shop" class="layout" novalidate><section class="box"><h2>Nhập thông tin</h2>
    ${state.kind==='card'?'<p class="notice">Mã thẻ Viettel hiển thị sau khi thanh toán.</p>':`${state.kind==='data'?'<p class="notice">Gói data dành cho thuê bao Viettel.</p>':''}${field('Số điện thoại *','phone',`type="tel" inputmode="numeric" placeholder="Nhập số điện thoại mẫu" value="${safe(state.phone)}" aria-describedby="phone-error" maxlength="14" autocomplete="off"`)}<p id="phone-error" class="error" role="status"></p>`}
    <fieldset class="choice-set"><legend>${state.kind==='data'?'Chọn gói cước':'Chọn mệnh giá'} *</legend>${options('amount',state.kind==='data'?Object.entries(packs).map(([id,label])=>[Number(id)*1000,label,money(Number(id)*1000)]):[10000,20000,50000,100000,200000,500000].map(n=>[n,money(n)]),state.amount,state.kind==='data'?'data-options':'denominations')}</fieldset>
    <fieldset class="choice-set"><legend>Phương thức thanh toán *</legend>${paymentChoices()}</fieldset>
    ${state.signed?'<p class="muted">Bạn đang sử dụng tài khoản demo.</p>':`<p>Đăng nhập để xem ưu đãi. ${button('Đăng nhập','type="button" data-login','link')}</p>`}</section>
    <aside class="box"><h2>Thông tin đơn hàng</h2>${row('Dịch vụ',service[state.kind])}${state.kind==='card'?'':row('Số điện thoại','<span id="summary-phone">—</span>')}${row('Mệnh giá','<span id="summary-amount"></span>')}${row('Phí giao dịch','<span id="summary-fee"></span>')}${row('Tổng thanh toán','<span id="summary-total"></span>','total')}${button('Thanh toán','type="submit" disabled','primary full')}</aside>
    </form></div></section>`;
  }
  function bindShop(){
    const form = document.querySelector('#shop');
    if(!form) return;
    const phone = form.elements.phone;
    const error = document.querySelector('#phone-error');
    const submit = form.querySelector('button[type=submit]');
    function summary(){
      submit.disabled=!state.amount||!state.method;
      for(const [id,value] of [['summary-phone',state.phone||'—'],['summary-amount',state.amount?money(state.amount):'—'],['summary-fee',state.amount&&state.method?money(fee(state.amount,state.method)):'—'],['summary-total',state.amount&&state.method?money(currentTotal()):'—']]){
        const el=document.getElementById(id);
        if(el) el.textContent=value;
      }
    }
    function showError(message){
      if(!phone) return;
      phone.setAttribute('aria-invalid',String(Boolean(message)));
      error.textContent=message;
    }
    form.addEventListener('input',event=>{
      if(event.target===phone){state.phone=phone.value.trim();showError('');}
      state.amount=Number(form.elements.amount.value)||null;
      state.method=form.elements.method.value;
      summary();
    });
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(submit.disabled) return;
      if(phone && !isPhone(state.phone)){showError('Số điện thoại không hợp lệ. Vui lòng nhập lại.');phone.focus();return;}
      if(state.kind==='data'&&!isViettelDemoNumber(state.phone)){showError('Gói data chỉ áp dụng cho số Viettel mẫu. Thử 0980000000.');phone.focus();return;}
      state.order={kind:state.kind,phone:state.kind==='card'?'':state.phone,amount:state.amount,method:state.method,total:currentTotal()};
      state.bankMode='qr';
      state.result=null;
      go('thanh-toan');
    });
    document.querySelector('#hero-download')?.addEventListener('click',()=>{
      document.querySelector('#app-guide').scrollIntoView({behavior:'smooth'});
      document.querySelector('#app-guide').focus({preventScroll:true});
    });
    summary();
  }
  const guideTabs = ['Đăng ký/Đăng nhập','Nạp tiền vào Viettel Money','Kích hoạt tiền di động (Mobile Money)'];
  const guideSteps = [
    ['Tải ứng dụng Viettel Money','Nhập số điện thoại và xác nhận mã OTP gửi qua tin nhắn','Tại màn hình trang chủ, chọn Xác thực thông tin','Chọn Xác thực ngay','Thực hiện eKYC với CCCD và ghi hình khuôn mặt','Xác thực thành công, hoàn tất đăng ký'],
    ['Mở ứng dụng Viettel Money','Chọn Nạp tiền','Nhập số tiền và chọn nguồn tiền','Kiểm tra thông tin và xác nhận'],
    ['Mở ứng dụng Viettel Money','Chọn Tiền di động','Làm theo hướng dẫn xác thực trên ứng dụng','Hoàn tất kích hoạt']
  ];
  function appGuide(index=0){
    return `<section class="section tint" id="app-guide" tabindex="-1"><div class="wrap">
      ${title('Tải app ngay – Mở khóa muôn vàn ưu đãi','Hệ thống hỗ trợ hoàn toàn miễn phí qua tổng đài và trực tuyến')}
      <div class="tabs guide-tabs" aria-label="Hướng dẫn sử dụng ứng dụng">${guideTabs.map((label,i)=>button(label,`type="button" data-guide="${i}" aria-pressed="${i===index}"`,'guide-tab')).join('')}</div>
      <div class="guide-layout"><img src="assets/app-guide.webp" alt="Màn hình ứng dụng Viettel Money trên điện thoại" loading="lazy">
        <ol>${guideSteps[index].map((step,i)=>`<li><span aria-hidden="true">${i+1}</span>${step}</li>`).join('')}</ol>
      </div>
    </div></section>`;
  }
  function sections(){
    return `<section class="section"><div class="wrap">${title('Sản phẩm dịch vụ đa dạng')}${drawCards(productCards,'product-card')}<p class="center">${anchor('Xem tất cả','san-pham')}</p></div></section>
    ${appGuide()}
    <section class="section"><div class="wrap">${title('Tin tức khuyến mãi')}${drawCards(news,'news-card')}<p class="center">${anchor('Xem tất cả','tin-tuc')}</p></div></section>
    <section class="section tint"><div class="wrap">${title('Bảo mật và an toàn')}${drawCards([['Đa dạng tiện ích','',assets.imgChangeYellowPartsToRedDe7578592K1],['An toàn tuyệt đối','',assets.imgLayer21],['Ưu đãi ngập tràn','',assets.imgTransformShieldIconToGiftCbdfbea92K1]])}</div></section>`;
  }
  const crumb = (target='home',label='Trang chủ') => `<a href="#${target}" class="crumb">‹ ${label}</a>`;
  function drawPage(key){
    let content='';
    if(key==='ho-tro') content=`<div class="box"><h2>Hướng dẫn demo</h2><details><summary>Nạp tiền và nạp data</summary><p>Dùng số điện thoại mẫu 0980000000. Nhập số ngắn hoặc sai định dạng để thử thông báo lỗi.</p></details><details><summary>Đăng nhập và thanh toán</summary><p>Chọn dữ liệu mẫu ngay trong hộp thoại. Dữ liệu chỉ dùng trong phiên demo.</p></details><div class="actions">${telecom()}</div></div>`;
    return `<section class="banner"><div class="wrap">${crumb()}<h1>${pages[key][0]}</h1><p>${pages[key][1]}</p></div></section><section class="section"><div class="wrap">${content}</div></section>`;
  }
  function checkout(){
    const order=state.order;
    if(state.result) return result();
    if(!order) return `<section class="section"><div class="wrap flow box"><h1>Chưa có đơn hàng</h1><div class="actions">${anchor('Về trang chủ','home')}</div></div></section>`;
    let detail='';
    if(order.method==='wallet'||(order.method==='atm'&&state.bankMode==='qr')){
      detail=`<div class="simulator"><img src="assets/payment-demo-qr.svg" width="164" height="164" alt="Mã QR có nội dung demo"><strong>QR thanh toán mô phỏng</strong></div>`;
    }else if(order.method==='atm'&&state.bankMode==='bank'){
      detail=select('Ngân hàng','bank','<option value="">Chọn ngân hàng mẫu</option><option>Ngân hàng A</option><option>Ngân hàng B</option>')+select('Tài khoản mẫu','number','<option value="">Chọn tài khoản</option><option>TK DEMO · 0001</option>');
    }else{
      detail=select('Thẻ thanh toán mẫu','card','<option value="">Chọn thẻ</option><option>DEMO · •••• 0001</option>')+'<div class="notice">Thẻ thử nghiệm có sẵn để minh họa thao tác.</div>';
    }
    return `<section class="section checkout"><div class="wrap">
      <div class="checkout-top">${crumb(order.kind,'Quay về trang trước')}${button('Hủy giao dịch','type="button" data-cancel','link')}</div>
      <div class="layout">
        <div class="box">
          <h1>${methods[order.method]}</h1>
          <p class="muted inside">Thanh toán mô phỏng</p>
          ${order.method==='atm'?`<div class="filters">${[['qr','VietQR'],['bank','Internet Banking'],['atm','Nhập thẻ ATM']].map(([id,label])=>button(label,`type="button" data-bank="${id}" aria-pressed="${state.bankMode===id}"`,state.bankMode===id?'primary':'secondary')).join('')}</div>`:''}
          <form id="payment">${detail}<div class="actions">${button('Xác nhận thanh toán','type="submit"')}${button('Mô phỏng thất bại','type="button" data-fail','secondary')}</div></form>
        </div>
        <aside class="box"><h2>Thông tin đơn hàng</h2><p><b>${service[order.kind]}</b></p>
          ${order.phone?row('Số điện thoại',safe(order.phone)):''}
          ${row('Giá trị đơn hàng',money(order.amount))}
          ${row('Phí giao dịch',money(order.total-order.amount))}
          ${row('Số tiền thanh toán',money(order.total),'total')}
        </aside>
      </div>
    </div></section>`;
  }
  function finish(success){
    const order=state.order;
    if(!order || state.result) return;
    state.result={...order,success,days:0,carrier:isViettelDemoNumber(order.phone)?'viettel':'',promo:false,id:'VM-'+String(state.records.length+1).padStart(4,'0')};
    if(state.signed) state.records.unshift(state.result);
    closeModal();
    go('ket-qua');
  }
  function result(){
    const r=state.result;
    if(!r) return checkout();
    return `<section class="section"><div class="wrap flow">${crumb()}<article class="box result"><div class="status ${r.success?'':'failed'}" aria-hidden="true">${r.success?'✓':'×'}</div><h1>${r.success?'Thanh toán thành công!':'Giao dịch thất bại!'}</h1><p class="muted">${r.success?'Biên nhận giao dịch demo.':'Vượt quá thời gian giao dịch. Bạn có thể thử lại.'}</p>${row('Dịch vụ',service[r.kind])}${r.phone?row('Số điện thoại',safe(r.phone)):''}${r.success&&r.kind==='card'?row('Mã thẻ (demo)','DEMO-2048-0064'):''}${row('Mã giao dịch',r.id)}${row('Tổng thanh toán',money(r.total),'total')}<div class="actions">${r.success?anchor('Thực hiện thêm',r.kind):button('Thử lại','type="button" data-retry')}${state.signed?anchor('Lịch sử giao dịch','lich-su','secondary'):button('Đăng nhập','type="button" data-login','secondary')}</div></article></div></section>`;
  }
  const profileRoutes = {
    'ho-so':'Thông tin cá nhân',
    'lich-su':'Lịch sử giao dịch',
    'phuong-thuc':'Phương thức thanh toán',
    'bao-mat':'Mật khẩu và bảo mật',
    'chinh-sach':'Điều khoản và chính sách'
  };
  const savedPayments = {
    card: [
      {id:'visa', name:'VISA', number:'7383', logo:'visa.webp', primary:true},
      {id:'mastercard', name:'Mastercard', number:'6244', logo:'mastercard.webp', primary:false}
    ],
    bank: [{id:'vcb', name:'Vietcombank - NH TMCP NGOẠI THƯƠNG VIỆT NAM', number:'2241', logo:'bank.svg', primary:true}]
  };
  function savedPaymentRows(type){
    const isBank=type==='bank';
    return savedPayments[type].map(item=>`<div class="saved-payment-row">
      <img class="saved-payment-logo" src="assets/profile/${item.logo}" alt="">
      <div class="saved-payment-info ${isBank?'saved-bank-info':''}">
        <div class="saved-payment-name"><b>${item.name}</b>
          ${isBank?'<span class="saved-verified"><img src="assets/profile/verify.svg" alt=""> Đã xác minh</span>':''}
          ${isBank&&item.primary?'<span class="saved-default">Mặc định</span>':''}
        </div>
        ${isBank?'<p>Họ và tên: <b>CAO NGUYEN TU QUYEN</b></p>':''}
        <p>Số tài khoản: <b>****${item.number}</b></p>
        ${isBank?'<p>Chi nhánh: <b>VCB Chi nhánh Lâm Đồng</b></p>':item.primary?'<span class="saved-default">Mặc định</span>':''}
      </div>
      <div class="saved-payment-actions">
        ${button('Đặt làm thẻ mặc định',`type="button" data-saved-default="${type}:${item.id}" ${item.primary?'disabled':''}`,'saved-default-action')}
        ${button('Xoá',`type="button" data-saved-remove="${type}:${item.id}" aria-label="Xoá ${item.name} kết thúc bằng ${item.number}"`,'link')}
      </div>
    </div>`).join('') || '<p class="muted">Chưa có phương thức thanh toán.</p>';
  }
  function profileBreadcrumb(){
    return `<nav class="saved-breadcrumb" aria-label="Đường dẫn"><a href="#home">Trang chủ</a><span aria-hidden="true">›</span><a href="#ho-so" ${state.route==='ho-so'?'aria-current="page"':''}>Hồ sơ</a></nav>`;
  }
  function savedPaymentPage(){
    const navigation=Object.entries(profileRoutes).map(([route,label])=>`<a href="#${route}" ${route==='phuong-thuc'?'aria-current="page"':''}>${label}</a>`).join('');
    const groups=[['card','Thẻ tín dụng/ghi nợ'],['bank','Tài khoản ngân hàng']];
    return `<section class="saved-payment-page" aria-label="Phương thức thanh toán"><div class="wrap">
      ${profileBreadcrumb()}
      <div class="saved-payment-layout"><nav class="saved-payment-nav" aria-label="Hồ sơ">${navigation}</nav>
        <div>${groups.map(([type,label])=>`<section class="saved-payment-group"><header><h2>${label}</h2>${button('<span aria-hidden="true">＋</span> Thêm thẻ mới',`type="button" data-saved-add="${type}"`,'saved-add')}</header>
        ${savedPaymentRows(type)}</section>`).join('')}</div>
      </div>
      <a href="#ho-tro" class="saved-assistant" aria-label="Hỗ trợ"><img src="assets/profile/assistant.webp" alt=""></a>
    </div></section>`;
  }
  function editSavedPayment(target){
    if(target.dataset.savedAdd){
      const type=target.dataset.savedAdd;
      const isBank=type==='bank';
      popup(isBank?'Thêm tài khoản ngân hàng':'Thêm thẻ mới',`<p class="inside">Chọn dữ liệu mẫu để dùng trong phiên demo.</p><form id="add-saved-payment">
        ${select(isBank?'Tài khoản ngân hàng mẫu':'Thẻ mẫu','sample',`<option value="">Chọn dữ liệu mẫu</option><option value="demo">${isBank?'Vietcombank':'Mastercard'} · ****0001</option>`)}
        ${button('Thêm','type="submit"')}</form>`);
      modal.querySelector('form').onsubmit=event=>{
        event.preventDefault();
        const items=savedPayments[type];
        if(!items.some(item=>item.id==='sample')){
          items.push({id:'sample',name:isBank?'Vietcombank':'Mastercard',number:'0001',logo:isBank?'bank.svg':'mastercard.webp',primary:!items.length});
        }
        closeModal();
        render();
      };
      return;
    }
    const [type,id]=(target.dataset.savedDefault||target.dataset.savedRemove).split(':');
    const items=savedPayments[type];
    if(target.dataset.savedDefault){
      items.forEach(item=>{item.primary=item.id===id;});
      render();
      return;
    }
    popup('Xoá phương thức thanh toán?',`<p class="inside">Phương thức sẽ được xoá khỏi danh sách trong phiên demo.</p>
      <div class="actions">${button('Xoá','type="button" id="confirm-saved-remove"')}${button('Quay lại','type="button" data-continue','secondary')}</div>`);
    modal.querySelector('#confirm-saved-remove').onclick=()=>{
      const remaining=items.filter(item=>item.id!==id);
      if(remaining.length&&!remaining.some(item=>item.primary)) remaining[0].primary=true;
      savedPayments[type]=remaining;
      closeModal();
      render();
    };
  }
  const historyStates={all:'Tất cả',success:'Hoàn thành',fail:'Thất bại',pending:'Chờ giao dịch'};
  const carriers={viettel:'Viettel',vinaphone:'Vinaphone',mobifone:'MobiFone',wintel:'Wintel',itel:'iTel',gmobile:'Gmobile'};
  const historyState=record=>record.success===null?'pending':record.success?'success':'fail';
  const recordStatus=record=>historyStates[historyState(record)];
  const carrierLogo=id=>id?`<img class="carrier-logo" src="assets/profile/${id}.webp" alt="${carriers[id]}">`:'—';
  function historyCards(){
    const f=state.historyCriteria;
    const records=state.records.filter(r=>(state.historyFilter==='all'||historyState(r)===state.historyFilter)&&
      (!f.days||r.days<f.days)&&(!f.carriers.length||f.carriers.includes(r.carrier))&&
      (!f.services.length||f.services.includes(r.kind))&&(!f.limit||r.total<=f.limit)&&
      (!f.promo||String(r.promo)===f.promo));
    return records.map(r=>{
      const date=new Date();
      date.setDate(date.getDate()-r.days);
      return `<article class="history-card"><header><img src="assets/catalog/${r.kind==='data'?'wifi':r.kind==='card'?'card':'mobile'}.svg" alt=""><h2>${service[r.kind]}</h2>
        <span class="history-status ${historyState(r)}">◉ &nbsp;${recordStatus(r)}</span></header>
      <dl><div><dt>Số điện thoại</dt><dd>${safe(r.phone||'0980000000')}</dd><dt>Nhà mạng</dt><dd>${carrierLogo(r.carrier)}</dd></div>
        <div><dt>Mã giao dịch</dt><dd>${r.id}</dd><dt>Thời gian</dt><dd>${date.toLocaleDateString('vi-VN')}</dd></div></dl>
      <footer><details><summary><small>Tổng giá tiền:</small><b>${money(r.total)}</b></summary><p>Giá trị đơn hàng ${money(r.amount??r.total)}</p></details>
        ${button('Xem chi tiết ›',`type="button" data-record="${r.id}"`,'history-detail')}</footer></article>`;
    }).join('')||'<p class="muted">Chưa có giao dịch trong bộ lọc này.</p>';
  }
  function openHistoryFilters(){
    const f=state.historyCriteria;
    const check=(name,value,label,checked)=>`<label><input type="checkbox" name="${name}" value="${value}" ${checked?'checked':''}> ${label}</label>`;
    popup('Tất cả bộ lọc',`<form class="history-filter-form">
      <fieldset class="history-times"><legend>Thời gian giao dịch</legend>${[[1,'1 ngày trước'],[3,'3 ngày trước'],[7,'7 ngày trước'],[30,'1 tháng trước']].map(([n,label])=>check('days',n,label,n===f.days)).join('')}</fieldset>
      <fieldset class="history-carriers"><legend>Nhà mạng</legend>${Object.keys(carriers).map(id=>check('carrier',id,carrierLogo(id),f.carriers.includes(id))).join('')}</fieldset>
      <fieldset><legend>Dịch vụ</legend>${Object.entries(service).map(([id,label])=>check('service',id,label,f.services.includes(id))).join('')}</fieldset>
      <label class="history-range">Giá tiền <output></output><input type="range" name="limit" min="0" max="500000" step="10000" value="${f.limit}"></label>
      <fieldset><legend>Khuyến mãi</legend>${check('promo','true','Có',f.promo==='true')}${check('promo','false','Không',f.promo==='false')}</fieldset>
      <div class="actions">${button('Đặt lại','type="button" data-reset-history','secondary')}${button('Áp dụng','type="submit"')}</div>
    </form>`);
    modal.classList.add('history-modal');
    const form=modal.querySelector('form');
    const update=()=>{const value=Number(form.elements.limit.value);form.querySelector('output').value=value?`0đ – ${money(value)}`:'Tất cả mức giá';};
    form.oninput=event=>{
      const input=event.target;
      if(input.checked&&['days','promo'].includes(input.name)) for(const other of form.querySelectorAll(`[name=${input.name}]`)) if(other!==input) other.checked=false;
      update();
    };
    form.querySelector('[data-reset-history]').onclick=()=>{for(const input of form.querySelectorAll('[type=checkbox]')) input.checked=false;form.elements.limit.value=0;update();};
    form.onsubmit=event=>{
      event.preventDefault();
      const data=new FormData(form);
      state.historyCriteria={days:Number(data.get('days')),carriers:data.getAll('carrier'),services:data.getAll('service'),limit:Number(data.get('limit')),promo:data.get('promo')||''};
      closeModal();
      render();
      document.querySelector('[data-history-filters]')?.focus();
    };
    update();
  }
  function securityPage(forgot){
    const passwordField=(label,name,placeholder)=>`<div class="field"><label for="security-${name}">${label} <em>*</em></label><div class="recover-input">
      <input id="security-${name}" type="password" name="${name}" placeholder="${placeholder}" autocomplete="off" required>
      <button type="button" class="recover-eye" aria-label="Hiện ${label.toLowerCase()}" aria-pressed="false"><img src="assets/profile/eye.svg" alt=""></button></div></div>`;
    if(forgot) return `<form id="profile-recovery"><label class="field">Số điện thoại <em>*</em><input type="tel" name="phone" inputmode="numeric" maxlength="10" placeholder="Nhập số điện thoại của bạn"></label>
      ${button('Nhận mã OTP','type="submit" disabled','link')}<p class="personal-note"><b>Lưu ý:</b> Số điện thoại phải là số đã đăng ký tài khoản này của bạn.</p><p class="error" role="status"></p></form>`;
    return `<form id="security-form"><div class="personal-fields">
      ${passwordField('Mật khẩu cũ','old','Nhập mật khẩu cũ của bạn')}
      <a class="security-forgot" href="#bao-mat-quen">Quên mật khẩu?</a>
      ${passwordField('Mật khẩu mới','password','Nhập mật khẩu mới')}
      ${passwordField('Xác nhận mật khẩu mới','repeat','Nhập lại mật khẩu mới')}
    </div><p class="error" role="status"></p><p class="muted security-hint">Mật khẩu cũ demo: Demo1234</p>
    <div class="personal-save">${button('Lưu thay đổi','type="submit" disabled')}${button('Huỷ','type="reset"','secondary')}</div></form>`;
  }
  const demoProfilePhone='0936886827';
  function personalProfile(){
    const {name,email,gender,birth,avatar}=state.profile;
    const photo=avatar?`<img src="${safe(avatar)}" alt="">`:`<span aria-hidden="true">${safe(name.trim().charAt(0))}</span>`;
    const navigation=Object.entries(profileRoutes).map(([route,label])=>`<a href="#${route}" ${route==='ho-so'?'aria-current="page"':''}>${label}</a>`).join('');
    return `<section class="saved-payment-page personal-profile" aria-label="Thông tin cá nhân"><div class="wrap">${profileBreadcrumb()}
      <div class="saved-payment-layout"><nav class="saved-payment-nav" aria-label="Hồ sơ">${navigation}</nav>
      <div class="personal-layout"><aside class="personal-avatar">
        <div class="personal-identity"><div class="personal-photo">${photo}</div><strong>${safe(name)}</strong></div>
        <div class="personal-avatar-actions"><label class="personal-upload">⇧ &nbsp; Thay đổi avatar <input type="file" accept="image/png,image/jpeg"></label>
        ${button('Xoá','type="button" data-remove-avatar','link')}</div>
        <p class="muted">Chỉ hỗ trợ file .PNG, .JPEG.<br>Dung lượng dưới 10MB.</p>
        <p class="error" id="avatar-error" role="status"></p></aside>
      <form id="profile-form"><div class="personal-fields">
        ${field('Họ và Tên <em>*</em>','name',`required maxlength="80" value="${safe(name)}"`)}
        ${field('Số điện thoại <em>*</em>','phone',`type="tel" value="${demoProfilePhone}" disabled`)}
        ${field('Email','email',`type="email" placeholder="Nhập email của bạn" value="${safe(email)}"`)}
        <fieldset class="personal-gender"><legend>Giới tính</legend>${['Nữ','Nam','Khác'].map(value=>`<label><input type="radio" name="gender" value="${value}" ${value===gender?'checked':''}> ${value}</label>`).join('')}</fieldset>
        ${field('Ngày tháng năm sinh','birth',`type="date" value="${safe(birth)}" ${birth?'disabled':''} aria-describedby="birth-note"`)}
        <p class="personal-note" id="birth-note"><b>Lưu ý:</b> Ngày tháng năm sinh chỉ được chỉnh sửa một lần duy nhất.</p>
      </div><div class="personal-save">${button('Lưu thay đổi','type="submit" disabled')} <span class="muted" id="profile-status" role="status"></span></div></form>
      </div></div>
      <a href="#ho-tro" class="saved-assistant" aria-label="Hỗ trợ"><img src="assets/profile/assistant.webp" alt=""></a>
    </div></section>`;
  }
  function profile(key){
    if(!state.signed) return `<section class="section"><div class="wrap flow box"><h2>Đăng nhập để truy cập</h2>${button('Đăng nhập','data-login')}</div></section>`;
    if(key==='phuong-thuc') return savedPaymentPage();
    if(key==='ho-so') return personalProfile();
    const current=key==='bao-mat-quen'?'bao-mat':key;
    const navigation=Object.entries(profileRoutes).map(([route,label])=>`<a href="#${route}" ${route===current?'aria-current="page"':''}>${label}</a>`).join('');
    let content;
    if(key==='lich-su'){
      content=`<div class="history-tabs">${button('☰ &nbsp; Lọc','type="button" data-history-filters','history-tab')}
        ${Object.entries(historyStates).map(([id,label])=>button(label,`type="button" data-history="${id}" aria-pressed="${state.historyFilter===id}"`,'history-tab')).join('')}</div><div class="history-cards">${historyCards()}</div>`;
    }else if(current==='bao-mat') content=securityPage(key==='bao-mat-quen');
    else content='<p>Dữ liệu nhập trong bản demo chỉ dùng trong phiên thử nghiệm.</p>';
    return `<section class="saved-payment-page profile-subpage"><div class="wrap">${profileBreadcrumb()}<div class="saved-payment-layout">
      <nav class="saved-payment-nav" aria-label="Hồ sơ">${navigation}</nav><div class="profile-subcontent">${content}</div></div>
      <a href="#ho-tro" class="saved-assistant" aria-label="Hỗ trợ"><img src="assets/profile/assistant.webp" alt=""></a></div></section>`;
  }
  function closeModal(){ if(modal.open) modal.close(); }
  function popup(heading,body){
    clearInterval(otpTimer);
    modal.classList.remove('recover-modal','recover-complete','history-modal','login-modal');
    modal.innerHTML=`<div class="modal-head"><h2>${heading}</h2><button type="button" class="close" aria-label="Đóng">×</button></div>${body}`;
    modal.querySelector('.close').onclick=closeModal;
    if(!modal.open) modal.showModal();
  }
  let otpTimer;
  modal.addEventListener('close',()=>clearInterval(otpTimer));
  function recovery(stage='phone',phone='',fromProfile=false,signIn=false){
    clearInterval(otpTimer);
    const titles={phone:'Quên mật khẩu',otp:'Nhập mã xác nhận',password:'Thiết lập mật khẩu',success:'Thiết lập mật khẩu thành công'};
    const dismiss=()=>fromProfile?closeModal():login('password',phone||demoProfilePhone);
    if(stage==='success'){
      popup(titles.success,`<div class="recover-success"><span aria-hidden="true">✓</span><p>${titles.success}</p></div>${button('Đóng','type="button" data-recover-done','primary full')}`);
      modal.classList.add('recover-modal','recover-complete');
      modal.querySelector('[data-recover-done]').onclick=closeModal;
      return;
    }
    const phoneInput=`<label class="field">Số điện thoại<div class="recover-input"><input name="phone" type="tel" inputmode="numeric" maxlength="10" placeholder="Nhập số điện thoại của bạn" value="${safe(phone)}"><button type="button" class="recover-clear" aria-label="Xoá số điện thoại">×</button></div></label>`;
    const otpInput=`<p class="recover-copy">Quý khách vui lòng nhập mã OTP cho số điện thoại <b>${safe(phone)}</b>.</p>
      <label class="recover-otp"><input name="code" aria-label="Mã OTP mô phỏng" inputmode="numeric" maxlength="4" autocomplete="off"><span aria-hidden="true">${'<i>●</i>'.repeat(4)}</span></label>
      <button class="recover-resend" type="button" disabled>Gửi lại OTP <b></b></button>
      <p class="recover-expiry"></p><p class="recover-demo">Mã OTP demo <b>1234</b></p>`;
    const passwordField=(label,name)=>`<label class="field">${label}<div class="recover-input"><input name="${name}" type="password" placeholder="${label} mẫu" autocomplete="new-password">
      <button type="button" class="recover-eye" aria-label="Hiện mật khẩu" aria-pressed="false"><img src="assets/profile/eye.svg" alt=""></button></div></label>`;
    const rules=[['length','Mật khẩu ít nhất 8 ký tự'],['upper','Có chứa chữ hoa'],['lower','Có chứa chữ thường']];
    const passwordInputs=`<p class="recover-copy">Số điện thoại <b>${safe(phone)}</b></p>${passwordField('Mật khẩu','password')}
      <ul class="recover-rules">${rules.map(([id,label])=>`<li data-rule="${id}">${label}</li>`).join('')}</ul>
      ${passwordField('Nhập lại mật khẩu','repeat')}`;
    const fields=stage==='phone'?`<p class="recover-copy">Chọn tài khoản quý khách đã quên mật khẩu</p>${phoneInput}`:stage==='otp'?otpInput:passwordInputs;
    const submitLabel={phone:'Tiếp tục',otp:'Xác nhận',password:'Hoàn thành'}[stage];
    popup(titles[stage],`<button class="recover-back" type="button" aria-label="Quay lại">‹</button><form id="recovery-form">${fields}<p class="error" role="status"></p>
      <div class="recover-actions">${stage==='phone'?'':button(stage==='otp'?'Hủy':'Bỏ qua','type="button" data-recover-cancel','secondary')}
      ${button(submitLabel,'type="submit" disabled','primary full')}</div></form>`);
    modal.classList.add('recover-modal');
    modal.querySelector('.recover-back').onclick=()=>signIn?login('otp',phone):(stage==='phone'||(stage==='otp'&&fromProfile))?dismiss():recovery(stage==='otp'?'phone':'otp',phone,fromProfile);
    modal.querySelector('[data-recover-cancel]')?.addEventListener('click',closeModal);
    const form=modal.querySelector('form');
    const submit=form.querySelector('[type=submit]');
    const error=form.querySelector('.error');
    let sentAt=Date.now();
    function update(){
      if(stage==='phone'){
        const input=form.elements.phone;
        input.value=input.value.replace(/[^0-9]/g,'');
        submit.disabled=!isPhone(input.value);
        form.querySelector('.recover-clear').hidden=!input.value;
        input.classList.toggle('recover-valid',!submit.disabled);
      }else if(stage==='otp'){
        const input=form.elements.code;
        input.value=input.value.replace(/[^0-9]/g,'');
        form.querySelectorAll('.recover-otp i').forEach((slot,i)=>{slot.textContent=input.value[i]||'●';slot.classList.toggle('filled',i<input.value.length);});
        submit.disabled=input.value.length!==4||Date.now()-sentAt>=270000;
      }else{
        const password=form.elements.password.value;
        const passed={length:password.length>=8,upper:/[A-Z]/.test(password),lower:/[a-z]/.test(password)};
        rules.forEach(([id])=>form.querySelector(`[data-rule=${id}]`).classList.toggle('passed',passed[id]));
        submit.disabled=!Object.values(passed).every(Boolean)||form.elements.repeat.value!==password;
      }
    }
    form.addEventListener('input',()=>{error.textContent='';update();});
    form.querySelector('.recover-clear')?.addEventListener('click',()=>{form.elements.phone.value='';update();form.elements.phone.focus();});
    for(const toggle of form.querySelectorAll('.recover-eye')) toggle.onclick=()=>{
      const input=toggle.previousElementSibling;
      const reveal=input.type==='password';
      input.type=reveal?'text':'password';
      toggle.setAttribute('aria-pressed',String(reveal));
      toggle.setAttribute('aria-label',reveal?'Ẩn mật khẩu':'Hiện mật khẩu');
    };
    if(stage==='otp'){
      const resend=form.querySelector('.recover-resend');
      function tick(){
        const elapsed=Math.floor((Date.now()-sentAt)/1000);
        const left=Math.max(0,270-elapsed);
        resend.disabled=elapsed<30;
        resend.querySelector('b').textContent=resend.disabled?`(${30-elapsed}s)`:'';
        form.querySelector('.recover-expiry').textContent=left?`OTP hết hạn sau ${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`:'Mã OTP đã hết hạn';
        if(!left) submit.disabled=true;
      }
      resend.onclick=()=>{sentAt=Date.now();form.elements.code.value='';error.textContent='';update();tick();form.elements.code.focus();};
      tick();
      otpTimer=setInterval(tick,1000);
    }
    update();
    form.onsubmit=event=>{
      event.preventDefault();
      if(submit.disabled) return;
      if(stage==='phone') return recovery('otp',form.elements.phone.value,fromProfile);
      if(stage==='otp'){
        if(form.elements.code.value!=='1234'){error.textContent='Mã OTP không chính xác. Vui lòng thử lại.';return;}
        if(signIn) return completeLogin();
        return recovery('password',phone,fromProfile);
      }
      recovery('success',phone,fromProfile);
    };
  }
  function searchDemo(){
    const entries=[['Trang chủ','home'],['Giới thiệu','gioi-thieu'],['Sản phẩm','san-pham'],['Dịch vụ','dich-vu'],['Viễn thông','vien-thong'],['Nạp tiền điện thoại','home'],['Nạp data','data'],['Mua mã thẻ điện thoại','card'],['Tin tức & Khuyến mại','tin-tuc'],...Object.entries(profileRoutes).map(([route,label])=>[label,route])];
    const normalize=value=>value.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d');
    popup('Tìm kiếm',`<label class="field">Tìm dịch vụ hoặc trang<input type="search" id="demo-search" placeholder="Nhập từ khóa" autofocus></label><div class="demo-search-results"></div>`);
    const input=modal.querySelector('#demo-search');
    const results=modal.querySelector('.demo-search-results');
    function showResults(){
      const matches=entries.filter(([label])=>normalize(label).includes(normalize(input.value.trim())));
      results.innerHTML=matches.map(([label,route])=>`<a href="#${route}">${safe(label)}</a>`).join('')||'<p>Không tìm thấy kết quả.</p>';
    }
    input.oninput=showResults;
    results.onclick=event=>{if(event.target.closest('a')) closeModal();};
    showResults();
    input.focus();
  }
  function completeLogin(){
    state.signed=true;
    closeModal();
    go('home');
  }
  function login(mode='otp',phone=''){
    const heading={otp:'Đăng nhập',password:'Đăng nhập bằng mật khẩu',qr:'Quét mã QR'}[mode];
    const back=mode==='otp'?'':'<button class="recover-back" type="button" aria-label="Quay lại">‹</button>';
    const alternatives=`<p class="login-divider">Hoặc đăng nhập bằng</p><div class="login-alternatives">
      <button type="button" data-mode="password"><img src="assets/profile/login-lock.svg" alt="">Mật khẩu</button>
      <button type="button" data-mode="qr"><img src="assets/profile/login-qr.svg" alt="">QR Code</button>
    </div>`;
    const start=`<p class="recover-copy">Chào mừng bạn đến <b>Viettel Money</b></p>
      ${field('Số điện thoại','phone',`type="tel" inputmode="numeric" maxlength="10" placeholder="${demoProfilePhone}" value="${safe(phone)}" autocomplete="off"`)}
      <p class="error" role="status"></p>${button('Đăng nhập bằng OTP','type="submit" disabled','primary full')}${alternatives}`;
    const password=`<p class="recover-copy">Số điện thoại <b>${safe(phone)}</b></p>
      <div class="field"><label for="login-password">Nhập mật khẩu</label><div class="recover-input">
        <input id="login-password" name="password" type="password" placeholder="Demo1234" autocomplete="off">
        <button class="recover-eye" type="button" aria-label="Hiện mật khẩu" aria-pressed="false"><img src="assets/profile/eye.svg" alt=""></button>
      </div></div>
      <p class="error" role="status"></p><div class="login-forgot">${button('Quên mật khẩu','type="button" data-recover','link')}</div>
      ${button('Đăng nhập','type="submit" disabled','primary full')}`;
    const qr=`<p class="recover-copy">Hướng dẫn đăng nhập bằng QR code trên máy tính</p>
      <ol class="qr-steps"><li>Mở ứng dụng <b>Viettel Money</b> trên thiết bị di động.</li><li>Chọn biểu tượng <b>quét QR</b> ở phần dưới màn hình.</li><li>Đặt camera trước mã QR trên màn hình và đợi kết quả.</li></ol>
      <img class="login-qr" src="assets/login-qr-icon.svg" width="96" height="96" alt="Biểu tượng quét QR">
      ${button('Xác nhận quét QR mô phỏng','type="submit"','secondary full')}`;
    popup(heading,`${back}<form id="login-form">${{otp:start,password,qr}[mode]}</form>`);
    modal.classList.add('recover-modal','login-modal');
    const form=modal.querySelector('form');
    const submit=form.querySelector('[type=submit]');
    const error=form.querySelector('.error');
    const input=form.elements.phone||form.elements.password;
    function update(){
      if(mode==='otp') input.value=input.value.replace(/[^0-9]/g,'');
      if(input) submit.disabled=mode==='otp'?!isPhone(input.value):!input.value;
    }
    input?.addEventListener('input',()=>{error.textContent='';update();});
    modal.querySelector('.recover-back')?.addEventListener('click',()=>login('otp',phone));
    modal.querySelector('[data-recover]')?.addEventListener('click',()=>recovery('phone',phone));
    for(const alternative of modal.querySelectorAll('[data-mode]')){
      alternative.onclick=()=>login(alternative.dataset.mode,isPhone(input.value)?input.value:demoProfilePhone);
    }
    const eye=form.querySelector('.recover-eye');
    if(eye) eye.onclick=()=>{
      const reveal=input.type==='password';
      input.type=reveal?'text':'password';
      eye.setAttribute('aria-pressed',String(reveal));
      eye.setAttribute('aria-label',reveal?'Ẩn mật khẩu':'Hiện mật khẩu');
    };
    form.onsubmit=event=>{
      event.preventDefault();
      if(submit.disabled) return;
      if(mode==='otp') return recovery('otp',input.value,false,true);
      if(mode==='password'&&input.value!=='Demo1234'){
        error.textContent='Mật khẩu demo không chính xác. Vui lòng thử lại.';
        return;
      }
      completeLogin();
    };
    update();
  }
  function renderAccount(){
    const {name,avatar}=state.profile;
    const photo=avatar?`<img class="account-avatar" src="${safe(avatar)}" alt="">`:`<span class="account-avatar account-initial">${safe(name.charAt(0))}</span>`;
    account.innerHTML=state.signed?`<div class="signed-actions">
      <button type="button" class="header-search" aria-label="Tìm kiếm" data-search><img src="assets/profile/search.svg" alt=""></button>
      <details class="account-pop"><summary aria-label="Menu tài khoản ${safe(name)}">${photo}</summary><div class="box account-menu">
      <div class="account-greeting"><b>Xin chào, ${safe(name)}</b><span>${demoProfilePhone}</span></div>
      <a href="#bao-mat">Đổi mật khẩu</a><a href="#lich-su">Lịch sử giao dịch</a><a href="#ho-so">Quản lý tài khoản</a>
      ${button('Đăng xuất','data-logout','link')}</div></details></div>`:button('Đăng nhập','data-login','primary compact');
  }
  function setProfileAvatar(url){
    if(state.profile.avatar.startsWith('blob:')) URL.revokeObjectURL(state.profile.avatar);
    state.profile.avatar=url;
    const photo=document.querySelector('.personal-photo');
    if(photo) photo.innerHTML=url?`<img src="${safe(url)}" alt="">`:`<span aria-hidden="true">${safe(state.profile.name.charAt(0))}</span>`;
    const error=document.querySelector('#avatar-error');
    if(error) error.textContent='';
    renderAccount();
  }
  function render(){
    const previous=state.route;
    const requested=location.hash.slice(1);
    const article=demoCatalog.article(requested.replace(/^bai-viet-([1-6])$/,'bai-viet-0-$1'));
    const productDetail=['qua-tang','cong-thanh-toan'].includes(requested);
    const catalog=['gioi-thieu','san-pham','dich-vu','vien-thong','tin-tuc'].includes(requested)||productDetail;
    document.body.classList.toggle('catalog-page',catalog);
    state.route=article||productDetail||Object.hasOwn(service,requested)||Object.hasOwn(pages,requested)||Object.hasOwn(profileRoutes,requested)||['thanh-toan','ket-qua','bao-mat-quen'].includes(requested)?requested:'home';
    const key=state.route;
    document.body.classList.toggle('saved-payment-active',(Object.hasOwn(profileRoutes,key)||key==='bao-mat-quen')&&state.signed);
    if(previous!==key || !document.querySelector('#app > *')) {
      const footer=document.querySelector('#footer-links');
      footer.open=key==='home'||(catalog&&!(key==='gioi-thieu'&&state.signed));
      footer.querySelector('summary span').textContent=footer.open?'Thu gọn chân trang':'Mở rộng chân trang';
    }
    if(Object.hasOwn(service,key)){
      if(state.kind!==key || (previous!==key && previous!=='thanh-toan' && key==='home')){
        state.amount=null;
        state.method='';
      }
      state.kind=key;
      app.innerHTML=(key==='home'?hero():'')+drawShop()+(key==='home'?sections():'');
      bindShop();
    }else if(article){
      app.innerHTML=article;
    }else if(key==='gioi-thieu'){
      app.innerHTML=demoCatalog.intro();
    }else if(key==='san-pham'||productDetail){
      app.innerHTML=demoCatalog.products();
    }else if(key==='dich-vu'||key==='vien-thong'){
      app.innerHTML=demoCatalog.services(key);
    }else if(key==='tin-tuc'){
      app.innerHTML=demoCatalog.news(state.newsFilter);
    }else if(key==='thanh-toan'){
      app.innerHTML=checkout();
      const payment=document.querySelector('#payment');
      if(payment) payment.onsubmit=event=>{event.preventDefault();finish(true);};
    }else if(key==='ket-qua') app.innerHTML=result();
    else if(Object.hasOwn(profileRoutes,key)||key==='bao-mat-quen'){
      app.innerHTML=profile(key);
      const recoveryForm=document.querySelector('#profile-recovery');
      if(recoveryForm){
        const phone=recoveryForm.elements.phone;
        const send=recoveryForm.querySelector('[type=submit]');
        phone.oninput=()=>{phone.value=phone.value.replace(/[^0-9]/g,'');send.disabled=!isPhone(phone.value);};
        recoveryForm.onsubmit=event=>{event.preventDefault();if(send.disabled) return;
          if(phone.value!==demoProfilePhone){recoveryForm.querySelector('.error').textContent=`Dùng số tài khoản demo ${demoProfilePhone}.`;return;}
          recovery('otp',phone.value,true);};
      }
      const security=document.querySelector('#security-form');
      if(security){
        const {old,password,repeat}=security.elements;
        const save=security.querySelector('[type=submit]');
        const error=security.querySelector('.error');
        security.oninput=()=>{
          error.textContent='';
          save.disabled=!old.value||password.value.length<8||!/[A-Z]/.test(password.value)||!/[a-z]/.test(password.value)||repeat.value!==password.value;
        };
        security.onreset=()=>{save.disabled=true;error.textContent='';};
        for(const toggle of security.querySelectorAll('.recover-eye')) toggle.onclick=()=>{
          const input=toggle.previousElementSibling;
          const reveal=input.type==='password';
          input.type=reveal?'text':'password';
          toggle.setAttribute('aria-pressed',String(reveal));
          const label=security.querySelector(`label[for="${input.id}"]`).textContent.trim().replace(/\s*\*$/,'');
          toggle.setAttribute('aria-label',`${reveal?'Ẩn':'Hiện'} ${label.toLowerCase()}`);
        };
        security.onsubmit=event=>{
          event.preventDefault();
          if(save.disabled) return;
          if(old.value!=='Demo1234'){error.textContent='Mật khẩu cũ demo không chính xác.';return;}
          security.reset();
          recovery('success',demoProfilePhone,true);
        };
      }
      const form=document.querySelector('#profile-form');
      if(form){
        const {name,email,gender,birth}=form.elements;
        const save=form.querySelector('button[type=submit]');
        const status=document.querySelector('#profile-status');
        function updateSave(){
          const changed=name.value.trim()!==state.profile.name||email.value.trim()!==state.profile.email||gender.value!==state.profile.gender||birth.value!==state.profile.birth;
          save.disabled=!changed||!name.value.trim()||!form.checkValidity();
        }
        const uploader=document.querySelector('.personal-upload input');
        uploader.onchange=()=>{
          const file=uploader.files[0];
          if(!file) return;
          if(!['image/png','image/jpeg'].includes(file.type)||file.size>=10*1024*1024){
            document.querySelector('#avatar-error').textContent='Chọn ảnh PNG hoặc JPEG dưới 10 MB.';
            return;
          }
          const url=URL.createObjectURL(file);
          const image=new Image();
          image.onload=()=>{if(form.isConnected) setProfileAvatar(url);else URL.revokeObjectURL(url);};
          image.onerror=()=>{
            URL.revokeObjectURL(url);
            const error=document.querySelector('#avatar-error');
            if(error) error.textContent='Không thể mở ảnh này.';
          };
          image.src=url;
        };
        form.addEventListener('input',()=>{
          status.textContent='';
          updateSave();
        });
        form.addEventListener('submit',event=>{
          event.preventDefault();
          if(save.disabled) return;
          state.profile={...state.profile,name:name.value.trim(),email:email.value.trim(),gender:gender.value,birth:state.profile.birth||birth.value};
          document.querySelector('.personal-identity strong').textContent=state.profile.name;
          renderAccount();
          if(state.profile.birth) birth.disabled=true;
          updateSave();
          status.textContent='Đã lưu thay đổi';
        });
      }
    }
    else app.innerHTML=drawPage(key);
    renderAccount();
    for(const el of navigation.querySelectorAll('a')){
      if(el.hash==='#'+key||(key==='vien-thong'&&el.hash==='#dich-vu')||(productDetail&&el.hash==='#san-pham')) el.setAttribute('aria-current','page'); else el.removeAttribute('aria-current');
    }
    if(previous!==key){
      menu.setAttribute('aria-expanded','false');
      navigation.classList.remove('open');
      if(productDetail) document.getElementById(requested)?.scrollIntoView();
      else window.scrollTo(0,0);
    }
  }
  document.addEventListener('click',event=>{
    const target=event.target.closest('button');
    if(!target) return;
    if(target.hasAttribute('data-login')) login();
    if(target.hasAttribute('data-logout')){state.signed=false;go('home');}
    if(target.hasAttribute('data-retry')){state.result=null;go('thanh-toan');}
    if(target.hasAttribute('data-remove-avatar')) setProfileAvatar('');
    if(target.hasAttribute('data-search')) searchDemo();
    if(target.dataset.record){
      const record=state.records.find(item=>item.id===target.dataset.record);
      if(record) popup('Chi tiết giao dịch',row('Dịch vụ',service[record.kind])+row('Mã giao dịch',record.id)+row('Trạng thái',recordStatus(record))+(record.phone?row('Số điện thoại',safe(record.phone)):'')+row('Tổng thanh toán',money(record.total),'total'));
    }
    if(target.dataset.guide){
      document.querySelector('#app-guide').outerHTML=appGuide(Number(target.dataset.guide));
      document.querySelector(`[data-guide="${target.dataset.guide}"]`).focus({preventScroll:true});
    }
    if(target.dataset.savedAdd||target.dataset.savedDefault||target.dataset.savedRemove) editSavedPayment(target);
    if(target.dataset.bank){state.bankMode=target.dataset.bank;render();}
    if(target.dataset.news){
      state.newsFilter=target.dataset.news;
      render();
      document.querySelector(`[data-news="${state.newsFilter}"]`)?.focus({preventScroll:true});
    }
    if(target.hasAttribute('data-history-filters')) openHistoryFilters();
    if(target.dataset.history){state.historyFilter=target.dataset.history;render();}
    if(target.hasAttribute('data-fail')) finish(false);
    if(target.hasAttribute('data-cancel')) popup('Hủy giao dịch?',`<p class="inside">Bạn có thể trở lại chọn dịch vụ hoặc giữ đơn hàng hiện tại.</p><div class="actions">${button('Hủy giao dịch','type="button" data-confirm-cancel','secondary')}${button('Tiếp tục thanh toán','type="button" data-continue')}</div>`);
    if(target.hasAttribute('data-confirm-cancel')){
      const kind=state.order?.kind||'home';
      state.order=null;
      state.result=null;
      closeModal();
      go(kind);
    }
    if(target.hasAttribute('data-continue')) closeModal();
  });
  document.querySelector('#footer-links').addEventListener('toggle',event=>{
    const footer=event.currentTarget;
    footer.querySelector('summary span').textContent=footer.open?'Thu gọn chân trang':'Mở rộng chân trang';
  });
  account.addEventListener('click',event=>{
    if(event.target.closest('.account-menu a')) account.querySelector('details').open=false;
  });
  menu.onclick=()=>menu.setAttribute('aria-expanded',String(navigation.classList.toggle('open')));
  window.addEventListener('hashchange',()=>{closeModal();render();});
  render();
})({"img78120250512113620113":"assets/productMobile.png","img78120250512113620116":"assets/productShop.png","img78120250512113620114":"assets/productOnline.png","img78120250512113620115":"assets/productFinance.png","imgDigigiftQuaTangDienTu8004002":"assets/newsOne.png","imgDigigiftQuaTangDienTu8004003":"assets/newsTwo.png","imgDigigiftQuaTangDienTu8004004":"assets/newsThree.png","imgChangeYellowPartsToRedDe7578592K1":"assets/imgChangeYellowPartsToRedDe7578592K1.png","imgLayer21":"assets/imgLayer21.png","imgTransformShieldIconToGiftCbdfbea92K1":"assets/imgTransformShieldIconToGiftCbdfbea92K1.png","video":"assets/home-video.mp4?v=hd1"});
