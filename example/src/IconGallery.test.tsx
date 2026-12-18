// Pins the gallery to the package's actual React export map: one card per
// svgIconComponents key, in map order, each carrying the matching data-icon.
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { svgIconComponents } from '@rightless/icons';
import { IconGallery } from './IconGallery';

afterEach(cleanup);

describe('IconGallery', () => {
    it('renders exactly the 75 exported React icons, in map order', () => {
        render(<IconGallery />);

        const cards = [...document.querySelectorAll('[data-gallery-icon]')] as HTMLElement[];
        expect(cards.length).toBe(75);
        expect(cards.map((card) => card.getAttribute('data-gallery-icon'))).toEqual(
            Object.keys(svgIconComponents)
        );
        expect(cards.every((card) => card.querySelector('svg[data-icon]') !== null)).toBe(true);
        expect(screen.getByTestId('gallery-count').textContent).toBe('75 exported React icons');
    });
});