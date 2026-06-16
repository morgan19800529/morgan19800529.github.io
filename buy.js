/* ===== 购买弹窗（防盗方案B：微信收款 + 专属水印发货） =====
   要做的：
   1) 把你的【微信收款码图片】命名为 qr.png 放到网站根目录（与本文件同级）。
   2) 把下面 WX_ID 改成你的微信号。
   就这两步，购买弹窗就完整可用。 */
var WX_ID = "";   // 例如 "morgan_thai"（你的微信号）

(function(){
  var css = `
  .bm-bg{position:fixed;inset:0;background:rgba(15,23,42,.55);display:none;align-items:center;justify-content:center;z-index:999;padding:20px}
  .bm-bg.show{display:flex}
  .bm{background:#fff;border-radius:20px;max-width:360px;width:100%;padding:26px 24px;position:relative;text-align:center;font-family:"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif;box-shadow:0 30px 60px -20px rgba(0,0,0,.4)}
  .bm h3{font-size:20px;color:#0D2A4A;margin-bottom:4px;font-weight:800}
  .bm .price{font-size:30px;color:#B8860B;font-weight:850;margin-bottom:14px}
  .bm .qr{width:190px;height:190px;object-fit:contain;border-radius:12px;border:1px solid #E5E0D5;margin:0 auto 14px;display:block}
  .bm .qrph{width:190px;height:190px;border:2px dashed #D4A574;border-radius:12px;margin:0 auto 14px;display:flex;align-items:center;justify-content:center;color:#B8860B;font-size:13px;line-height:1.6;padding:14px;background:#FBF9F3}
  .bm .steps{text-align:left;font-size:14px;color:#4A4A4A;line-height:1.9}
  .bm .steps b{color:#0D2A4A}
  .bm .note{font-size:12px;color:#8C8C8C;margin-top:12px;background:#F7F3EA;border-radius:8px;padding:8px 10px}
  .bm-x{position:absolute;top:12px;right:14px;border:none;background:none;font-size:24px;color:#8C8C8C;cursor:pointer;line-height:1}
  `;
  var s=document.createElement('style'); s.textContent=css; document.head.appendChild(s);

  var wxText = WX_ID ? WX_ID : "（请在 buy.js 填写你的微信号）";
  var qr = `<img class="qr" src="qr.png" alt="微信收款码" onerror="this.outerHTML='<div class=&quot;qrph&quot;>把你的微信收款码<br>命名为 qr.png<br>放到网站根目录</div>'">`;

  var modal=document.createElement('div');
  modal.className='bm-bg';
  modal.innerHTML = `<div class="bm">
    <button class="bm-x" onclick="closeBuy()">×</button>
    <h3 id="bmTitle">购买全课</h3>
    <div class="price" id="bmPrice">¥199</div>
    ${qr}
    <div class="steps">
      <p>① 微信扫码支付对应金额</p>
      <p>② 加微信 <b>${wxText}</b>，发付款截图</p>
      <p>③ 收到 <b>带您专属水印</b> 的全套课程（加密包，仅供本人学习）</p>
    </div>
    <div class="note">🔒 每份课程带您专属水印，请勿外传；盗版可追溯到本人。</div>
  </div>`;
  modal.addEventListener('click',function(e){ if(e.target===modal) closeBuy(); });
  document.addEventListener('DOMContentLoaded',function(){ document.body.appendChild(modal); });
  if(document.body){ document.body.appendChild(modal); }

  window.openBuy=function(type){
    var t=document.getElementById('bmTitle'), p=document.getElementById('bmPrice');
    if(type==='99'){ t.textContent='体验装（第2–3节）'; p.textContent='¥9.9'; }
    else { t.textContent='全课30节 + 自学交互课件'; p.textContent='¥199'; }
    modal.classList.add('show');
  };
  window.closeBuy=function(){ modal.classList.remove('show'); };
})();
