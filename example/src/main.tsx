// Example entry point: mount the icon gallery into index.html's #root.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { IconGallery } from './IconGallery';

const container = document.getElementById('root');
if (container === null) {
    // example/index.html belongs to this app: a missing #root is a broken
    // build, not a runtime condition to degrade around.
    throw new Error('example/index.html is missing the #root element');
}

createRoot(container).render(
    <StrictMode>
        <IconGallery />
    </StrictMode>
);