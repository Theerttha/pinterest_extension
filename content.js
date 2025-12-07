(function () {
    const existing = document.getElementById("dark-mode-style");
    if (existing) {
        existing.remove();
        return;
    }
    const style = document.createElement("style");
    style.id = "dark-mode-style";
    style.innerHTML = `
        /* Change white/light backgrounds to dark */
        div img{
            filter: none !important;
            }
        body {
            background-color: #121212 !important;
        }
      
    
        nav{
            background-color: #121212 !important;
        }
        nav svg{
            filter: invert(1) !important;}
        
    `;
    document.head.appendChild(style);
    console.log("Dark mode injected!");
})();