const params = new URLSearchParams(location.hash.slice(1));
const key = params.get('key');
try {
  const target = new URL(params.get('pc'));
  if (target.protocol !== 'https:' || !/^[a-z0-9.-]+\.ts\.net$/i.test(target.hostname) ||
      target.port !== '8443' || target.pathname !== '/' || target.search || target.hash ||
      target.username || target.password || !/^[A-Za-z0-9_-]{43}$/.test(key || '')) {
    throw new Error();
  }
  target.hash = new URLSearchParams({ key }).toString();
  location.replace(target.href);
} catch {
  if (location.hash) {
    history.replaceState(null, '', location.pathname + location.search);
    document.querySelector('#message').textContent = '接続リンクを確認してください。Windows版でQRコードを開き直せます。';
  }
}
