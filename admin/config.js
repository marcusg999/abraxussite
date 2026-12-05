/* Per-site settings for the editor. If this site ever moves, change `repo`;
   `base` is the site's folder inside the repository ('' = the root). */
export default {
  siteName: 'The Grimoire',
  repo: { owner: 'marcusg999', repo: 'abraxussite', branch: 'main' },
  base: '',                       // the site sits at the root of the repository
  files: [
    { name: 'site',  label: 'Book copy',  help: 'The frontispiece, mission, honours, printed works and colophon.' },
    { name: 'slate', label: 'Chapters & trailers', help: 'One chapter per project, in order. Untick “Published” to hide a chapter.' }
  ],
  uploadsDir: 'assets/uploads',
  maxUploadMB: 50
};
