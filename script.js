document.addEventListener('DOMContentLoaded', () => {
    const inventoryBody = document.getElementById('inventoryBody');
    const searchInput = document.getElementById('searchInput');
    let allBooks = []; // JSONから取得した全データを保持

    // fetch API を使用して外部JSONファイルを読み込む
    fetch('data2.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('JSONファイルの読み込みに失敗しました。');
            }
            return response.json();
        })
        .then(data => {
            allBooks = data;
            renderTable(allBooks);
        })
        .catch(error => {
            console.error('Error:', error);
            inventoryBody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 50px; color: red;">目録データの読み込みに失敗しました。<br>${error.message}</td></tr>`;
        });

    // 目録を描画する関数
    function renderTable(data) {
        inventoryBody.innerHTML = '';
        
        if (data.length === 0) {
            inventoryBody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding: 50px;">該当する書物はございません。</td></tr>';
            return;
        }

        data.forEach(book => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td style="font-size: 0.8rem; color: #888;">${book.管理番号}</td>
                <td style="font-weight: bold; font-size: 1.1rem;">${book.書名}</td>
                <td>${book.編著者}</td>
                <td>${book.出版社}</td>
                <td>${book.刊行年}</td>
                <td><span class="status status-${book.状態}">${book.状態}</span></td>
                <td class="price" style="text-align: right; font-variant-numeric: tabular-nums;">${Number(book.価格).toLocaleString()}</td>
            `;
            inventoryBody.appendChild(row);
        });
    }

    // 検索フィルタリング
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = allBooks.filter(book => 
            book.書名.toLowerCase().includes(term) || 
            book.編著者.toLowerCase().includes(term) ||
            book.出版社.toLowerCase().includes(term)
        );
        renderTable(filtered);
    });
});