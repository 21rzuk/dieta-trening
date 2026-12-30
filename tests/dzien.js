// Do 4 rano Szlif pokazuje jeszcze miniony dzień (tests/na-dzis.js), a część testów sprawdza „dziś” na zwykłym zegarze. Puszczone nocą dostają strefę, w której jest rano.
// Na samym początku testu, przed pierwszą datą i przed otwarciem przeglądarki: require('./dzien')
if(new Date().getHours()<4)process.env.TZ='Etc/GMT-9';
