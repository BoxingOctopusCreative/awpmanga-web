import { type SchemaTypeDefinition } from 'sanity';
import { bookType } from './book';
import { homePageCarouselImageType } from './homePageCarouselImage';
import { projectType } from './project';
import { resumeType } from './resume';
import { profileType } from './profile';
import { socialLinkType } from './socialLink';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    bookType,
    homePageCarouselImageType,
    projectType,
    resumeType,
    profileType,
    socialLinkType,
  ],
};
