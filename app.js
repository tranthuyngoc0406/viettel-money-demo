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
  const paymentText = {wallet:'Mô phỏng xác nhận từ ví Viettel Money',atm:'Tài khoản ngân hàng, VietQR hoặc thẻ ATM',international:'Visa, Mastercard, JCB · phí 2.000đ + 2%'};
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
  const pages = {
    'gioi-thieu':['Hệ sinh thái tài chính toàn diện','Khám phá Viettel Money và các tiện ích số hằng ngày.'],
    'san-pham':['Sản phẩm dịch vụ đa dạng','Tìm kiếm các dịch vụ phù hợp với nhu cầu của bạn.'],
    'dich-vu':['Dịch vụ nổi bật','Nạp tiền điện thoại, nạp data và mua mã thẻ Viettel.'],
    'vien-thong':['Viễn thông','Truy cập nhanh các dịch vụ điện thoại và data.'],
    'tin-tuc':['Tin tức & Khuyến mại','Cập nhật thông tin và ưu đãi.'],
    'ho-tro':['Hỗ trợ','Hướng dẫn thao tác trên bản demo Viettel Money.']
  };
  const state = {signed:false, route:'home',kind:'home', phone:'', amount:20000, method:'wallet', bankMode:'qr', order:null,result:null,records:[], newsFilter:'all', historyFilter:'all'};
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
  const drawCards = items => `<div class="grid">${items.map(([heading,desc,image,route])=>`<article class="card">${image?`<img src="${image}" alt="" loading="lazy">`:''}<h3>${route?.startsWith('#')?`<a href="${route}">${heading}</a>`:heading}</h3><p>${desc}</p></article>`).join('')}</div>`;
  const title = (heading,subtitle='') => `<div class="title"><h2>${heading}</h2>${subtitle?`<p>${subtitle}</p>`:''}</div>`;
  const options = (name, choices, chosen, cls='') => `<div class="choices ${cls}">${choices.map(([value,label,description])=>`<label class="option"><input type="radio" name="${name}" value="${value}" ${String(chosen)===String(value)?'checked':''}><span>${label}${description?`<small>${description}</small>`:''}</span></label>`).join('')}</div>`;
  const fee = (amount,method) => method==='international' ? 2000+Math.round(amount*.02) : 0;
  const currentTotal = () => state.amount+fee(state.amount,state.method);
  const isPhone = value => /^0[35789]\d{8}$/.test(value);
  const isViettelDemoNumber = value => /^(03[2-9]|086|096|097|098)/.test(value);
  function hero(){
    return `<section class="hero">${assets.video?`<video src="${assets.video}" autoplay muted loop playsinline aria-hidden="true"></video>`:''}<div class="hero-copy"><span class="demo-mark">Đồ án UI/UX · Bản demo</span><h1>Hệ sinh thái tài chính số Viettel Money</h1><p>Nạp tiền, mua data và mã thẻ điện thoại ngay trên web.</p><a href="#services" id="hero-service" class="primary">Khám phá dịch vụ</a></div><img class="hero-media" src="${assets.imgWeb2Scaled1}" alt="Ứng dụng Viettel Money"></section>`;
  }
  function drawShop(){
    return `<section id="services" class="section tint"><div class="wrap">${title(state.kind==='card'?'Mua mã thẻ điện thoại':'Nạp ngay nhận quà khủng','Chọn dịch vụ, kiểm tra đơn hàng và thanh toán mô phỏng.')} ${tabs()}
    <form id="shop" class="layout" novalidate><section class="box"><h2>Nhập thông tin</h2>
    ${state.kind==='card'?'<p class="notice">Mã thẻ Viettel hiển thị sau khi thanh toán.</p>':`${state.kind==='data'?'<p class="notice">Gói data dành cho thuê bao Viettel.</p>':''}${field('Số điện thoại *','phone',`type="tel" inputmode="numeric" placeholder="Nhập số điện thoại mẫu" value="${safe(state.phone)}" aria-describedby="phone-error" maxlength="14" autocomplete="off"`)}<p id="phone-error" class="error" role="status"></p>`}
    <fieldset class="choice-set"><legend>${state.kind==='data'?'Chọn gói cước':'Chọn mệnh giá'} *</legend>${options('amount',state.kind==='data'?Object.entries(packs).map(([id,label])=>[Number(id)*1000,label,money(Number(id)*1000)]):[10000,20000,50000,100000,200000,500000].map(n=>[n,money(n)]),state.amount)}</fieldset>
    <fieldset class="choice-set"><legend>Phương thức thanh toán *</legend>${options('method',Object.entries(methods).map(([id,label])=>[id,label,paymentText[id]]),state.method,'methods')}</fieldset>
    ${state.signed?'<p class="muted">Bạn đang sử dụng tài khoản demo.</p>':`<p>Đăng nhập để xem ưu đãi. ${button('Đăng nhập','type="button" data-login','link')}</p>`}</section>
    <aside class="box"><h2>Thông tin đơn hàng</h2>${row('Dịch vụ',service[state.kind])}${state.kind==='card'?'':row('Số điện thoại','<span id="summary-phone">—</span>')}${row('Mệnh giá','<span id="summary-amount"></span>')}${row('Phí giao dịch','<span id="summary-fee"></span>')}${row('Tổng thanh toán','<span id="summary-total"></span>','total')}${button('Thanh toán','type="submit"','primary full')}</aside>
    </form></div></section>`;
  }
  function bindShop(){
    const form = document.querySelector('#shop');
    if(!form) return;
    const phone = form.elements.phone;
    const error = document.querySelector('#phone-error');
    function summary(){
      for(const [id,value] of [['summary-phone',state.phone||'—'],['summary-amount',money(state.amount)],['summary-fee',money(fee(state.amount,state.method))],['summary-total',money(currentTotal())]]){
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
      state.amount=Number(form.elements.amount.value);
      state.method=form.elements.method.value;
      summary();
    });
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(phone && !isPhone(state.phone)){showError('Số điện thoại không hợp lệ. Vui lòng nhập lại.');phone.focus();return;}
      if(state.kind==='data'&&!isViettelDemoNumber(state.phone)){showError('Gói data chỉ áp dụng cho số Viettel mẫu. Thử 0980000000.');phone.focus();return;}
      state.order={kind:state.kind,phone:state.kind==='card'?'':state.phone,amount:state.amount,method:state.method,total:currentTotal()};
      state.bankMode='qr';
      go('thanh-toan');
    });
    document.querySelector('#hero-service')?.addEventListener('click',event=>{
      event.preventDefault();
      document.querySelector('#services').scrollIntoView({behavior:'smooth'});
    });
    summary();
  }
  function sections(){
    return `<section class="section"><div class="wrap">${title('Sản phẩm dịch vụ đa dạng')}${drawCards(productCards)}<p class="center">${anchor('Xem tất cả','san-pham')}</p></div></section>
    <section class="section tint"><div class="wrap">${title('Tải app ngay – Mở khóa muôn vàn ưu đãi')}<div class="center">${anchor('Tìm hiểu ứng dụng','gioi-thieu','secondary')}</div></div></section>
    <section class="section"><div class="wrap">${title('Tin tức khuyến mãi')}${drawCards(news)}<p class="center">${anchor('Xem tất cả','tin-tuc')}</p></div></section>
    <section class="section tint"><div class="wrap">${title('Bảo mật và an toàn')}${drawCards([['Đa dạng tiện ích','',assets.imgChangeYellowPartsToRedDe7578592K1],['An toàn tuyệt đối','',assets.imgLayer21],['Ưu đãi ngập tràn','',assets.imgTransformShieldIconToGiftCbdfbea92K1]])}</div></section>`;
  }
  const crumb = (target='home',label='Trang chủ') => `<a href="#${target}" class="crumb">‹ ${label}</a>`;
  function drawPage(key){
    let content='';
    if(key==='gioi-thieu'||key==='san-pham') content=drawCards(productCards);
    if(key==='dich-vu'||key==='vien-thong') content=telecom()+`<p class="center">${anchor('Xem dịch vụ Viễn thông','vien-thong','secondary')}</p>`;
    if(key==='tin-tuc'){
      const filters=[['all','Tất cả'],['tin','Tin tức'],['uu-dai','Khuyến mại']];
      content=`<div class="filters">${filters.map(([id,label])=>button(label,`data-news="${id}" aria-pressed="${state.newsFilter===id}"`,state.newsFilter===id?'primary':'secondary')).join('')}</div>`+drawCards(news.filter(row=>state.newsFilter==='all'||row[3]===state.newsFilter));
    }
    if(key==='ho-tro') content=`<div class="box"><h2>Hướng dẫn demo</h2><details><summary>Nạp tiền và nạp data</summary><p>Dùng số điện thoại mẫu 0980000000. Nhập số ngắn hoặc sai định dạng để thử thông báo lỗi.</p></details><details><summary>Đăng nhập và thanh toán</summary><p>Chọn dữ liệu mẫu ngay trong hộp thoại. Dữ liệu chỉ dùng trong phiên demo.</p></details><div class="actions">${telecom()}</div></div>`;
    return `<section class="banner"><div class="wrap">${crumb()}<h1>${pages[key][0]}</h1><p>${pages[key][1]}</p></div></section><section class="section"><div class="wrap">${content}</div></section>`;
  }
  function checkout(){
    const order=state.order;
    if(!order) return `<section class="section"><div class="wrap flow box"><h1>Chưa có đơn hàng</h1><div class="actions">${anchor('Về trang chủ','home')}</div></div></section>`;
    let detail='';
    if(order.method==='wallet'||(order.method==='atm'&&state.bankMode==='qr')){
      detail=`<div class="simulator"><strong>QR mô phỏng</strong><span>Mã demo VM-0001</span></div>`;
    }else if(order.method==='atm'&&state.bankMode==='bank'){
      detail=select('Ngân hàng','bank','<option value="">Chọn ngân hàng mẫu</option><option>Ngân hàng A</option><option>Ngân hàng B</option>')+select('Tài khoản mẫu','number','<option value="">Chọn tài khoản</option><option>TK DEMO · 0001</option>');
    }else{
      detail=select('Thẻ thanh toán mẫu','card','<option value="">Chọn thẻ</option><option>DEMO · •••• 0001</option>')+'<div class="notice">Thẻ thử nghiệm có sẵn để minh họa thao tác.</div>';
    }
    return `<section class="section"><div class="wrap flow">${crumb(order.kind,'Quay lại đơn hàng')}<div class="box">
      <h1>${methods[order.method]}</h1><p class="muted inside">Thanh toán mô phỏng · ${service[order.kind]}</p>
      ${order.method==='atm'?`<div class="filters">${[['qr','VietQR'],['bank','Internet Banking'],['atm','Nhập thẻ ATM']].map(([id,label])=>button(label,`type="button" data-bank="${id}" aria-pressed="${state.bankMode===id}"`,state.bankMode===id?'primary':'secondary')).join('')}</div>`:''}
      <form id="payment">${detail}${row('Tổng thanh toán',money(order.total),'total')}<div class="actions">${button('Xác nhận thanh toán','type="submit"')}${button('Mô phỏng thất bại','type="button" data-fail','secondary')}${button('Hủy giao dịch','type="button" data-cancel','link')}</div></form>
    </div></div></section>`;
  }
  function finish(success){
    const order=state.order;
    if(!order) return;
    state.result={...order,success,id:'VM-'+String(state.records.length+1).padStart(4,'0')};
    if(state.signed) state.records.push(state.result);
    closeModal();
    go('ket-qua');
  }
  function result(){
    const r=state.result;
    if(!r) return checkout();
    return `<section class="section"><div class="wrap flow">${crumb()}<article class="box result"><div class="status ${r.success?'':'failed'}" aria-hidden="true">${r.success?'✓':'×'}</div><h1>${r.success?'Thanh toán thành công!':'Giao dịch thất bại!'}</h1><p class="muted">${r.success?'Biên nhận giao dịch demo.':'Vượt quá thời gian giao dịch. Bạn có thể thử lại.'}</p>${row('Dịch vụ',service[r.kind])}${r.phone?row('Số điện thoại',safe(r.phone)):''}${r.success&&r.kind==='card'?row('Mã thẻ (demo)','DEMO-2048-0064'):''}${row('Mã giao dịch',r.id)}${row('Tổng thanh toán',money(r.total),'total')}<div class="actions">${r.success?anchor('Thực hiện thêm',r.kind):anchor('Thử lại','thanh-toan')}${state.signed?anchor('Lịch sử giao dịch','lich-su','secondary'):button('Đăng nhập','type="button" data-login','secondary')}</div></article></div></section>`;
  }
  function profile(key){
    if(!state.signed) return `<section class="section"><div class="wrap flow box"><h2>Đăng nhập để truy cập</h2>${button('Đăng nhập','data-login')}</div></section>`;
    const records=state.records.filter(r=>state.historyFilter==='all'||(r.success?'success':'fail')===state.historyFilter);
    const history=key==='lich-su';
    return `<section class="section"><div class="wrap flow">${crumb()}<article class="box"><h1>${history?'Lịch sử giao dịch':'Hồ sơ cá nhân'}</h1><div class="actions inside">${anchor('Hồ sơ','ho-so','secondary')}${anchor('Lịch sử giao dịch','lich-su','secondary')}</div>
      ${history?`<div class="filters">${[['all','Tất cả'],['success','Hoàn thành'],['fail','Thất bại']].map(([id,label])=>button(label,`data-history="${id}" aria-pressed="${state.historyFilter===id}"`,state.historyFilter===id?'primary':'secondary')).join('')}</div>${records.length?records.map(r=>`<div class="transaction"><span>${r.id} · ${service[r.kind]}</span><b>${money(r.total)}</b><span>${r.success?'Hoàn thành':'Thất bại'}</span></div>`).join(''):'<p>Chưa có giao dịch trong bộ lọc này.</p>'}`:`${row('Tên tài khoản','Tài khoản demo')}${row('Trạng thái','Đã đăng nhập')}${button('Đăng xuất','data-logout','secondary')}`}</article></div></section>`;
  }
  function closeModal(){ if(modal.open) modal.close(); }
  function popup(heading,body){
    modal.innerHTML=`<div class="modal-head"><h2>${heading}</h2><button type="button" class="close" aria-label="Đóng">×</button></div>${body}`;
    modal.querySelector('.close').onclick=closeModal;
    if(!modal.open) modal.showModal();
  }
  function login(mode='otp',stage='start'){
    const choices=[['otp','OTP'],['password','Mật khẩu'],['qr','QR']];
    const modes=`<div class="filters">${choices.map(([id,label])=>button(label,`type="button" data-mode="${id}" aria-pressed="${mode===id}"`,mode===id?'primary':'secondary')).join('')}</div>`;
    const phone=select('Số điện thoại mẫu','phone','<option value="">Chọn tài khoản demo</option><option value="demo">Tài khoản Viettel Money demo</option>');
    const sample=(label,name)=>select(label,name,'<option value="">Chọn dữ liệu mẫu</option><option value="valid">Dữ liệu hợp lệ</option><option value="invalid">Dữ liệu không hợp lệ</option>');
    let fields;
    if(mode==='qr') fields='<div class="simulator">QR đăng nhập mô phỏng</div>';
    else if(stage==='verify') fields=sample('Mã OTP mẫu','credential');
    else if(stage==='reset') fields=sample('Mật khẩu mới mẫu','credential');
    else if(mode==='password') fields=phone+sample('Mật khẩu mẫu','credential');
    else fields=phone;
    popup(mode==='recover'?'Quên mật khẩu':'Đăng nhập Viettel Money',`${modes}<form id="login-form">${fields}<p class="error" role="status"></p>${button(mode==='qr'?'Xác nhận quét QR mô phỏng':stage==='reset'?'Tạo mật khẩu mới':mode==='password'?'Đăng nhập':stage==='verify'?'Xác nhận OTP':'Tiếp tục','type="submit"','primary full')}${mode==='password'?`<p class="center">${button('Quên mật khẩu','type="button" data-recover','link')}</p>`:''}</form>`);
    for(const el of modal.querySelectorAll('[data-mode]')) el.onclick=()=>login(el.dataset.mode);
    const recover=modal.querySelector('[data-recover]');
    if(recover) recover.onclick=()=>login('recover');
    modal.querySelector('form').onsubmit=event=>{
      event.preventDefault();
      const credential=event.currentTarget.elements.credential;
      if(credential?.value==='invalid'){
        event.currentTarget.querySelector('.error').textContent='Dữ liệu mẫu không hợp lệ. Vui lòng thử lại.';
        return;
      }
      if(mode==='otp'&&stage==='start') return login(mode,'verify');
      if(mode==='recover'&&stage==='start') return login(mode,'verify');
      if(mode==='recover'&&stage==='verify') return login(mode,'reset');
      state.signed=true;
      closeModal();
      go('home');
    };
  }
  function render(){
    const previous=state.route;
    const requested=location.hash.slice(1);
    state.route=Object.hasOwn(service,requested)||Object.hasOwn(pages,requested)||['thanh-toan','ket-qua','ho-so','lich-su'].includes(requested)?requested:'home';
    const key=state.route;
    if(Object.hasOwn(service,key)){
      if(state.kind!==key) state.amount=key==='data'?30000:20000;
      state.kind=key;
      app.innerHTML=(key==='home'?hero():'')+drawShop()+(key==='home'?sections():'');
      bindShop();
    }else if(key==='thanh-toan'){
      app.innerHTML=checkout();
      const payment=document.querySelector('#payment');
      if(payment) payment.onsubmit=event=>{event.preventDefault();finish(true);};
    }else if(key==='ket-qua') app.innerHTML=result();
    else if(key==='ho-so'||key==='lich-su') app.innerHTML=profile(key);
    else app.innerHTML=drawPage(key);
    account.innerHTML=state.signed?`<details class="account-pop"><summary>Tài khoản demo</summary><div class="box"><a href="#ho-so">Hồ sơ cá nhân</a><a href="#lich-su">Lịch sử giao dịch</a>${button('Đăng xuất','data-logout','link')}</div></details>`:button('Đăng nhập','data-login','primary compact');
    for(const el of navigation.querySelectorAll('a')){
      if(el.hash==='#'+key) el.setAttribute('aria-current','page'); else el.removeAttribute('aria-current');
    }
    if(previous!==key){
      menu.setAttribute('aria-expanded','false');
      navigation.classList.remove('open');
      window.scrollTo(0,0);
    }
  }
  document.addEventListener('click',event=>{
    const target=event.target.closest('button');
    if(!target) return;
    if(target.hasAttribute('data-login')) login();
    if(target.hasAttribute('data-logout')){state.signed=false;go('home');}
    if(target.dataset.bank){state.bankMode=target.dataset.bank;render();}
    if(target.dataset.news){state.newsFilter=target.dataset.news;render();}
    if(target.dataset.history){state.historyFilter=target.dataset.history;render();}
    if(target.hasAttribute('data-fail')) finish(false);
    if(target.hasAttribute('data-cancel')) popup('Hủy giao dịch?',`<p class="inside">Bạn có thể trở lại chọn dịch vụ hoặc giữ đơn hàng hiện tại.</p><div class="actions">${anchor('Hủy giao dịch',state.order?.kind||'home','secondary')}${button('Tiếp tục thanh toán','type="button" data-continue')}</div>`);
    if(target.hasAttribute('data-continue')) closeModal();
  });
  menu.onclick=()=>menu.setAttribute('aria-expanded',String(navigation.classList.toggle('open')));
  window.addEventListener('hashchange',()=>{closeModal();render();});
  render();
})({"imgTmdtTichxanhPng":"https://www.figma.com/api/mcp/asset/a7339cf4-8345-4728-969c-0480a1cc48a6.png","imgGroup":"https://www.figma.com/api/mcp/asset/d519cda8-f2ca-4abb-b917-cbdc40cf9d69.svg","imgGroup1":"https://www.figma.com/api/mcp/asset/4439b783-9dbc-4537-bbfd-f5725953fe58.svg","imgGroup2":"https://www.figma.com/api/mcp/asset/81878653-c44e-43c0-a041-009117c28fdf.svg","imgGroup3":"https://www.figma.com/api/mcp/asset/0345a693-14c1-45ec-a2fa-cd563c35d9e6.svg","imgChevronDown":"https://www.figma.com/api/mcp/asset/25a197c9-6f0b-4ad2-afcb-64ffd39f6c3f.svg","imgLine8":"https://www.figma.com/api/mcp/asset/5bfed315-8eee-4b72-be4b-88395d609212.svg","imgLine5":"https://www.figma.com/api/mcp/asset/c11f2a85-6cde-427d-804f-3672570885e6.svg","imgLine7":"https://www.figma.com/api/mcp/asset/52460d9b-b616-4c56-acf2-ffd3deeaadb2.svg","imgLine2":"https://www.figma.com/api/mcp/asset/498175dc-f45a-4385-b118-702a14abfc36.svg","imgLine9":"https://www.figma.com/api/mcp/asset/42528b1b-b9d4-40e6-828f-b26dcb7fa898.svg","imgLine1":"https://www.figma.com/api/mcp/asset/a833a83d-3699-4cb9-9f5c-b819d3785153.svg","imgF7LogoApple":"https://www.figma.com/api/mcp/asset/4a313ad0-e042-46d7-bd6a-a0a78ef23324.svg","imgBxlPlayStore":"https://www.figma.com/api/mcp/asset/b198deac-369e-4bcd-8ec5-d1770b08b3e6.svg","imgLine10":"https://www.figma.com/api/mcp/asset/c0d94dd5-2291-4b7c-83ea-14f02cce777f.svg","imgLine6":"https://www.figma.com/api/mcp/asset/3ca65fa9-4d93-4a3f-8722-110b784a89bf.svg","imgFrame67":"https://www.figma.com/api/mcp/asset/4fe92c37-f1b8-455f-b303-5e240a5097e2.svg","imgWeb2Scaled1":"https://www.figma.com/api/mcp/asset/5520d1bd-0c4f-4063-b965-cd94dad4695e.png","imgVuesaxLinearArrowLeft":"https://www.figma.com/api/mcp/asset/77d8ca74-5086-46b9-8bb0-43dccf5f0af2.svg","imgDigigiftQuaTangDienTu8004001":"https://www.figma.com/api/mcp/asset/ac03ca0a-73e6-438c-8db7-23c00d171a77.png","imgVuesaxLinearArrowLeft1":"https://www.figma.com/api/mcp/asset/32cdd7d9-38f2-4406-a664-36364ac32704.svg","imgLogoViettelMoney1":"https://www.figma.com/api/mcp/asset/d9ec63cd-ce4c-4165-89c5-ba439e263dcf.png","imgCreditCard":"https://www.figma.com/api/mcp/asset/24ff652f-9f43-4f13-be29-f41cdd7f8abe.svg","imgGlobe":"https://www.figma.com/api/mcp/asset/cb5dc3e6-29bd-4851-93d5-e72a60e2144d.svg","imgBank":"https://www.figma.com/api/mcp/asset/4f4157d1-c6c0-4ddc-95b5-b67830b7df7b.svg","imgVuesaxLinearSearchNormal":"https://www.figma.com/api/mcp/asset/e259b761-9fcb-4968-a30d-8cedcfe368e3.svg","imgChevronDown1":"https://www.figma.com/api/mcp/asset/e5330be0-a56a-40b3-907b-efc167e06d25.svg","imgChevronDown2":"https://www.figma.com/api/mcp/asset/228112f4-9184-4d27-94d0-069828ffdac0.svg","img78120250512113620113":"https://www.figma.com/api/mcp/asset/a5219365-9f62-440b-a12e-d79610bce8aa.png","img78120250512113620116":"https://www.figma.com/api/mcp/asset/ba92973f-8276-4a49-9a5e-17b094055ce2.png","img78120250512113620114":"https://www.figma.com/api/mcp/asset/65e87f4d-3ab1-47b7-adb1-15b1af46c8a9.png","img78120250512113620115":"https://www.figma.com/api/mcp/asset/b3c739ef-bf20-4ac9-a44f-81fa39ee172c.png","imgQrCodeImage":"https://www.figma.com/api/mcp/asset/117a5942-5be3-4285-89f4-334c7492c4ab.png","imgDigigiftQuaTangDienTu8004002":"https://www.figma.com/api/mcp/asset/d947d3df-b7c7-4f3e-ae1d-370938a7af6a.png","imgDigigiftQuaTangDienTu8004003":"https://www.figma.com/api/mcp/asset/1368862e-673f-4299-8995-676ac349e465.png","imgDigigiftQuaTangDienTu8004004":"https://www.figma.com/api/mcp/asset/4914da6c-9a7f-4e1e-9389-17957ac5c6d3.png","img1374437684E0A0F7A32Ea49C3B3F8F6C921572F7811":"https://www.figma.com/api/mcp/asset/f6b04028-0a34-4f8c-9b55-74c0c10803ac.png","imgWeb2Scaled2":"https://www.figma.com/api/mcp/asset/e1dd84c0-c350-4c36-bb17-e9276ccfafbe.png","imgWeb2Scaled3":"https://www.figma.com/api/mcp/asset/5d3bcb17-1231-484a-98d8-4ba3f33df32b.png","img4Cb7564Bb0D46038D0Ed4261Cfe9159B1":"https://www.figma.com/api/mcp/asset/1847a712-139e-4a92-96fa-96ab6ca1b648.png","imgChangeYellowPartsToRedDe7578592K1":"https://www.figma.com/api/mcp/asset/8fa4df41-cfaf-427c-ae1f-c4da7457880e.png","imgLayer21":"https://www.figma.com/api/mcp/asset/210745a6-8e6f-4bea-9acf-e8b880a1b62f.png","imgTransformShieldIconToGiftCbdfbea92K1":"https://www.figma.com/api/mcp/asset/79f6d154-7271-4bf5-a424-6f9a1c19be59.png","img40007Layer92":"https://www.figma.com/api/mcp/asset/cbde95ff-4b2e-4312-a488-4358d1bcd65b.png","imgGroup4":"https://www.figma.com/api/mcp/asset/de1a90ac-c81f-4b4d-a90a-1200c3f664d5.svg","imgGroup5":"https://www.figma.com/api/mcp/asset/08aba261-2a52-4c87-83d9-a835f8c0f014.svg","imgEllipse3":"https://www.figma.com/api/mcp/asset/1b586925-f175-4d34-b1db-1f8037007112.svg","imgFrame144":"https://www.figma.com/api/mcp/asset/60b17142-9aaf-4ada-8d1b-9dc91ee91696.svg","imgGroup13":"https://www.figma.com/api/mcp/asset/37ba49e7-aabf-4c87-b499-b6ee220f8308.svg","imgInformationIcon":"https://www.figma.com/api/mcp/asset/01eab724-3b65-48d9-a2c2-32efa70067c9.svg","imgEllipse8":"https://www.figma.com/api/mcp/asset/3339f820-7b46-4d11-8f93-5cb113adeeb2.svg","imgEllipse9":"https://www.figma.com/api/mcp/asset/721742ad-5fb0-468b-89b8-05217f61512e.svg"});
