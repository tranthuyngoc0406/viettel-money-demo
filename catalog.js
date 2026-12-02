'use strict';

window.demoCatalog = (() => {
  const art = (name, alt='', type='webp') => `<img src="assets/catalog/${name}.${type}" alt="${alt}">`;
  const link = (caption, route, className='') => `<a class="${className}" href="#${route}">${caption}</a>`;
  const hero = (name, label) => `<div class="catalog-hero ${name==='products'?'catalog-hero-products':''}">${art(name,label)}${name==='products'?'<p>ĐA DẠNG SẢN PHẨM DỊCH VỤ<br>VỚI VIETTEL MONEY</p>':''}</div>`;
  const breadcrumb = label => `<div class="catalog-crumb">${link('Trang chủ','home')} / <span>${label}</span></div>`;
  const download = () => `<section class="catalog-download">
    ${art('download','')}
    <div aria-label="Trải nghiệm trọn vẹn hơn trên ứng dụng Viettel Money">
    <p><span>Nhiều tiện ích hơn</span><span>Ưu đãi độc quyền</span><span>Quản lý dễ dàng</span></p></div>
    <figure><img src="assets/app-download-qr.png" alt="QR tải Viettel Money"><figcaption>Quét mã để Tải ứng dụng</figcaption></figure>
  </section>`;

  const productPair = [
    ['gift','DIGIGIFT · GỬI TRAO QUAN TÂM','Quà tặng điện tử','Chọn và gửi quà điện tử cho người thân, bạn bè — một cách trao gửi yêu thương trong những dịp đặc biệt.','Khám phá quà tặng theo nhu cầu','Xem cách gửi và sử dụng quà','Khám phá quà tặng','Tìm hiểu DigiGift','Xem điều kiện áp dụng cho từng quà tặng.'],
    ['gateway','THANH TOÁN KHI MUA SẮM','Cổng thanh toán','Thanh toán đơn hàng trên website hoặc ứng dụng đối tác qua Cổng thanh toán Viettel Money.','Chọn tại bước thanh toán đơn hàng','Làm theo hướng dẫn trên kênh mua sắm','Xem hướng dẫn thanh toán','Tìm hiểu Cổng thanh toán','Phương thức và xác thực tùy kênh thanh toán.']
  ];
  const useCases = [
    ['Hết data khi đang di chuyển','Nạp điện thoại/data ngay trên web hoặc mở ứng dụng để tiếp tục kết nối.','Viettel Money','data'],
    ['Muốn gửi quà từ xa','Chọn quà tặng điện tử phù hợp và gửi ngay cho người thân, bạn bè.','DigiGift','qua-tang'],
    ['Mua sắm trên website đối tác','Chọn Cổng thanh toán Viettel Money tại bước thanh toán để hoàn tất đơn hàng.','Cổng thanh toán','cong-thanh-toan']
  ];
  function products(){
    return `${hero('products','Đa dạng sản phẩm dịch vụ với Viettel Money')}
      <div class="wrap catalog-content">${breadcrumb('Sản phẩm')}
      <section class="product-lead">${art('topup')}<div><small>VIETTEL MONEY</small><h1>Nạp điện thoại/data trên web — nhanh,<br> trực quan, không cần tải app</h1>
      <p>Khởi đầu từ việc nạp tiền/data ngay trên web, sau đó khám phá thêm các tiện ích tài chính số cho cuộc sống hàng ngày của bạn.</p>
      <div class="actions">${link('Khám phá ngay','dich-vu','primary')}${link('Tìm hiểu Viettel Money ›','gioi-thieu')}</div>
      <p>Nạp web không cần đăng nhập hay tải app — bắt đầu ngay với giao diện trực quan.</p></div></section>
      <div class="product-pair">${productPair.map(([image,label,name,description,step1,step2,cta,more,note],index)=>`<article class="catalog-card" id="${index?'cong-thanh-toan':'qua-tang'}">${art(image)}
       <div><small>${label}</small><h2>${name}</h2><p>${description}</p><ul><li>${step1}</li><li>${step2}</li></ul>
       <details><summary>${cta}</summary><p>${note}</p></details><p class="center">${more} ›</p><p>${note}</p></div></article>`).join('')}</div>
      <section class="product-cases"><header><h2>Một ngày, nhiều việc — luôn có cách tiện hơn</h2>${link('Chưa biết chọn gì? Nhận hỗ trợ →','ho-tro')}</header>
       <div>${useCases.map(([name,description,label,route],i)=>`<article>${art('use'+(i+1))}<h3>${name}</h3><p>${description}</p>${link(label+' ›',route)}</article>`).join('')}</div></section></div>${download()}`;
  }

  const hot = [
    ['shop','Mua sắm hoàn tiền','Mua sắm thỏa thích, nhận hoàn tiền hấp dẫn.','san-pham'],
    ['wifi','Data Online','Đăng ký data 4G/5G, kết nối mọi lúc, mọi nơi.','data'],
    ['mobile','Nạp điện thoại','Nạp tiền nhanh chóng cho thuê bao mọi nhà mạng.','home'],
    ['pig','Tích lũy','Gửi tiền linh hoạt, tích lũy cho mọi dự định.'],
    ['plus','Bảo hiểm điện tử','Bảo vệ bản thân và gia đình trước những rủi ro.'],
    ['bank','Gửi tiết kiệm','Gửi tiết kiệm an toàn, an tâm sinh lời mỗi ngày.'],
    ['ticket','Vietlott SMS','Mua vé Vietlott qua SMS, cơ hội trúng thưởng mỗi ngày.'],
    ['zap','Tiền điện','Thanh toán tiền điện nhanh chóng, đúng hạn.'],
    ['drop','Tiền nước','Thanh toán tiền nước tiện lợi, không lo trễ hạn.']
  ];
  const telecom = [
    ['Điện thoại cố định', [['phone','Điện thoại bàn không dây','Thanh toán cước điện thoại bàn không dây dễ dàng.'],['landline','ĐT bàn có dây Viettel','Thanh toán cước điện thoại cố định Viettel.']]],
    ['Điện thoại di động', [['mobile','Nạp điện thoại','Nạp tiền cho thuê bao di động mọi nhà mạng.','home'],['wifi','Mua Data 4G/5G','Đăng ký các gói data 4G/5G tốc độ cao.','data'],['card','Mua thẻ cào','Mua thẻ điện thoại, thẻ data nhanh chóng.','card']]],
    ['Thanh toán tự động', [['calendar','Thanh toán tự động','Tự động thanh toán cước đúng hạn, an tâm kết nối.']]],
    ['Data online', [['globe','Data Online','Mua gói data trực tuyến, kết nối mọi lúc, mọi nơi.','data']]]
  ];
  const serviceTabs = [['star','Dịch vụ hot','dich-vu'],['tel','Viễn thông','vien-thong'],['transfer','Chuyển tiền'],['bill','Hóa đơn'],['finance','Tài chính'],['shield','Bảo hiểm'],['entertainment','Mua sắm giải trí']];
  function serviceCards(items){
    return `<div class="catalog-service-grid" style="--columns:${items.length===9?3:items.length}">${items.map(([icon,title,description,route])=>{
      const content=`${art(icon,'','svg')}<div><h3>${title}</h3><p>${description}</p></div>`;
      return route?`<a href="#${route}">${content}</a>`:`<div>${content}</div>`;
    }).join('')}</div>`;
  }
  function services(route){
    const isTelecom=route==='vien-thong';
    const [icon,title]=serviceTabs[isTelecom?1:0];
    const description=isTelecom?'Kết nối dễ dàng, thanh toán tiện lợi các dịch vụ viễn thông trên Viettel Money.':'Tổng hợp các dịch vụ được nhiều khách hàng sử dụng trên Viettel Money.';
    return `${hero(isTelecom?'telecom':'services',isTelecom?'Ưu đãi dịch vụ viễn thông Viettel':'Tiết kiệm thông minh, lãi suất lên tới 8,6% một năm')}
      <div class="wrap catalog-content">
      <nav class="catalog-service-tabs" aria-label="Nhóm dịch vụ">${serviceTabs.slice(isTelecom?1:0,isTelecom?7:6).map(([image,label,target])=>target?`<a href="#${target}" ${route===target?'aria-current="page"':''}>${art(image,'','svg')}${label}</a>`:`<span>${art(image,'','svg')}${label}</span>`).join('')}${isTelecom?link('‹ Dịch vụ hot','dich-vu','catalog-service-back'):''}</nav>
      <section class="catalog-service-intro ${isTelecom?'is-telecom':''}">${art(icon,'','svg')}<div><h1>${title}</h1><p>${description}</p></div></section>
      ${isTelecom?telecom.map(([heading,items])=>`<section class="catalog-service-group"><h2>${heading}</h2>${serviceCards(items)}</section>`).join(''):serviceCards(hot)}
      <section class="catalog-security"><h2>BẢO MẬT VÀ AN TOÀN</h2><p>Đảm bảo an toàn tuyệt đối khi sử dụng</p>
      <div>${[['imgChangeYellowPartsToRedDe7578592K1','Đa dạng tiện ích'],['imgLayer21','An toàn tuyệt đối'],['imgTransformShieldIconToGiftCbdfbea92K1','Ưu đãi ngập tràn']].map(([img,label])=>`<article><div><img src="assets/${img}.png" alt=""></div><h3>${label}</h3></article>`).join('')}</div></section>
      </div>${download()}`;
  }

  const introGroups = [
    ['Câu chuyện Viettel Money','Tài chính số không rào cản - Cho mọi người, ở mọi nơi, tại mọi thời điểm',[
      [1,'Phủ sóng 63 tỉnh thành','Dù ở thành thị hay hải đảo/vùng xa, không có internet vẫn chuyển/rút tiền mặt dễ dàng qua tài khoản Tiền di động (Mobile Money).','dich-vu'],
      [2,'Đơn giản hóa mọi giao dịch','Từ ổ bánh mì sáng, tờ hóa đơn điện nước gia đình, đến các khoản tiết kiệm, bảo hiểm tương lai — tất cả gói gọn trong một điểm chạm minh bạch.','san-pham'],
      [3,'Lá chắn bảo mật chuẩn Quân đội','Hạ tầng đạt chuẩn quốc tế PCI-DSS Level 1.','dich-vu']]],
    ['Sản phẩm cốt lõi','Viettel Money cung cấp sẽ giúp Khách hàng tối ưu hóa cuộc sống của mình với những giao dịch nhanh chóng, an toàn, thuận tiện nhất.',[
      [1,'Viettel Money','Tiền di động, chuyển/rút không cần mạng, không cần ngân hàng','san-pham'],
      [4,'Cổng thanh toán','Giải pháp thanh toán cho các đơn hàng trực tuyến.','cong-thanh-toan'],
      [5,'DigiGift','Nền tảng quà tặng, voucher, eGift điện tử.','qua-tang'],
      [6,'Tài chính & Bảo hiểm','Tiết kiệm, vay nhanh, bảo hiểm số tiện lợi.','dich-vu']]],
    ['Dịch vụ tiện ích','Giải quyết mọi nhu cầu sinh hoạt và tiện ích cuộc sống của bạn',[
      [2,'Thanh toán hóa đơn','Điện, nước, truyền hình, internet...','dich-vu'],
      [7,'Giao thông & đi lại','Nạp tiền VETC/Epass, mua vé xe buýt, vé máy bay, vé tàu...','dich-vu'],
      [8,'Giải trí & Mua sắm','Mua vé xem phim, mua mã thẻ game, chợ số.','san-pham'],
      [9,'Dịch vụ Tài chính','Vay tiêu dùng Easy Vay, Tiết kiệm online, Bảo hiểm xe máy/ô tô/sức khỏe.','dich-vu']]]
  ];
  function intro(){
    return `<section class="catalog-hero intro-hero">${art('intro-0')}
      <div><h1>VIETTEL MONEY<br><span>HỆ SINH THÁI TÀI CHÍNH<br>TOÀN DIỆN</span></h1>
        <p>Hệ sinh thái tài chính số Viettel Money tích hợp các tính năng phục vụ cho mọi tiện ích, dịch vụ trong cuộc sống hiện đại. Khách hàng nay đã có thể thỏa sức thanh toán.</p>
        ${link('Khám phá ngay','san-pham','primary')}
      </div></section>
      <div class="intro-stats">${[['25M+','Khách hàng'],['300K+','Điểm giao dịch'],['PCI-DSS','Chuẩn bảo mật']].map(([value,label])=>`<div><b>${value}</b><span>${label}</span></div>`).join('')}</div>
      ${introGroups.map(([title,description,items],group)=>`<section class="intro-group ${group===1?'intro-core':''}">
        <div class="wrap"><h2>${title}</h2><p>${description}</p>
        <div class="intro-grid" style="--columns:${items.length}">${items.map(([image,name,copy,route])=>`<article class="catalog-card">${art('intro-'+image)}<h3>${name}</h3><p>${copy}</p>${link('Xem chi tiết ›',route)}</article>`).join('')}</div></div>
      </section>`).join('')}${download()}`;
  }

  const newsTabs = [['all','Tất cả'],['tin','Tin tức'],['uu-dai','Khuyến mại']];
  const featuredTitle='Viettel Digital hợp tác với Visa mở rộng Hệ sinh thái tài chính số';
  const featuredDescription=featuredTitle+'. Xem nội dung bài viết để tìm hiểu thêm.';
  const titles=[
    'Đầu tư chứng khoán với MB Securities: xu hướng năm 2026',
    'Viettel Pay: Giải pháp thanh toán số được tin dùng năm 2026',
    'Viettel Money x Samsung: tận hưởng vô số ưu đãi và mở khoá các tiện ích nổi bật năm 2026',
    'Viettel Money đồng hành cùng phái đẹp ngày 20/10',
    'Viettel Pay: Giải pháp thanh toán số được tin dùng năm 2026',
    'Ngân hàng số TPBank và các tiện ích nổi bật năm 2026'
  ];
  const dates=['15/10/2026','05/11/2026','28/12/2026','15/10/2026','05/11/2026','28/12/2026'];
  function newsCard(index, tab){
    const featured=tab>0&&index<3;
    const title=featured?featuredTitle:titles[tab===0?index:[0,1,5][(index-3)%3]];
    const image=tab===0?`assets/article-${index+1}.webp`:`assets/catalog/news${tab}-${index+1}.webp`;
    return {title,image,featured,date:featured?'15/6/2026':dates[tab===0?index:(index-3)%6],tag:tab===0&&(index===1||index===4)?'Viettel Money':'Tài chính',read:index%3===1?'4 phút đọc':index%3===2?'6 phút đọc':'5 phút đọc'};
  }
  function newsTile(index,tab){
    const {title,image,featured,date,tag,read}=newsCard(index,tab);
    return `<a class="catalog-card news-tile" href="#bai-viet-${tab}-${index+1}"><img src="${image}" alt=""><div>
    ${featured?'':`<small>${tag}</small>`}<h3>${title}</h3>
    ${featured?(index===0?`<p>${featuredDescription}</p><time>${date}</time>`:''):`<p class="news-meta"><span>▣ &nbsp;${date}</span><span>◷ &nbsp;${read}</span></p>`}
    </div></a>`;
  }
  function news(filter){
    const tab=Math.max(newsTabs.findIndex(([id])=>id===filter),0);
    const buttons=newsTabs.map(([id,label],index)=>`<button type="button" data-news="${id}" aria-pressed="${tab===index}">${label}</button>`).join('');
    const grid=(indices)=>`<div class="catalog-news-grid">${indices.map(index=>newsTile(index,tab)).join('')}</div>`;
    return `${hero('news'+tab,['Viettel Money – Kết nối mọi giá trị','5G siêu tốc','Viettel Money – Đa nền tảng triệu kết nối'][tab])}
      <div class="wrap catalog-content">${breadcrumb('Tin tức &amp; Khuyến mại'+(tab?' / '+newsTabs[tab][1]:''))}
      <div class="catalog-news-tabs" aria-label="Loại nội dung">${buttons}</div>
      ${tab===0?`<section class="catalog-news-section"><h2>Tin Tức</h2>${grid([0,1,2])}</section><section class="catalog-news-section"><h2>Khuyến mãi</h2>${grid([3,4,5])}</section>`:
      `<section class="catalog-news-section"><h2>${tab===1?'Tin tức mới nhất':'Khuyến mại nổi bật'}</h2>${tab===2?'<p>Cập nhật những tin tức khuyến mại, chương trình ưu đãi mới nhất, hot nhất từ Viettel Money.</p>':''}
      <div class="catalog-featured-news">${newsTile(0,tab)}<div>${newsTile(1,tab)}${newsTile(2,tab)}</div></div>
      ${grid([3,4,5,6,7,8])}<div class="catalog-pagination" aria-label="Trang hiện tại"><span aria-current="page">1</span><span>2</span><span>…</span><span>10</span><span>››</span></div></section>`}
      </div>`;
  }
  function article(route){
    const id=/^bai-viet-([0-2])-([1-9])$/.exec(route);
    if(!id) return '';
    const tab=Number(id[1]);
    const index=Number(id[2])-1;
    if(tab===0&&index>5) return '';
    const {title,image,date,featured}=newsCard(index,tab);
    return `<section class="section"><article class="wrap flow">${breadcrumb('Tin tức &amp; Khuyến mại')}<a class="crumb" href="#tin-tuc">‹ Quay lại danh sách</a><h1>${title}</h1><p class="inside">${date}</p><img src="${image}" alt="">${featured?`<p>${featuredDescription}</p>`:''}</article></section>`;
  }
  return {products,services,news,article,intro};
})();
