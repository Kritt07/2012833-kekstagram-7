import {getPhotos} from './api.js';
import {renderThumbnails} from './thumbnails.js';
import {initFilters} from './filters.js';
import './form.js';

getPhotos()
  .then((photos) => {
    renderThumbnails(photos);
    initFilters(photos);
  })
  .catch(() => {
    const errorTemplate = document.querySelector('#data-error');
    errorTemplate.after(errorTemplate.content.cloneNode(true));
  });
