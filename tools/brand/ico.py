"""favicon.ico from the sizes build.js drew (each size drawn on its own, not scaled down)."""
from PIL import Image
a,b,c=(Image.open(p).convert('RGBA') for p in('/tmp/ico-16.png','/tmp/ico-32.png','favicon-48.png'))
c.save('favicon.ico',sizes=[(16,16),(32,32),(48,48)],append_images=[a,b])
