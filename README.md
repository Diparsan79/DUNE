# DUNE FANPAGE

This is a singlepage fan-made website for *Dune: Part two*, with a bit of personal touch about why this movie is special to me , and posters and some details about the movie pulled from TMDB and a few questions to find out how big of a Dune larper you are.

**Live site:** https://diparsan79.github.io/DUNE/

The website contains the following things
1. Landing page
![landing](assets/landing.png)

2. About section
![about](assets/about.png)

3. Quiz section
![quizzesss](assets/quiz.png)

## Built with plain HTML , css and js.

- the website uses TMDB api for pulling posters (no reason for not doing it myself but yeah lol)
- this also features a background music running at all times.

## Run it locally
 
1. Clone the repo:
   ```bash
   git clone https://github.com/diparsan79/DUNE.git
   cd DUNE
   ```
2. Open `index.html` in your browser, or serve the folder (fetch requests behave best this way):
   ```bash
   python -m http.server 8000
   ```
   Then visit http://localhost:8000.
 
## TMDB setup
 
The movie facts come from [The Movie Database](https://www.themoviedb.org/) API.
 
1. Create a free account and request an API key in your TMDB account settings.
2. Open `script.js` and paste the key into the first line:
   ```javascript
   const TMDB_KEY = "YOUR_KEY_HERE";
   ``

## ai usage:
AI was used only for the debugging process when the music player was not working properly , it helped with the js code which i copy pasted with no manual typing , and a bit of help in css properties.
And you might see antigravity files in the hackatime , thats for when i was conversing with it to decide what kinda website to make , i did not use a single line of code which it randomly created when i was discussing what kinda things to put in the website :sob:
other than that , its an complete original creation
## Disclaimer
This is a fanmade project and has no real affiliations with denis villeneuve's Dune: Part two
