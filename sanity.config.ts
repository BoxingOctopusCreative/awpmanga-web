import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { colorInput } from '@sanity/color-input';
import { heroBlockPlugin } from '@multidots/sanity-plugin-hero-block';
import { schema } from './sanity/schemaTypes';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

export default defineConfig({
  name: 'default',
  title: 'Alpha-Wave Productions',
  projectId,
  dataset,
  basePath: '/studio',
  plugins: [
    structureTool(),
    colorInput(),
    heroBlockPlugin(),
  ],
  schema,
});
