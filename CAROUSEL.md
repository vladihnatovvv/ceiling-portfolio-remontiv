# Infinite Carousel Component

A modern, reusable horizontally scrollable carousel component for landing pages.

## Features

- **Auto-scrolling**: Smooth infinite loop animation (30s duration)
- **Pause on hover**: Animation pauses when users hover over cards
- **Touch/Drag support**: Users can manually swipe on mobile (pause animation)
- **Responsive**: Adapts from 1-4 cards visible depending on screen size
- **Hover effects**: Cards lift up with enhanced shadow on hover
- **Infinite loop**: Seamlessly repeats without visible gaps
- **Fade-in animation**: Duplicated cards fade in smoothly

## HTML Structure

```html
<section class="carousel-section">
    <div class="carousel-wrapper">
        <div class="carousel-header">
            <h2 class="carousel-title">Section Title</h2>
            <p class="carousel-subtitle">Subtitle text</p>
        </div>
        <div class="carousel-container">
            <div class="carousel-track" id="carouselTrack">
                <div class="carousel-card">
                    <div class="carousel-card-text">Card 1 Text</div>
                </div>
                <div class="carousel-card">
                    <div class="carousel-card-text">Card 2 Text</div>
                </div>
                <!-- Add more cards as needed -->
            </div>
        </div>
    </div>
</section>
```

## Customization

### Adjust Animation Speed
Change `30s` in CSS to desired duration (lower = faster):
```css
.carousel-track {
    animation: autoScroll 30s linear infinite;
}
```

### Card Size
Default: 300×200px on desktop
```css
.carousel-card {
    flex: 0 0 300px;
    height: 200px;
}
```

### Colors
- Background: `#dc2626` to `#991b1b` gradient (red)
- Card background: `#fff` (white)
- Text color: `#1a1a1a` (dark gray/black)

```css
.carousel-section {
    background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
}
```

### Text Styling
```css
.carousel-card-text {
    font-size: 18px;
    font-weight: 700;
    color: #1a1a1a;
}
```

## Responsive Breakpoints

| Screen Size | Cards Visible | Card Width |
|-------------|---------------|-----------|
| Desktop | 4 | 300px |
| Tablet (1024px) | 2 | 50% - 12px |
| Mobile (768px) | 1 | 100% - 12px |
| Small Mobile (480px) | 1 | 100% |

## JavaScript Features

The carousel automatically:
1. **Clones cards** for seamless infinite loop
2. **Pauses animation** on hover
3. **Supports touch/drag** for manual scrolling
4. **Pausable via pause button** on drag

## Current Implementation

The carousel is currently integrated with:
- Title: "Страховка від беспокойства"
- Subtitle: "Захист у всіх ситуаціях"
- 6 pre-configured cards with benefits

## How to Add More Carousels

Simply duplicate the `<section class="carousel-section">` block with:
- New `id="carouselTrack"` for the track element
- Different title and subtitle
- Your custom card content

The JavaScript automatically initializes all carousels with `id="carouselTrack"`.

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- IE11: No support (uses modern CSS animations)

## Notes

- Cards auto-clone, so start with just the unique cards
- Animation is linear and smooth
- Touch events pause animation to allow manual scrolling
- Cards fade in when cloned for visual polish
