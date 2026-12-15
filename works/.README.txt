HOW TO ADD STUDENT WORK
=======================

1. Create a new folder inside "works". Start the name with the date so the
   newest work shows first:

       works/2026-12-14-fraction-pizza/

2. Put the pictures in that folder (png, jpg, jpeg, gif, webp).
   Pictures show in file-name order, and the first one is the cover.
   Tip: keep each picture under about 1 MB so the page loads fast.

3. Add a text file called about.txt in the same folder:

       Fraction Pizza Party

       Today we learned fractions by slicing paper pizzas.

       Goal: understand halves, quarters and eighths.

   - First line = the title.
   - Everything after it = the description. Leave a blank line to start a new paragraph.

4. Commit and push (or drag the folder into github.com -> Add file -> Upload files).
   GitHub updates works/works.json automatically, and the work appears on the
   Our Work page in about a minute. No change to works.html is ever needed.

To preview on your computer: run "node scripts/build-works.js", then serve the
folder (for example "python -m http.server") and open http://localhost:8000/works.html
