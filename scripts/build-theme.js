import { writeFileSync } from 'fs';
import { theme } from '../src/theme.js';
import { theme_light } from '../src/theme-light.js';

writeFileSync(
    './themes/fc-barcelona-dark-color-theme.json',
    JSON.stringify(theme, null, 2)
);

writeFileSync(
    './themes/fc-barcelona-light-color-theme.json',
    JSON.stringify(theme_light, null, 2)
);