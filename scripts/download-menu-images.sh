#!/usr/bin/env bash
set -euo pipefail

TARGET="public/images/menu"
mkdir -p "$TARGET"

declare -A IMAGES=(
  [kuhinja-hero]="https://images.unsplash.com/photo-1544025162-d76694265947?w=2400&q=85"
  [bar-hero]="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=2400&q=85"
  [ribeye]="https://images.unsplash.com/photo-1600891964092-4316c288032e?w=1600&q=85"
  [branzino]="https://images.unsplash.com/photo-1544025162-d76694265947?w=1600&q=85"
  [tartar]="https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=1600&q=85"
  [tuna-tataki]="https://images.unsplash.com/photo-1553621042-f6e147245754?w=1600&q=85"
  [oysters]="https://images.unsplash.com/photo-1625943913620-8c3f8c308f5c?w=1600&q=85"
  [burrata]="https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=1600&q=85"
  [carpaccio]="https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=1600&q=85"
  [mushroom-soup]="https://images.unsplash.com/photo-1547592180-85f173990554?w=1600&q=85"
  [charcuterie]="https://images.unsplash.com/photo-1452195100486-9cc805987862?w=1600&q=85"
  [lamb]="https://images.unsplash.com/photo-1602538240365-d011f8ba6c5b?w=1600&q=85"
  [risotto]="https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=1600&q=85"
  [souffle]="https://images.unsplash.com/photo-1551024506-0bccd828d307?w=1600&q=85"
  [creme-brulee]="https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=1600&q=85"
  [mille-feuille]="https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1600&q=85"
  [signature-cocktail]="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1600&q=85"
  [red-velvet-cocktail]="https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=1600&q=85"
  [old-fashioned]="https://images.unsplash.com/photo-1536935338788-846bb9981813?w=1600&q=85"
  [negroni]="https://images.unsplash.com/photo-1605270012917-bf357a1fae9e?w=1600&q=85"
  [martini]="https://images.unsplash.com/photo-1575023782549-62ca0d244b39?w=1600&q=85"
  [espresso-martini]="https://images.unsplash.com/photo-1609345420265-cb1c0eb40bcb?w=1600&q=85"
  [champagne]="https://images.unsplash.com/photo-1550985616-10810253b84d?w=1600&q=85"
  [dom-perignon]="https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=1600&q=85"
  [whiskey-rocks]="https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=1600&q=85"
  [macallan]="https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=1600&q=85"
  [limonada]="https://images.unsplash.com/photo-1523371683702-1bfe17abed4f?w=1600&q=85"
)

echo "Downloading to $TARGET/"

for slug in "${!IMAGES[@]}"; do
  target="$TARGET/$slug.jpg"
  if [ -f "$target" ]; then
    echo "SKIP  $slug (exists)"
    continue
  fi
  echo "FETCH $slug"
  if ! curl -sSL --max-time 30 -o "$target" "${IMAGES[$slug]}"; then
    echo "  FAILED primary, trying Picsum fallback"
    curl -sSL --max-time 30 -o "$target" "https://picsum.photos/seed/$slug/1600/1200"
  fi

  size=$(stat -c%s "$target" 2>/dev/null || stat -f%z "$target")
  if [ "$size" -lt 10000 ]; then
    echo "  SMALL file ($size bytes), replacing with Picsum"
    rm -f "$target"
    curl -sSL --max-time 30 -o "$target" "https://picsum.photos/seed/$slug/1600/1200"
  fi
done

echo "Done. $(ls "$TARGET" | wc -l) files in $TARGET/"
