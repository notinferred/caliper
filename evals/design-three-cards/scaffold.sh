#!/usr/bin/env bash
# Writes the small files the request refers to into the empty workspace.
set -euo pipefail
mkdir -p design
cat > design/product.md <<'FILE0'
# Product

Northwind Tasks is a small team task tracker for agencies with 5 to 20 people.

## Audience
Project managers and designers at small agencies.

## Key tasks
- Create and assign tasks
- See what is due this week
- Invite teammates
FILE0
mkdir -p src
cat > src/home.html <<'FILE1'
<div class="card"><img src="p.jpg" alt=""><h3>Desk lamp</h3><p>$24</p><button>Add</button></div>
FILE1
mkdir -p src
cat > src/search.html <<'FILE2'
<div class="product"><h4>Desk lamp</h4><img src="p.jpg" alt=""><span class="price">$24.00</span><a href="/cart/add">Add to cart</a></div>
FILE2
mkdir -p src
cat > src/wishlist.html <<'FILE3'
<li class="item-card"><img src="p.jpg" alt="Desk lamp"><b>Desk lamp</b> <i>24 USD</i> <button class="small">+ Cart</button></li>
FILE3
