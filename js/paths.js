'use strict';

const SITE_ROOT = new URL('../', document.currentScript.src);

function siteHref(path) {
    return new URL(path.replace(/^\//, ''), SITE_ROOT).href;
}

function currentPath() {
    const { pathname } = window.location;
    return pathname.startsWith(SITE_ROOT.pathname) ? `/${pathname.slice(SITE_ROOT.pathname.length)}` : '/';
}

function makeAbsolute(elements, attribute, baseUrl) {
    elements.forEach((element) => {
        const value = element.getAttribute(attribute);
        if (!value.startsWith('#')) element.setAttribute(attribute, new URL(value, baseUrl).href);
    });
}
