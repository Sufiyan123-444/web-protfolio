class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    background: linear-gradient(to top, rgba(2, 6, 23, 0.98), rgba(15, 23, 42, 0.9));
                    border-top: 1px solid rgba(139, 92, 246, 0.1);
                    padding: 4rem 0;
                    position: relative;
                    overflow: hidden;
                }
                
                :host::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.15'/%3E%3C/svg%3E");
                }
                .footer-container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 2rem;
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 3rem;
                    position: relative;
                    z-index: 1;
                }
                .footer-logo {
                    font-size: 2rem;
                    font-weight: 700;
                    background: linear-gradient(135deg, #0ea5e9, #8b5cf6);
                    -webkit-background-clip: text;
                    background-clip: text;
                    -webkit-text-fill-color: transparent;
                    margin-bottom: 1.5rem;
                    display: inline-block;
                    text-shadow: 0 0 20px rgba(139, 92, 246, 0.3);
                    transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
                }
                
                .footer-logo:hover {
                    transform: scale(1.05);
                    text-shadow: 0 0 30px rgba(139, 92, 246, 0.5);
                }
.footer-description {
                    color: rgba(255, 255, 255, 0.7);
                    margin-bottom: 1.5rem;
                    line-height: 1.6;
                }
                
                .social-links {
                    display: flex;
                    gap: 1rem;
                }
                .social-link {
                    width: 45px;
                    height: 45px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.08);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
                    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
                    position: relative;
                    overflow: hidden;
                }
                
                .social-link::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
                    transition: all 0.6s ease;
                }
                .social-link:hover {
                    background: linear-gradient(135deg, rgba(14, 165, 233, 0.3), rgba(139, 92, 246, 0.3));
                    transform: translateY(-5px) scale(1.1);
                    color: white;
                    box-shadow: 0 10px 20px rgba(14, 165, 233, 0.2);
                }
                
                .social-link:hover::before {
                    left: 100%;
                }
.footer-heading {
                    color: white;
                    font-size: 1.25rem;
                    font-weight: 600;
                    margin-bottom: 1.5rem;
                    position: relative;
                }
                
                .footer-heading::after {
                    content: '';
                    position: absolute;
                    bottom: -8px;
                    left: 0;
                    width: 40px;
                    height: 2px;
                    background: linear-gradient(135deg, #0ea5e9, #8b5cf6);
                }
                
                .footer-links {
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                }
                
                .footer-link {
                    color: rgba(255, 255, 255, 0.7);
                    text-decoration: none;
                    transition: all 0.3s ease;
                    position: relative;
                    padding-left: 1rem;
                }
                
                .footer-link:hover {
                    color: white;
                    transform: translateX(5px);
                }
                
                .footer-link::before {
                    content: '';
                    position: absolute;
                    left: 0;
                    top: 50%;
                    transform: translateY(-50%);
                    width: 6px;
                    height: 6px;
                    background: #0ea5e9;
                    border-radius: 50%;
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }
                
                .footer-link:hover::before {
                    opacity: 1;
                }
                
                .footer-bottom {
                    text-align: center;
                    padding-top: 3rem;
                    margin-top: 3rem;
                    border-top: 1px solid rgba(255, 255, 255, 0.05);
                    color: rgba(255, 255, 255, 0.5);
                    font-size: 0.875rem;
                }
                
                @media (max-width: 768px) {
                    .footer-container {
                        grid-template-columns: 1fr;
                    }
                }
            </style>
            
            <div class="footer-container">
                <div class="footer-about">
                    <a href="#hero" class="footer-logo">Pixel Alchemist</a>
                    <p class="footer-description">
                        Crafting premium digital experiences that captivate and inspire. Let's transform your vision into reality.
                    </p>
                    <div class="social-links">
                        <a href="#" class="social-link">
                            <i data-feather="twitter"></i>
                        </a>
                        <a href="#" class="social-link">
                            <i data-feather="github"></i>
                        </a>
                        <a href="#" class="social-link">
                            <i data-feather="linkedin"></i>
                        </a>
                        <a href="#" class="social-link">
                            <i data-feather="dribbble"></i>
                        </a>
                    </div>
                </div>
                
                <div class="footer-links-section">
                    <h3 class="footer-heading">Quick Links</h3>
                    <div class="footer-links">
                        <a href="#about" class="footer-link">About Me</a>
                        <a href="#skills" class="footer-link">My Skills</a>
                        <a href="#projects" class="footer-link">Projects</a>
                        <a href="#experience" class="footer-link">Experience</a>
                        <a href="#contact" class="footer-link">Contact</a>
                    </div>
                </div>
                
                <div class="footer-links-section">
                    <h3 class="footer-heading">Services</h3>
                    <div class="footer-links">
                        <a href="#" class="footer-link">UI/UX Design</a>
                        <a href="#" class="footer-link">Web Development</a>
                        <a href="#" class="footer-link">Mobile Apps</a>
                        <a href="#" class="footer-link">Prototyping</a>
                        <a href="#" class="footer-link">Consulting</a>
                    </div>
                </div>
                
                <div class="footer-contact">
                    <h3 class="footer-heading">Contact Info</h3>
                    <div class="footer-links">
                        <a href="mailto:hello@pixelalchemist.com" class="footer-link">hello@pixelalchemist.com</a>
                        <a href="tel:+1234567890" class="footer-link">+1 (234) 567-890</a>
                        <div class="footer-link">
                            123 Design Street<br>
                            Creative City, CA 90210
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="footer-bottom">
                &copy; ${new Date().getFullYear()} The Pixel Alchemist. All rights reserved.
            </div>
        `;
        
        // Initialize feather icons
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/feather-icons/dist/feather.min.js';
        script.onload = () => {
            feather.replace();
        };
        this.shadowRoot.appendChild(script);
    }
}

customElements.define('custom-footer', CustomFooter);