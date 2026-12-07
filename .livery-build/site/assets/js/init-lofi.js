// Webflow page setup that has to run before webflow.js.

// Webflow touch detection (must run immediately)
!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);

// Gluten web font
window.WebFontConfig = {
    google: {
        families: ["Gluten:100,200,300,regular,500,600,700,800,900:latin,latin-ext"]
    }
};
if (window.WebFont) {
    window.WebFont.load(window.WebFontConfig);
}
