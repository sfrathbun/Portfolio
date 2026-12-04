fetch("shared/footer.html")
    .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
    })
    .then(html => {
        document.getElementById("site-footer").innerHTML = html;
    })
    .catch(err => {
        console.error("Footer failed to load:", err);
    });
