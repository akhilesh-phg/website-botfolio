#!/bin/bash
set -e

# Clean and create output directory
rm -rf dist
mkdir -p dist

# Copy static assets
cp -r assets dist/assets
cp -r _ds dist/_ds
cp -r uploads dist/uploads
cp support.js dist/support.js

# Copy page files, renaming to URL-friendly .html names
cp "index.html" dist/index.html
cp "Blog.dc.html" dist/blog.html
cp "Company.dc.html" dist/company.html
cp "Contact.dc.html" dist/contact.html
cp "ForBuilders.dc.html" dist/for-builders.html
cp "HowItWorks.dc.html" dist/how-it-works.html
cp "Privacy.dc.html" dist/privacy.html
cp "Vision.dc.html" dist/vision.html

# Copy component files as .dc.html (the JS runtime fetches them by this name)
cp "BotfolioNav.dc.html" dist/BotfolioNav.dc.html
cp "BotfolioFooter.dc.html" dist/BotfolioFooter.dc.html
cp "Botfolio Hero Directions.dc.html" "dist/Botfolio Hero Directions.dc.html"

# Fix internal page links in all HTML files
# Map old .dc.html names → new filenames
find dist -name "*.html" -exec sed -i \
  -e 's|href="Home\.dc\.html"|href="/"|g' \
  -e 's|href="index\.html"|href="/"|g' \
  -e 's|href="Blog\.dc\.html"|href="/blog.html"|g' \
  -e 's|href="Company\.dc\.html"|href="/company.html"|g' \
  -e 's|href="Contact\.dc\.html"|href="/contact.html"|g' \
  -e 's|href="ForBuilders\.dc\.html"|href="/for-builders.html"|g' \
  -e 's|href="HowItWorks\.dc\.html"|href="/how-it-works.html"|g' \
  -e 's|href="Privacy\.dc\.html"|href="/privacy.html"|g' \
  -e 's|href="Vision\.dc\.html"|href="/vision.html"|g' \
  -e 's|"Home\.dc\.html"|"/"|g' \
  -e 's|"index\.html"|"/"|g' \
  -e 's|"Blog\.dc\.html"|"/blog.html"|g' \
  -e 's|"Company\.dc\.html"|"/company.html"|g' \
  -e 's|"Contact\.dc\.html"|"/contact.html"|g' \
  -e 's|"ForBuilders\.dc\.html"|"/for-builders.html"|g' \
  -e 's|"HowItWorks\.dc\.html"|"/how-it-works.html"|g' \
  -e 's|"Privacy\.dc\.html"|"/privacy.html"|g' \
  -e 's|"Vision\.dc\.html"|"/vision.html"|g' \
  {} \;

echo "Build complete → dist/"
