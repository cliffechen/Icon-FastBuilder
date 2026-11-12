// 导出：PNG（白底或透明）、复制到剪贴板、SVG、批量 ZIP
(function () {
  const ICN = (window.ICN = window.ICN || {});

  // r: ICN.render 的返回值（必须带 px）
  ICN.toPNGBlob = function (r) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(new Blob([r.svg], { type: 'image/svg+xml' }));
      const img = new Image();
      img.onload = function () {
        const c = document.createElement('canvas');
        c.width = r.pxW;
        c.height = r.pxH;
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); // 底色已经画在 SVG 里
        URL.revokeObjectURL(url);
        c.toBlob((b) => (b ? resolve(b) : reject(new Error('PNG 生成失败'))), 'image/png');
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('SVG 渲染失败'));
      };
      img.src = url;
    });
  };

  ICN.download = function (blob, filename) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };

  ICN.copyPNG = function (r) {
    if (!navigator.clipboard || !window.ClipboardItem) {
      return Promise.reject(new Error('当前浏览器不支持复制图片，请用“下载 PNG”'));
    }
    // 把 Promise 直接交给 ClipboardItem，避免异步生成图片后丢失“用户点击”授权
    return navigator.clipboard.write([new ClipboardItem({ 'image/png': ICN.toPNGBlob(r) })]);
  };

  // jobs: [{ name, render: () => ICN.render(...) }]；onProgress(done, total)
  ICN.zipPNGs = async function (jobs, onProgress) {
    const files = [];
    for (let i = 0; i < jobs.length; i++) {
      const blob = await ICN.toPNGBlob(jobs[i].render());
      files.push({ name: jobs[i].name, data: new Uint8Array(await blob.arrayBuffer()) });
      if (onProgress) onProgress(i + 1, jobs.length);
    }
    return ICN.zip(files);
  };
})();
