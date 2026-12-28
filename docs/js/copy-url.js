// 「URL をコピー」ボタン: data-copy-text の内容をクリップボードにコピーする
(() => {
    const button = document.getElementById('copyUrlButton');
    const status = document.getElementById('copyUrlStatus');
    if (!button || !status) {
        return;
    }

    let timerId;

    button.addEventListener('click', async () => {
        let message;
        try {
            await navigator.clipboard.writeText(button.dataset.copyText);
            message = 'コピーしました';
        } catch {
            message = 'コピーできませんでした。URL を選択してコピーしてください';
        }

        status.textContent = message;
        clearTimeout(timerId);
        timerId = setTimeout(() => { status.textContent = ''; }, 3000);
    });
})();
