    // Loader
    class SiteHeader extends HTMLElement {
        async connectedCallback() {
            const response = await fetch('/partials/header.html');
            this.innerHTML = await response.text();
        }
    }

    class SiteFooter extends HTMLElement {
        async connectedCallback() {
            const response = await fetch('/partials/footer.html');
            this.innerHTML = await response.text();
        }
    }

    customElements.define('site-header', SiteHeader);
    customElements.define('site-footer', SiteFooter);

