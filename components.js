class SiteHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <header>
                <div class="logo">
                    AGV <span class="text-gradient">INDUSTRIAS</span>
                </div>
                <nav class="nav-links">
                    <a href="#servicios">Servicios</a>
                    <a href="#contacto">Contacto</a>
                    <a href="#contacto" class="btn-primary">Reservar Turno</a>
                </nav>
            </header>
        `;
    }
}

class ServiceCard extends HTMLElement {
    connectedCallback() {
        const icon = this.getAttribute('icon');
        const title = this.getAttribute('title');
        const content = this.innerHTML;
        this.innerHTML = `
            <div class="service-card">
                <div class="service-icon">${icon}</div>
                <h3>${title}</h3>
                <p>${content.trim()}</p>
            </div>
        `;
    }
}

class ContactButton extends HTMLElement {
    connectedCallback() {
        const type = this.getAttribute('type');
        const value = this.getAttribute('value');
        const label = this.getAttribute('label');
        
        let href = "";
        let icon = "";
        let displayValue = value;
        
        if (type === "whatsapp") {
            href = \`https://web.whatsapp.com/send?phone=\${value}\`;
            icon = "📱";
            displayValue = '+' + value.slice(0,2) + ' ' + value.slice(2,3) + ' ' + value.slice(3,6) + ' ' + value.slice(6,9) + '-' + value.slice(9);
        } else if (type === "email") {
            href = \`mailto:\${value}\`;
            icon = "✉️";
        }

        this.innerHTML = `
            <div style="display: flex; flex-direction: column; align-items: center; gap: 5px;">
                <h3 style="color: var(--primary); font-size: 1.3rem; letter-spacing: 1px;">\${displayValue}</h3>
                <a href="\${href}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="padding: 0.8rem 1.5rem; width: 100%; text-align: center;">\${icon} \${label}</a>
            </div>
        `;
    }
}

class SiteFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <footer id="contacto">
                <div class="footer-content">
                    <h2 class="logo">AGV <span class="text-gradient">INDUSTRIAS</span></h2>
                    <p style="color: var(--text-muted); font-size: 1.2rem; margin-bottom: 1rem;">📍 JB Martinez, Maipú</p>
                    
                    <div style="display: flex; flex-direction: column; gap: 20px; align-items: center; margin-top: 1rem; width: 100%;">
                        <div style="display: flex; flex-wrap: wrap; gap: 30px; justify-content: center;">
                            <contact-button type="whatsapp" value="5492616821319" label="Contactar a Línea 1"></contact-button>
                            <contact-button type="whatsapp" value="5492615268087" label="Contactar a Línea 2"></contact-button>
                            <contact-button type="email" value="lioymauro4@gmail.com" label="Enviar Correo"></contact-button>
                        </div>
                    </div>
                    
                    <p style="margin-top: 3rem; font-size: 0.8rem; color: #475569;">© 2026 AGV INDUSTRIAS. Todos los derechos reservados.</p>
                </div>
            </footer>
        `;
    }
}

customElements.define('site-header', SiteHeader);
customElements.define('service-card', ServiceCard);
customElements.define('contact-button', ContactButton);
customElements.define('site-footer', SiteFooter);
