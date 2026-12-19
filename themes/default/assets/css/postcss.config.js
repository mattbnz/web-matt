const themeDir = __dirname + '/../../';

const purgecss = require('@fullhuman/postcss-purgecss')({
    // see https://gohugo.io/hugo-pipes/postprocess/#css-purging-with-postcss
    content: [
        './hugo_stats.json',
        themeDir + '/hugo_stats.json',
        'exampleSite/hugo_stats.json',
    ],
    safelist : [ /type/ ],
    defaultExtractor: (content) => {
        let els = JSON.parse(content).htmlElements;
        return els.tags.concat(els.classes, els.ids);
    }
})

module.exports = {    
    plugins: [
        require('tailwindcss')(themeDir + 'assets/css/tailwind.config.js'),
        require('autoprefixer')({
            path: [themeDir],
            // Hugo (v0.161+) runs PostCSS under Node's --permission sandbox.
            // Without these, browserslist walks up the directory tree past
            // the project root looking for config/stats files, and the
            // sandbox denies the reads (ERR_ACCESS_DENIED). Supplying both
            // explicitly avoids the filesystem lookups entirely.
            overrideBrowserslist: ['defaults'],
            stats: {},
        }),
        ...(process.env.HUGO_ENVIRONMENT === 'production' ? [purgecss] : [])
    ]
}
