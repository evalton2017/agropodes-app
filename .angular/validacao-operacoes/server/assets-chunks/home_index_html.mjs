export default `<!DOCTYPE html><html lang="en"><head>
  <meta charset="utf-8">
  <title>Agroprodes</title>
  <base href="/app/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
  <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500&amp;display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
<link rel="stylesheet" href="styles.css"><link rel="preload" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&amp;family=JetBrains+Mono:wght@400;500;700&amp;family=Space+Grotesk:wght@500;700&amp;display=swap" as="style"><style ng-app-id="ng">@charset "UTF-8";



.loading-overlay[_ngcontent-ng-c1104749291] {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}
.spinner[_ngcontent-ng-c1104749291] {
  width: 50px;
  height: 50px;
  border: 5px solid #f3f3f3;
  border-top: 5px solid #3498db;
  border-radius: 50%;
  animation: _ngcontent-ng-c1104749291_spin 1s linear infinite;
}
@keyframes _ngcontent-ng-c1104749291_spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
/*# sourceMappingURL=/app/loading.component.css.map */</style><style ng-app-id="ng">@charset "UTF-8";



[_nghost-ng-c3193617614] {
  --sidenav-width: 260px;
  display: block;
  min-height: 100vh;
}
.app-container[_ngcontent-ng-c3193617614] {
  min-height: 100vh;
  background-color: var(--night) !important;
  overflow: hidden !important;
}
.app-header[_ngcontent-ng-c3193617614] {
  position: fixed;
  top: 0;
  z-index: 90;
  background-color: var(--carbon-1) !important;
  border-bottom: 1px solid var(--white-12);
  transition: all 0.2s ease;
}
.header-profile-btn[_ngcontent-ng-c3193617614], 
.mobile-menu-btn[_ngcontent-ng-c3193617614] {
  color: var(--white-70);
}
.header-title[_ngcontent-ng-c3193617614] {
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.85rem;
  color: var(--lima);
  letter-spacing: 1px;
}
.spacer[_ngcontent-ng-c3193617614] {
  flex: 1 1 auto;
}
.header-user-section[_ngcontent-ng-c3193617614] {
  display: flex;
  align-items: center;
  gap: 8px;
}
.user-name[_ngcontent-ng-c3193617614] {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--white-70);
}
.header-offset[_ngcontent-ng-c3193617614] {
  height: 64px;
}
.app-sidenav[_ngcontent-ng-c3193617614] {
  background-color: var(--carbon-1) !important;
  border-right: 1px solid var(--white-12) !important;
  border-radius: 0px !important;
  display: flex;
  flex-direction: column;
  width: var(--sidenav-width) !important;
  box-sizing: border-box;
  z-index: 100;
}
.main-nav-list[_ngcontent-ng-c3193617614] {
  padding-top: 8px !important;
  flex: 1;
  overflow-y: auto !important;
  -webkit-overflow-scrolling: touch;
}
.sidenav-logo-container[_ngcontent-ng-c3193617614] {
  display: flex;
  align-items: center;
  padding: 16px;
  height: 64px;
  box-sizing: border-box;
  gap: 16px;
}
.app-logo[_ngcontent-ng-c3193617614] {
  height: 32px;
  width: 32px;
  min-width: 32px;
  object-fit: contain;
}
.brand-name[_ngcontent-ng-c3193617614] {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.2rem;
  color: var(--white);
  white-space: nowrap;
}
.divider[_ngcontent-ng-c3193617614] {
  border: 0;
  border-top: 1px solid var(--white-12);
  margin: 0;
}
.user-profile-card[_ngcontent-ng-c3193617614] {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
}
.user-profile-card[_ngcontent-ng-c3193617614]   .avatar-circle[_ngcontent-ng-c3193617614] {
  width: 40px;
  height: 40px;
  min-width: 40px;
  border-radius: 50%;
  background: rgba(18, 183, 106, 0.1);
  border: 1px solid var(--safra-light);
  display: flex;
  align-items: center;
  justify-content: center;
}
.user-profile-card[_ngcontent-ng-c3193617614]   .avatar-circle[_ngcontent-ng-c3193617614]   mat-icon[_ngcontent-ng-c3193617614] {
  color: var(--safra-light);
  font-size: 20px;
  width: 20px;
  height: 20px;
}
.user-profile-card[_ngcontent-ng-c3193617614]   .user-details[_ngcontent-ng-c3193617614] {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.user-profile-card[_ngcontent-ng-c3193617614]   .user-details[_ngcontent-ng-c3193617614]   .user-fullname[_ngcontent-ng-c3193617614] {
  color: var(--white);
  font-weight: 700;
  font-size: 0.9rem;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.user-profile-card[_ngcontent-ng-c3193617614]   .user-details[_ngcontent-ng-c3193617614]   .user-role[_ngcontent-ng-c3193617614] {
  color: var(--white-40);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  white-space: nowrap;
}
.app-sidenav[_ngcontent-ng-c3193617614]   mat-nav-list[_ngcontent-ng-c3193617614]   a[_ngcontent-ng-c3193617614], 
.app-sidenav[_ngcontent-ng-c3193617614]   .menu-expansion-header[_ngcontent-ng-c3193617614] {
  color: var(--white-70);
  margin: 2px 0 !important;
  border-radius: 0px !important;
  display: flex;
  align-items: center;
  transition: all 0.2s ease;
}
.app-sidenav[_ngcontent-ng-c3193617614]   mat-nav-list[_ngcontent-ng-c3193617614]   a[_ngcontent-ng-c3193617614]:hover, 
.app-sidenav[_ngcontent-ng-c3193617614]   .menu-expansion-header[_ngcontent-ng-c3193617614]:hover {
  background-color: rgba(255, 255, 255, 0.04) !important;
  color: var(--white);
}
.app-sidenav[_ngcontent-ng-c3193617614]   mat-icon[_ngcontent-ng-c3193617614] {
  color: var(--white-70);
  margin-right: 16px !important;
}
.active-link[_ngcontent-ng-c3193617614] {
  background-color: var(--safra-active-bg) !important;
  color: var(--white) !important;
  font-weight: 700;
  border-left: 4px solid var(--lima) !important;
}
.active-link[_ngcontent-ng-c3193617614]   mat-icon[_ngcontent-ng-c3193617614] {
  color: var(--lima) !important;
}
  .app-sidenav mat-expansion-panel, 
  .app-sidenav .mat-expansion-panel, 
  .app-sidenav .mat-expansion-panel-header, 
  .app-sidenav .mat-expansion-panel-content, 
  .app-sidenav .mat-expansion-panel-body, 
  .app-sidenav .mat-expansion-panel.mat-expanded {
  background-color: transparent !important;
  background: transparent !important;
  box-shadow: none !important;
  border-radius: 0px !important;
  margin: 0 !important;
}
  .app-sidenav .mat-expansion-panel-header {
  padding: 0 16px !important;
  height: 48px !important;
}
  .app-sidenav .mat-expansion-panel-header:hover, 
  .app-sidenav .mat-expansion-panel-header.mat-expanded {
  background-color: rgba(255, 255, 255, 0.04) !important;
}
  .app-sidenav .mat-expansion-panel-header .mat-expansion-panel-header-title, 
  .app-sidenav .mat-expansion-panel-header mat-panel-title {
  display: flex !important;
  align-items: center !important;
  color: var(--white-70) !important;
  font-size: 1rem !important;
  font-weight: normal !important;
}
  .app-sidenav .mat-expansion-panel-header .mat-expansion-indicator::after {
  color: var(--white-70) !important;
}
  .app-sidenav .submenu-list {
  background: transparent !important;
}
  .app-sidenav .submenu-list a {
  padding-left: 32px !important;
}
.sidenav-footer[_ngcontent-ng-c3193617614] {
  margin-top: auto;
  border-top: 1px solid var(--white-12);
  padding: 8px 0;
  background-color: var(--carbon-1);
}
.sidenav-footer[_ngcontent-ng-c3193617614]   .logout-btn[_ngcontent-ng-c3193617614] {
  color: var(--white-70);
  cursor: pointer;
}
.sidenav-footer[_ngcontent-ng-c3193617614]   .logout-btn[_ngcontent-ng-c3193617614]:hover {
  color: var(--lima);
}
.sidenav-footer[_ngcontent-ng-c3193617614]   .logout-btn[_ngcontent-ng-c3193617614]:hover   mat-icon[_ngcontent-ng-c3193617614] {
  color: var(--lima);
}
.menu-text[_ngcontent-ng-c3193617614] {
  opacity: 1 !important;
  white-space: nowrap;
}
.page-body[_ngcontent-ng-c3193617614] {
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
  box-sizing: border-box;
  background-color: var(--night);
}
.main-content[_ngcontent-ng-c3193617614] {
  padding: 24px;
  box-sizing: border-box;
  flex: 1;
  width: 100%;
  min-width: 0;
}
.mat-sidenav-content[_ngcontent-ng-c3193617614], 
.app-content-wrapper[_ngcontent-ng-c3193617614] {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  box-sizing: border-box;
}
.content-container[_ngcontent-ng-c3193617614] {
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
}
@media (min-width: 960px) {
  .app-sidenav[_ngcontent-ng-c3193617614] {
    position: fixed !important;
    top: 0;
    left: 0;
    bottom: 0;
    height: 100vh;
  }
  .app-header[_ngcontent-ng-c3193617614] {
    left: var(--sidenav-width, 260px) !important;
    right: 0 !important;
    width: auto !important;
  }
  .app-content-wrapper[_ngcontent-ng-c3193617614], 
   .mat-sidenav-content[_ngcontent-ng-c3193617614] {
    margin-left: var(--sidenav-width, 260px) !important;
    width: calc(100% - var(--sidenav-width, 260px)) !important;
    max-width: calc(100% - var(--sidenav-width, 260px)) !important;
    box-sizing: border-box !important;
  }
}
@media (max-width: 959px) {
  .app-sidenav[_ngcontent-ng-c3193617614] {
    position: fixed !important;
    top: 0;
    left: 0;
    bottom: 0;
    height: 100vh !important;
    width: 260px !important;
    z-index: 1000 !important;
  }
  .app-header[_ngcontent-ng-c3193617614] {
    left: 0 !important;
    right: 0 !important;
    width: 100% !important;
  }
  .app-content-wrapper[_ngcontent-ng-c3193617614], 
   .mat-sidenav-content[_ngcontent-ng-c3193617614] {
    margin-left: 0 !important;
    width: 100% !important;
    max-width: 100% !important;
  }
  .main-content[_ngcontent-ng-c3193617614] {
    padding: 12px;
  }
  .header-title[_ngcontent-ng-c3193617614] {
    font-size: 0.75rem;
  }
}
/*# sourceMappingURL=/app/layout.component.css.map */</style><style ng-app-id="ng">

.painel-admin[_ngcontent-ng-c3857574837] {
  max-width: 34rem;
  margin: 2rem auto;
  padding: 1rem;
}
/*# sourceMappingURL=/app/home.component.css.map */</style><style ng-app-id="ng">@charset "UTF-8";



[_nghost-ng-c3464918079] {
  display: block;
  width: 100%;
  min-height: 100vh;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  background-color: #06120E;
  overflow-x: hidden !important;
}
.desktop-only[_ngcontent-ng-c3464918079] {
  display: flex !important;
}
@media (max-width: 1024px) {
  .desktop-only[_ngcontent-ng-c3464918079] {
    display: none !important;
  }
}
.mobile-only[_ngcontent-ng-c3464918079] {
  display: none !important;
}
@media (max-width: 1024px) {
  .mobile-only[_ngcontent-ng-c3464918079] {
    display: flex !important;
  }
}
.mat-header.header[_ngcontent-ng-c3464918079] {
  width: 100vw !important;
  max-width: 100vw !important;
  box-sizing: border-box !important;
  background-color: rgba(14, 36, 23, 0.95) !important;
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2.5rem !important;
  height: 80px;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  margin: 0 !important;
}
@media (max-width: 1024px) {
  .mat-header.header[_ngcontent-ng-c3464918079] {
    padding: 0 1.25rem !important;
    height: 68px;
  }
}
.logo-wrapper[_ngcontent-ng-c3464918079] {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  flex-shrink: 0;
}
.logo-wrapper[_ngcontent-ng-c3464918079]   .logo-img[_ngcontent-ng-c3464918079] {
  height: 48px;
  width: auto;
  object-fit: contain;
  filter: brightness(2.2) contrast(1.2) drop-shadow(0 0 4px rgba(163, 230, 53, 0.3));
  background-color: transparent !important;
}
@media (max-width: 1024px) {
  .logo-wrapper[_ngcontent-ng-c3464918079]   .logo-img[_ngcontent-ng-c3464918079] {
    height: 36px;
  }
}
.logo-wrapper[_ngcontent-ng-c3464918079]   .logo-text[_ngcontent-ng-c3464918079] {
  font-family:
    "Space Grotesk",
    system-ui,
    sans-serif;
  font-size: 1.4rem;
  color: #ffffff;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
@media (max-width: 1024px) {
  .logo-wrapper[_ngcontent-ng-c3464918079]   .logo-text[_ngcontent-ng-c3464918079] {
    font-size: 1.1rem;
  }
}
.nav-menu[_ngcontent-ng-c3464918079] {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex-shrink: 0;
}
.nav-menu[_ngcontent-ng-c3464918079]   .nav-link[_ngcontent-ng-c3464918079] {
  text-decoration: none;
  color: #ffffff;
  font-weight: 500;
  font-size: 0.925rem;
  transition: color 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  cursor: pointer;
}
.nav-menu[_ngcontent-ng-c3464918079]   .nav-link[_ngcontent-ng-c3464918079]:hover, 
.nav-menu[_ngcontent-ng-c3464918079]   .nav-link.active[_ngcontent-ng-c3464918079] {
  color: #a3e635;
}
.nav-menu[_ngcontent-ng-c3464918079]   .nav-link[_ngcontent-ng-c3464918079]   .arrow-icon[_ngcontent-ng-c3464918079] {
  font-size: 16px;
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.actions-wrapper[_ngcontent-ng-c3464918079] {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  flex-shrink: 0;
}
.actions-wrapper[_ngcontent-ng-c3464918079]   mat-icon[_ngcontent-ng-c3464918079] {
  font-size: 16px;
  width: 16px;
  height: 16px;
  margin-right: 4px;
}
.btn-especialista[_ngcontent-ng-c3464918079], 
.btn-entrar[_ngcontent-ng-c3464918079] {
  background-color: #a3e635 !important;
  color: #06120e !important;
  border-radius: 999px !important;
  height: 40px !important;
  padding: 0 1.25rem !important;
  font-size: 0.85rem !important;
  font-weight: 700 !important;
  border: none !important;
}
.btn-especialista[_ngcontent-ng-c3464918079]   mat-icon[_ngcontent-ng-c3464918079], 
.btn-entrar[_ngcontent-ng-c3464918079]   mat-icon[_ngcontent-ng-c3464918079] {
  color: #06120e !important;
}
.btn-especialista[_ngcontent-ng-c3464918079]:hover, 
.btn-entrar[_ngcontent-ng-c3464918079]:hover {
  background-color: #b4ef5a !important;
  box-shadow: 0 0 16px rgba(163, 230, 53, 0.4);
}
.btn-consultar[_ngcontent-ng-c3464918079], 
.btn-cadastrar[_ngcontent-ng-c3464918079], 
.btn-especialista[_ngcontent-ng-c3464918079], 
.btn-entrar[_ngcontent-ng-c3464918079] {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  vertical-align: middle;
}
.btn-consultar[_ngcontent-ng-c3464918079]   mat-icon[_ngcontent-ng-c3464918079], 
.btn-cadastrar[_ngcontent-ng-c3464918079]   mat-icon[_ngcontent-ng-c3464918079], 
.btn-especialista[_ngcontent-ng-c3464918079]   mat-icon[_ngcontent-ng-c3464918079], 
.btn-entrar[_ngcontent-ng-c3464918079]   mat-icon[_ngcontent-ng-c3464918079] {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  margin-right: 6px;
}
.btn-consultar[_ngcontent-ng-c3464918079], 
.btn-cadastrar[_ngcontent-ng-c3464918079] {
  border: 1px solid rgba(255, 255, 255, 0.22) !important;
  background-color: rgba(255, 255, 255, 0.04) !important;
  color: #ffffff !important;
  border-radius: 999px !important;
  height: 40px !important;
  padding: 0 1.1rem !important;
  font-size: 0.825rem !important;
  font-weight: 600 !important;
}
.btn-consultar[_ngcontent-ng-c3464918079]:hover, 
.btn-cadastrar[_ngcontent-ng-c3464918079]:hover {
  background-color: rgba(255, 255, 255, 0.12) !important;
  border-color: rgba(255, 255, 255, 0.4) !important;
}
.hero-content[_ngcontent-ng-c3464918079], 
.hero-actions[_ngcontent-ng-c3464918079], 
button.consultar-atestado-hero[_ngcontent-ng-c3464918079], 
.btn-hero-primary[_ngcontent-ng-c3464918079] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
a[mat-flat-button].mat-primary[_ngcontent-ng-c3464918079], 
a[mat-flat-button].btn-green-lima[_ngcontent-ng-c3464918079], 
button[mat-flat-button].mat-primary[_ngcontent-ng-c3464918079], 
button[mat-flat-button].btn-green-lima[_ngcontent-ng-c3464918079] {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 0.75rem !important;
}
.hero-section[_ngcontent-ng-c3464918079]   button.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   button.mat-mdc-raised-button[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   button.mat-mdc-flat-button[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   a.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   a.mat-mdc-raised-button[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   a.mat-mdc-flat-button[_ngcontent-ng-c3464918079] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.hero-section[_ngcontent-ng-c3464918079]   button.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]   mat-icon[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   button.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]   span[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   button.mat-mdc-raised-button[_ngcontent-ng-c3464918079]   mat-icon[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   button.mat-mdc-raised-button[_ngcontent-ng-c3464918079]   span[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   button.mat-mdc-flat-button[_ngcontent-ng-c3464918079]   mat-icon[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   button.mat-mdc-flat-button[_ngcontent-ng-c3464918079]   span[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   a.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]   mat-icon[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   a.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]   span[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   a.mat-mdc-raised-button[_ngcontent-ng-c3464918079]   mat-icon[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   a.mat-mdc-raised-button[_ngcontent-ng-c3464918079]   span[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   a.mat-mdc-flat-button[_ngcontent-ng-c3464918079]   mat-icon[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   a.mat-mdc-flat-button[_ngcontent-ng-c3464918079]   span[_ngcontent-ng-c3464918079] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.mobile-menu-btn[_ngcontent-ng-c3464918079] {
  background: transparent;
  border: none;
  color: #ffffff;
  cursor: pointer;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.mobile-menu-btn[_ngcontent-ng-c3464918079]   mat-icon[_ngcontent-ng-c3464918079] {
  font-size: 28px;
  width: 28px;
  height: 28px;
}
.mobile-drawer[_ngcontent-ng-c3464918079] {
  position: fixed;
  top: 68px;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(6, 18, 14, 0.98);
  -webkit-backdrop-filter: blur(16px);
  backdrop-filter: blur(16px);
  z-index: 999;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 24px 20px 40px 20px;
  transform: translateY(-100%);
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease-in-out;
}
.mobile-drawer.open[_ngcontent-ng-c3464918079] {
  transform: translateY(0);
  opacity: 1;
  visibility: visible;
}
.mobile-drawer[_ngcontent-ng-c3464918079]   .mobile-nav[_ngcontent-ng-c3464918079] {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.mobile-drawer[_ngcontent-ng-c3464918079]   .mobile-nav[_ngcontent-ng-c3464918079]   .mobile-link[_ngcontent-ng-c3464918079] {
  color: #ffffff;
  font-size: 1.15rem;
  font-weight: 600;
  text-decoration: none;
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.mobile-drawer[_ngcontent-ng-c3464918079]   .mobile-nav[_ngcontent-ng-c3464918079]   .mobile-link[_ngcontent-ng-c3464918079]:active, 
.mobile-drawer[_ngcontent-ng-c3464918079]   .mobile-nav[_ngcontent-ng-c3464918079]   .mobile-link[_ngcontent-ng-c3464918079]:hover {
  color: #a3e635;
}
.mobile-drawer[_ngcontent-ng-c3464918079]   .mobile-actions[_ngcontent-ng-c3464918079] {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}
.mobile-drawer[_ngcontent-ng-c3464918079]   .mobile-actions[_ngcontent-ng-c3464918079]   .w-full[_ngcontent-ng-c3464918079] {
  width: 100% !important;
  justify-content: center;
}
.main-wrapper[_ngcontent-ng-c3464918079] {
  position: relative;
  width: 100vw;
  min-height: 100vh;
  margin: 0;
  padding: 0;
  background-color: #06120E;
  overflow-x: hidden;
}
.hero-section[_ngcontent-ng-c3464918079]   button.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista), 
.hero-section[_ngcontent-ng-c3464918079]   button.mat-mdc-raised-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista), 
.hero-section[_ngcontent-ng-c3464918079]   button.mat-mdc-flat-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista), 
.hero-section[_ngcontent-ng-c3464918079]   a.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista), 
.hero-section[_ngcontent-ng-c3464918079]   a.mat-mdc-raised-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista), 
.hero-section[_ngcontent-ng-c3464918079]   a.mat-mdc-flat-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista), 
.content[_ngcontent-ng-c3464918079]   button.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista), 
.content[_ngcontent-ng-c3464918079]   button.mat-mdc-raised-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista), 
.content[_ngcontent-ng-c3464918079]   button.mat-mdc-flat-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista), 
.content[_ngcontent-ng-c3464918079]   a.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista), 
.content[_ngcontent-ng-c3464918079]   a.mat-mdc-raised-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista), 
.content[_ngcontent-ng-c3464918079]   a.mat-mdc-flat-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista), 
[_nghost-ng-c3464918079]   button.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista), 
[_nghost-ng-c3464918079]   button.mat-mdc-raised-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista), 
[_nghost-ng-c3464918079]   button.mat-mdc-flat-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista), 
[_nghost-ng-c3464918079]   a.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista), 
[_nghost-ng-c3464918079]   a.mat-mdc-raised-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista), 
[_nghost-ng-c3464918079]   a.mat-mdc-flat-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista) {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 0.75rem !important;
}
.hero-section[_ngcontent-ng-c3464918079]   button.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   span[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   button.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   mat-icon[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   button.mat-mdc-raised-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   span[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   button.mat-mdc-raised-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   mat-icon[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   button.mat-mdc-flat-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   span[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   button.mat-mdc-flat-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   mat-icon[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   a.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   span[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   a.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   mat-icon[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   a.mat-mdc-raised-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   span[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   a.mat-mdc-raised-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   mat-icon[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   a.mat-mdc-flat-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   span[_ngcontent-ng-c3464918079], 
.hero-section[_ngcontent-ng-c3464918079]   a.mat-mdc-flat-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   mat-icon[_ngcontent-ng-c3464918079], 
.content[_ngcontent-ng-c3464918079]   button.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   span[_ngcontent-ng-c3464918079], 
.content[_ngcontent-ng-c3464918079]   button.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   mat-icon[_ngcontent-ng-c3464918079], 
.content[_ngcontent-ng-c3464918079]   button.mat-mdc-raised-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   span[_ngcontent-ng-c3464918079], 
.content[_ngcontent-ng-c3464918079]   button.mat-mdc-raised-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   mat-icon[_ngcontent-ng-c3464918079], 
.content[_ngcontent-ng-c3464918079]   button.mat-mdc-flat-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   span[_ngcontent-ng-c3464918079], 
.content[_ngcontent-ng-c3464918079]   button.mat-mdc-flat-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   mat-icon[_ngcontent-ng-c3464918079], 
.content[_ngcontent-ng-c3464918079]   a.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   span[_ngcontent-ng-c3464918079], 
.content[_ngcontent-ng-c3464918079]   a.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   mat-icon[_ngcontent-ng-c3464918079], 
.content[_ngcontent-ng-c3464918079]   a.mat-mdc-raised-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   span[_ngcontent-ng-c3464918079], 
.content[_ngcontent-ng-c3464918079]   a.mat-mdc-raised-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   mat-icon[_ngcontent-ng-c3464918079], 
.content[_ngcontent-ng-c3464918079]   a.mat-mdc-flat-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   span[_ngcontent-ng-c3464918079], 
.content[_ngcontent-ng-c3464918079]   a.mat-mdc-flat-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   mat-icon[_ngcontent-ng-c3464918079], 
[_nghost-ng-c3464918079]   button.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   span[_ngcontent-ng-c3464918079], 
[_nghost-ng-c3464918079]   button.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   mat-icon[_ngcontent-ng-c3464918079], 
[_nghost-ng-c3464918079]   button.mat-mdc-raised-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   span[_ngcontent-ng-c3464918079], 
[_nghost-ng-c3464918079]   button.mat-mdc-raised-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   mat-icon[_ngcontent-ng-c3464918079], 
[_nghost-ng-c3464918079]   button.mat-mdc-flat-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   span[_ngcontent-ng-c3464918079], 
[_nghost-ng-c3464918079]   button.mat-mdc-flat-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   mat-icon[_ngcontent-ng-c3464918079], 
[_nghost-ng-c3464918079]   a.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   span[_ngcontent-ng-c3464918079], 
[_nghost-ng-c3464918079]   a.mat-mdc-unelevated-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   mat-icon[_ngcontent-ng-c3464918079], 
[_nghost-ng-c3464918079]   a.mat-mdc-raised-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   span[_ngcontent-ng-c3464918079], 
[_nghost-ng-c3464918079]   a.mat-mdc-raised-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   mat-icon[_ngcontent-ng-c3464918079], 
[_nghost-ng-c3464918079]   a.mat-mdc-flat-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   span[_ngcontent-ng-c3464918079], 
[_nghost-ng-c3464918079]   a.mat-mdc-flat-button[_ngcontent-ng-c3464918079]:not(.btn-consultar):not(.btn-cadastrar):not(.btn-especialista)   mat-icon[_ngcontent-ng-c3464918079] {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  margin: 0 !important;
}
/*# sourceMappingURL=/app/home-publico.component.css.map */</style><style ng-app-id="ng">.mat-toolbar{background:var(--mat-toolbar-container-background-color, var(--mat-sys-surface));color:var(--mat-toolbar-container-text-color, var(--mat-sys-on-surface))}.mat-toolbar,.mat-toolbar h1,.mat-toolbar h2,.mat-toolbar h3,.mat-toolbar h4,.mat-toolbar h5,.mat-toolbar h6{font-family:var(--mat-toolbar-title-text-font, var(--mat-sys-title-large-font));font-size:var(--mat-toolbar-title-text-size, var(--mat-sys-title-large-size));line-height:var(--mat-toolbar-title-text-line-height, var(--mat-sys-title-large-line-height));font-weight:var(--mat-toolbar-title-text-weight, var(--mat-sys-title-large-weight));letter-spacing:var(--mat-toolbar-title-text-tracking, var(--mat-sys-title-large-tracking));margin:0}@media(forced-colors: active){.mat-toolbar{outline:solid 1px}}.mat-toolbar .mat-form-field-underline,.mat-toolbar .mat-form-field-ripple,.mat-toolbar .mat-focused .mat-form-field-ripple{background-color:currentColor}.mat-toolbar .mat-form-field-label,.mat-toolbar .mat-focused .mat-form-field-label,.mat-toolbar .mat-select-value,.mat-toolbar .mat-select-arrow,.mat-toolbar .mat-form-field.mat-focused .mat-select-arrow{color:inherit}.mat-toolbar .mat-input-element{caret-color:currentColor}.mat-toolbar .mat-mdc-button-base.mat-mdc-button-base.mat-unthemed{--mat-button-text-label-text-color: var(--mat-toolbar-container-text-color, var(--mat-sys-on-surface));--mat-button-outlined-label-text-color: var(--mat-toolbar-container-text-color, var(--mat-sys-on-surface))}.mat-toolbar-row,.mat-toolbar-single-row{display:flex;box-sizing:border-box;padding:0 16px;width:100%;flex-direction:row;align-items:center;white-space:nowrap;height:var(--mat-toolbar-standard-height, 64px)}@media(max-width: 599px){.mat-toolbar-row,.mat-toolbar-single-row{height:var(--mat-toolbar-mobile-height, 56px)}}.mat-toolbar-multiple-rows{display:flex;box-sizing:border-box;flex-direction:column;width:100%;min-height:var(--mat-toolbar-standard-height, 64px)}@media(max-width: 599px){.mat-toolbar-multiple-rows{min-height:var(--mat-toolbar-mobile-height, 56px)}}
</style><style ng-app-id="ng">mat-icon,mat-icon.mat-primary,mat-icon.mat-accent,mat-icon.mat-warn{color:var(--mat-icon-color, inherit)}.mat-icon{-webkit-user-select:none;user-select:none;background-repeat:no-repeat;display:inline-block;fill:currentColor;height:24px;width:24px;overflow:hidden}.mat-icon.mat-icon-inline{font-size:inherit;height:inherit;line-height:inherit;width:inherit}.mat-icon.mat-ligature-font[fontIcon]::before{content:attr(fontIcon)}[dir=rtl] .mat-icon-rtl-mirror{transform:scale(-1, 1)}.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon{display:block}.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon{margin:auto}
</style><style ng-app-id="ng">mat-menu{display:none}.mat-mdc-menu-content{margin:0;padding:8px 0;outline:0}.mat-mdc-menu-content,.mat-mdc-menu-content .mat-mdc-menu-item .mat-mdc-menu-item-text{-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;flex:1;white-space:normal;font-family:var(--mat-menu-item-label-text-font, var(--mat-sys-label-large-font));line-height:var(--mat-menu-item-label-text-line-height, var(--mat-sys-label-large-line-height));font-size:var(--mat-menu-item-label-text-size, var(--mat-sys-label-large-size));letter-spacing:var(--mat-menu-item-label-text-tracking, var(--mat-sys-label-large-tracking));font-weight:var(--mat-menu-item-label-text-weight, var(--mat-sys-label-large-weight))}@keyframes _mat-menu-enter{from{opacity:0;transform:scale(0.8)}to{opacity:1;transform:none}}@keyframes _mat-menu-exit{from{opacity:1}to{opacity:0}}.mat-mdc-menu-panel{min-width:112px;max-width:280px;overflow:auto;box-sizing:border-box;outline:0;animation:_mat-menu-enter 120ms cubic-bezier(0, 0, 0.2, 1);border-radius:var(--mat-menu-container-shape, var(--mat-sys-corner-extra-small));background-color:var(--mat-menu-container-color, var(--mat-sys-surface-container));box-shadow:var(--mat-menu-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));will-change:transform,opacity}.mat-mdc-menu-panel.mat-menu-panel-exit-animation{animation:_mat-menu-exit 100ms 25ms linear forwards}.mat-mdc-menu-panel.mat-menu-panel-animations-disabled{animation:none}.mat-mdc-menu-panel.mat-menu-panel-animating{pointer-events:none}.mat-mdc-menu-panel.mat-menu-panel-animating:has(.mat-mdc-menu-content:empty){display:none}@media(forced-colors: active){.mat-mdc-menu-panel{outline:solid 1px}}.mat-mdc-menu-panel .mat-divider{color:var(--mat-menu-divider-color, var(--mat-sys-surface-variant));margin-bottom:var(--mat-menu-divider-bottom-spacing, 8px);margin-top:var(--mat-menu-divider-top-spacing, 8px)}.mat-mdc-menu-item{display:flex;position:relative;align-items:center;justify-content:flex-start;overflow:hidden;padding:0;cursor:pointer;width:100%;text-align:left;box-sizing:border-box;color:inherit;font-size:inherit;background:none;text-decoration:none;margin:0;min-height:48px;padding-left:var(--mat-menu-item-leading-spacing, 12px);padding-right:var(--mat-menu-item-trailing-spacing, 12px);-webkit-user-select:none;user-select:none;cursor:pointer;outline:none;border:none;-webkit-tap-highlight-color:rgba(0,0,0,0)}.mat-mdc-menu-item::-moz-focus-inner{border:0}[dir=rtl] .mat-mdc-menu-item{padding-left:var(--mat-menu-item-trailing-spacing, 12px);padding-right:var(--mat-menu-item-leading-spacing, 12px)}.mat-mdc-menu-item:has(.material-icons,mat-icon,[matButtonIcon]){padding-left:var(--mat-menu-item-with-icon-leading-spacing, 12px);padding-right:var(--mat-menu-item-with-icon-trailing-spacing, 12px)}[dir=rtl] .mat-mdc-menu-item:has(.material-icons,mat-icon,[matButtonIcon]){padding-left:var(--mat-menu-item-with-icon-trailing-spacing, 12px);padding-right:var(--mat-menu-item-with-icon-leading-spacing, 12px)}.mat-mdc-menu-item,.mat-mdc-menu-item:visited,.mat-mdc-menu-item:link{color:var(--mat-menu-item-label-text-color, var(--mat-sys-on-surface))}.mat-mdc-menu-item .mat-icon-no-color,.mat-mdc-menu-item .mat-mdc-menu-submenu-icon{color:var(--mat-menu-item-icon-color, var(--mat-sys-on-surface-variant))}.mat-mdc-menu-item[disabled]{cursor:default;opacity:.38}.mat-mdc-menu-item[disabled]::after{display:block;position:absolute;content:"";top:0;left:0;bottom:0;right:0}.mat-mdc-menu-item:focus{outline:0}.mat-mdc-menu-item .mat-icon{flex-shrink:0;margin-right:var(--mat-menu-item-spacing, 12px);height:var(--mat-menu-item-icon-size, 24px);width:var(--mat-menu-item-icon-size, 24px)}[dir=rtl] .mat-mdc-menu-item{text-align:right}[dir=rtl] .mat-mdc-menu-item .mat-icon{margin-right:0;margin-left:var(--mat-menu-item-spacing, 12px)}.mat-mdc-menu-item:not([disabled]):hover{background-color:var(--mat-menu-item-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent))}.mat-mdc-menu-item:not([disabled]).cdk-program-focused,.mat-mdc-menu-item:not([disabled]).cdk-keyboard-focused,.mat-mdc-menu-item:not([disabled]).mat-mdc-menu-item-highlighted{background-color:var(--mat-menu-item-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent))}@media(forced-colors: active){.mat-mdc-menu-item{margin-top:1px}}.mat-mdc-menu-submenu-icon{width:var(--mat-menu-item-icon-size, 24px);height:10px;fill:currentColor;padding-left:var(--mat-menu-item-spacing, 12px)}[dir=rtl] .mat-mdc-menu-submenu-icon{padding-right:var(--mat-menu-item-spacing, 12px);padding-left:0}[dir=rtl] .mat-mdc-menu-submenu-icon polygon{transform:scaleX(-1);transform-origin:center}@media(forced-colors: active){.mat-mdc-menu-submenu-icon{fill:CanvasText}}.mat-mdc-menu-item .mat-mdc-menu-ripple{top:0;left:0;right:0;bottom:0;position:absolute;pointer-events:none}
</style><style ng-app-id="ng">.mat-focus-indicator{position:relative}.mat-focus-indicator::before{top:0;left:0;right:0;bottom:0;position:absolute;box-sizing:border-box;pointer-events:none;display:var(--mat-focus-indicator-display, none);border-width:var(--mat-focus-indicator-border-width, 3px);border-style:var(--mat-focus-indicator-border-style, solid);border-color:var(--mat-focus-indicator-border-color, transparent);border-radius:var(--mat-focus-indicator-border-radius, 4px)}.mat-focus-indicator:focus::before{content:""}@media(forced-colors: active){html{--mat-focus-indicator-display: block}}
</style><style ng-app-id="ng">.mat-mdc-button-base{text-decoration:none}.mat-mdc-button-base .mat-icon{min-height:fit-content;flex-shrink:0}.mdc-button{-webkit-user-select:none;user-select:none;position:relative;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:64px;border:none;outline:none;line-height:inherit;-webkit-appearance:none;overflow:visible;vertical-align:middle;background:rgba(0,0,0,0);padding:0 8px}.mdc-button::-moz-focus-inner{padding:0;border:0}.mdc-button:active{outline:none}.mdc-button:hover{cursor:pointer}.mdc-button:disabled{cursor:default;pointer-events:none}.mdc-button[hidden]{display:none}.mdc-button .mdc-button__label{position:relative}.mat-mdc-button{padding:0 var(--mat-button-text-horizontal-padding, 12px);height:var(--mat-button-text-container-height, 40px);font-family:var(--mat-button-text-label-text-font, var(--mat-sys-label-large-font));font-size:var(--mat-button-text-label-text-size, var(--mat-sys-label-large-size));letter-spacing:var(--mat-button-text-label-text-tracking, var(--mat-sys-label-large-tracking));text-transform:var(--mat-button-text-label-text-transform);font-weight:var(--mat-button-text-label-text-weight, var(--mat-sys-label-large-weight))}.mat-mdc-button,.mat-mdc-button .mdc-button__ripple{border-radius:var(--mat-button-text-container-shape, var(--mat-sys-corner-full))}.mat-mdc-button:not(:disabled){color:var(--mat-button-text-label-text-color, var(--mat-sys-primary))}.mat-mdc-button[disabled],.mat-mdc-button.mat-mdc-button-disabled{cursor:default;pointer-events:none;color:var(--mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent))}.mat-mdc-button.mat-mdc-button-disabled-interactive{pointer-events:auto}.mat-mdc-button:has(.material-icons,mat-icon,[matButtonIcon]){padding:0 var(--mat-button-text-with-icon-horizontal-padding, 16px)}.mat-mdc-button>.mat-icon{margin-right:var(--mat-button-text-icon-spacing, 8px);margin-left:var(--mat-button-text-icon-offset, -4px)}[dir=rtl] .mat-mdc-button>.mat-icon{margin-right:var(--mat-button-text-icon-offset, -4px);margin-left:var(--mat-button-text-icon-spacing, 8px)}.mat-mdc-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-text-icon-offset, -4px);margin-left:var(--mat-button-text-icon-spacing, 8px)}[dir=rtl] .mat-mdc-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-text-icon-spacing, 8px);margin-left:var(--mat-button-text-icon-offset, -4px)}.mat-mdc-button .mat-ripple-element{background-color:var(--mat-button-text-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent))}.mat-mdc-button .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-text-state-layer-color, var(--mat-sys-primary))}.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-text-disabled-state-layer-color, var(--mat-sys-on-surface-variant))}.mat-mdc-button:hover>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-text-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mat-mdc-button.cdk-program-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-button.cdk-keyboard-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-button.mat-mdc-button-disabled-interactive:focus>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-text-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mat-mdc-button:active>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-text-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity))}.mat-mdc-button .mat-mdc-button-touch-target{position:absolute;top:50%;height:var(--mat-button-text-touch-target-size, 48px);display:var(--mat-button-text-touch-target-display, block);left:0;right:0;transform:translateY(-50%)}.mat-mdc-unelevated-button{transition:box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);height:var(--mat-button-filled-container-height, 40px);font-family:var(--mat-button-filled-label-text-font, var(--mat-sys-label-large-font));font-size:var(--mat-button-filled-label-text-size, var(--mat-sys-label-large-size));letter-spacing:var(--mat-button-filled-label-text-tracking, var(--mat-sys-label-large-tracking));text-transform:var(--mat-button-filled-label-text-transform);font-weight:var(--mat-button-filled-label-text-weight, var(--mat-sys-label-large-weight));padding:0 var(--mat-button-filled-horizontal-padding, 24px)}.mat-mdc-unelevated-button>.mat-icon{margin-right:var(--mat-button-filled-icon-spacing, 8px);margin-left:var(--mat-button-filled-icon-offset, -8px)}[dir=rtl] .mat-mdc-unelevated-button>.mat-icon{margin-right:var(--mat-button-filled-icon-offset, -8px);margin-left:var(--mat-button-filled-icon-spacing, 8px)}.mat-mdc-unelevated-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-filled-icon-offset, -8px);margin-left:var(--mat-button-filled-icon-spacing, 8px)}[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-filled-icon-spacing, 8px);margin-left:var(--mat-button-filled-icon-offset, -8px)}.mat-mdc-unelevated-button .mat-ripple-element{background-color:var(--mat-button-filled-ripple-color, color-mix(in srgb, var(--mat-sys-on-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent))}.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-filled-state-layer-color, var(--mat-sys-on-primary))}.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-filled-disabled-state-layer-color, var(--mat-sys-on-surface-variant))}.mat-mdc-unelevated-button:hover>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-filled-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mat-mdc-unelevated-button.cdk-program-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-unelevated-button.cdk-keyboard-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-filled-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mat-mdc-unelevated-button:active>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-filled-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity))}.mat-mdc-unelevated-button .mat-mdc-button-touch-target{position:absolute;top:50%;height:var(--mat-button-filled-touch-target-size, 48px);display:var(--mat-button-filled-touch-target-display, block);left:0;right:0;transform:translateY(-50%)}.mat-mdc-unelevated-button:not(:disabled){color:var(--mat-button-filled-label-text-color, var(--mat-sys-on-primary));background-color:var(--mat-button-filled-container-color, var(--mat-sys-primary))}.mat-mdc-unelevated-button,.mat-mdc-unelevated-button .mdc-button__ripple{border-radius:var(--mat-button-filled-container-shape, var(--mat-sys-corner-full))}.mat-mdc-unelevated-button[disabled],.mat-mdc-unelevated-button.mat-mdc-button-disabled{cursor:default;pointer-events:none;color:var(--mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));background-color:var(--mat-button-filled-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent))}.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive{pointer-events:auto}.mat-mdc-raised-button{transition:box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);box-shadow:var(--mat-button-protected-container-elevation-shadow, var(--mat-sys-level1));height:var(--mat-button-protected-container-height, 40px);font-family:var(--mat-button-protected-label-text-font, var(--mat-sys-label-large-font));font-size:var(--mat-button-protected-label-text-size, var(--mat-sys-label-large-size));letter-spacing:var(--mat-button-protected-label-text-tracking, var(--mat-sys-label-large-tracking));text-transform:var(--mat-button-protected-label-text-transform);font-weight:var(--mat-button-protected-label-text-weight, var(--mat-sys-label-large-weight));padding:0 var(--mat-button-protected-horizontal-padding, 24px)}.mat-mdc-raised-button>.mat-icon{margin-right:var(--mat-button-protected-icon-spacing, 8px);margin-left:var(--mat-button-protected-icon-offset, -8px)}[dir=rtl] .mat-mdc-raised-button>.mat-icon{margin-right:var(--mat-button-protected-icon-offset, -8px);margin-left:var(--mat-button-protected-icon-spacing, 8px)}.mat-mdc-raised-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-protected-icon-offset, -8px);margin-left:var(--mat-button-protected-icon-spacing, 8px)}[dir=rtl] .mat-mdc-raised-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-protected-icon-spacing, 8px);margin-left:var(--mat-button-protected-icon-offset, -8px)}.mat-mdc-raised-button .mat-ripple-element{background-color:var(--mat-button-protected-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent))}.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-protected-state-layer-color, var(--mat-sys-primary))}.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-protected-disabled-state-layer-color, var(--mat-sys-on-surface-variant))}.mat-mdc-raised-button:hover>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-protected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mat-mdc-raised-button.cdk-program-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-raised-button.cdk-keyboard-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-protected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mat-mdc-raised-button:active>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-protected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity))}.mat-mdc-raised-button .mat-mdc-button-touch-target{position:absolute;top:50%;height:var(--mat-button-protected-touch-target-size, 48px);display:var(--mat-button-protected-touch-target-display, block);left:0;right:0;transform:translateY(-50%)}.mat-mdc-raised-button:not(:disabled){color:var(--mat-button-protected-label-text-color, var(--mat-sys-primary));background-color:var(--mat-button-protected-container-color, var(--mat-sys-surface))}.mat-mdc-raised-button,.mat-mdc-raised-button .mdc-button__ripple{border-radius:var(--mat-button-protected-container-shape, var(--mat-sys-corner-full))}.mat-mdc-raised-button:hover{box-shadow:var(--mat-button-protected-hover-container-elevation-shadow, var(--mat-sys-level2))}.mat-mdc-raised-button:focus{box-shadow:var(--mat-button-protected-focus-container-elevation-shadow, var(--mat-sys-level1))}.mat-mdc-raised-button:active,.mat-mdc-raised-button:focus:active{box-shadow:var(--mat-button-protected-pressed-container-elevation-shadow, var(--mat-sys-level1))}.mat-mdc-raised-button[disabled],.mat-mdc-raised-button.mat-mdc-button-disabled{cursor:default;pointer-events:none;color:var(--mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));background-color:var(--mat-button-protected-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent))}.mat-mdc-raised-button[disabled].mat-mdc-button-disabled,.mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled{box-shadow:var(--mat-button-protected-disabled-container-elevation-shadow, var(--mat-sys-level0))}.mat-mdc-raised-button.mat-mdc-button-disabled-interactive{pointer-events:auto}.mat-mdc-outlined-button{border-style:solid;transition:border 280ms cubic-bezier(0.4, 0, 0.2, 1);height:var(--mat-button-outlined-container-height, 40px);font-family:var(--mat-button-outlined-label-text-font, var(--mat-sys-label-large-font));font-size:var(--mat-button-outlined-label-text-size, var(--mat-sys-label-large-size));letter-spacing:var(--mat-button-outlined-label-text-tracking, var(--mat-sys-label-large-tracking));text-transform:var(--mat-button-outlined-label-text-transform);font-weight:var(--mat-button-outlined-label-text-weight, var(--mat-sys-label-large-weight));border-radius:var(--mat-button-outlined-container-shape, var(--mat-sys-corner-full));border-width:var(--mat-button-outlined-outline-width, 1px);padding:0 var(--mat-button-outlined-horizontal-padding, 24px)}.mat-mdc-outlined-button>.mat-icon{margin-right:var(--mat-button-outlined-icon-spacing, 8px);margin-left:var(--mat-button-outlined-icon-offset, -8px)}[dir=rtl] .mat-mdc-outlined-button>.mat-icon{margin-right:var(--mat-button-outlined-icon-offset, -8px);margin-left:var(--mat-button-outlined-icon-spacing, 8px)}.mat-mdc-outlined-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-outlined-icon-offset, -8px);margin-left:var(--mat-button-outlined-icon-spacing, 8px)}[dir=rtl] .mat-mdc-outlined-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-outlined-icon-spacing, 8px);margin-left:var(--mat-button-outlined-icon-offset, -8px)}.mat-mdc-outlined-button .mat-ripple-element{background-color:var(--mat-button-outlined-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent))}.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-outlined-state-layer-color, var(--mat-sys-primary))}.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-outlined-disabled-state-layer-color, var(--mat-sys-on-surface-variant))}.mat-mdc-outlined-button:hover>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-outlined-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mat-mdc-outlined-button.cdk-program-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-outlined-button.cdk-keyboard-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-outlined-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mat-mdc-outlined-button:active>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-outlined-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity))}.mat-mdc-outlined-button .mat-mdc-button-touch-target{position:absolute;top:50%;height:var(--mat-button-outlined-touch-target-size, 48px);display:var(--mat-button-outlined-touch-target-display, block);left:0;right:0;transform:translateY(-50%)}.mat-mdc-outlined-button:not(:disabled){color:var(--mat-button-outlined-label-text-color, var(--mat-sys-primary));border-color:var(--mat-button-outlined-outline-color, var(--mat-sys-outline))}.mat-mdc-outlined-button[disabled],.mat-mdc-outlined-button.mat-mdc-button-disabled{cursor:default;pointer-events:none;color:var(--mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));border-color:var(--mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent))}.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive{pointer-events:auto}.mat-tonal-button{transition:box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);height:var(--mat-button-tonal-container-height, 40px);font-family:var(--mat-button-tonal-label-text-font, var(--mat-sys-label-large-font));font-size:var(--mat-button-tonal-label-text-size, var(--mat-sys-label-large-size));letter-spacing:var(--mat-button-tonal-label-text-tracking, var(--mat-sys-label-large-tracking));text-transform:var(--mat-button-tonal-label-text-transform);font-weight:var(--mat-button-tonal-label-text-weight, var(--mat-sys-label-large-weight));padding:0 var(--mat-button-tonal-horizontal-padding, 24px)}.mat-tonal-button:not(:disabled){color:var(--mat-button-tonal-label-text-color, var(--mat-sys-on-secondary-container));background-color:var(--mat-button-tonal-container-color, var(--mat-sys-secondary-container))}.mat-tonal-button,.mat-tonal-button .mdc-button__ripple{border-radius:var(--mat-button-tonal-container-shape, var(--mat-sys-corner-full))}.mat-tonal-button[disabled],.mat-tonal-button.mat-mdc-button-disabled{cursor:default;pointer-events:none;color:var(--mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));background-color:var(--mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent))}.mat-tonal-button.mat-mdc-button-disabled-interactive{pointer-events:auto}.mat-tonal-button>.mat-icon{margin-right:var(--mat-button-tonal-icon-spacing, 8px);margin-left:var(--mat-button-tonal-icon-offset, -8px)}[dir=rtl] .mat-tonal-button>.mat-icon{margin-right:var(--mat-button-tonal-icon-offset, -8px);margin-left:var(--mat-button-tonal-icon-spacing, 8px)}.mat-tonal-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-tonal-icon-offset, -8px);margin-left:var(--mat-button-tonal-icon-spacing, 8px)}[dir=rtl] .mat-tonal-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-tonal-icon-spacing, 8px);margin-left:var(--mat-button-tonal-icon-offset, -8px)}.mat-tonal-button .mat-ripple-element{background-color:var(--mat-button-tonal-ripple-color, color-mix(in srgb, var(--mat-sys-on-secondary-container) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent))}.mat-tonal-button .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-tonal-state-layer-color, var(--mat-sys-on-secondary-container))}.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-tonal-disabled-state-layer-color, var(--mat-sys-on-surface-variant))}.mat-tonal-button:hover>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-tonal-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mat-tonal-button.cdk-program-focused>.mat-mdc-button-persistent-ripple::before,.mat-tonal-button.cdk-keyboard-focused>.mat-mdc-button-persistent-ripple::before,.mat-tonal-button.mat-mdc-button-disabled-interactive:focus>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-tonal-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mat-tonal-button:active>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-tonal-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity))}.mat-tonal-button .mat-mdc-button-touch-target{position:absolute;top:50%;height:var(--mat-button-tonal-touch-target-size, 48px);display:var(--mat-button-tonal-touch-target-display, block);left:0;right:0;transform:translateY(-50%)}.mat-mdc-button,.mat-mdc-unelevated-button,.mat-mdc-raised-button,.mat-mdc-outlined-button,.mat-tonal-button{-webkit-tap-highlight-color:rgba(0,0,0,0)}.mat-mdc-button .mat-mdc-button-ripple,.mat-mdc-button .mat-mdc-button-persistent-ripple,.mat-mdc-button .mat-mdc-button-persistent-ripple::before,.mat-mdc-unelevated-button .mat-mdc-button-ripple,.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,.mat-mdc-raised-button .mat-mdc-button-ripple,.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,.mat-mdc-outlined-button .mat-mdc-button-ripple,.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,.mat-tonal-button .mat-mdc-button-ripple,.mat-tonal-button .mat-mdc-button-persistent-ripple,.mat-tonal-button .mat-mdc-button-persistent-ripple::before{top:0;left:0;right:0;bottom:0;position:absolute;pointer-events:none;border-radius:inherit}.mat-mdc-button .mat-mdc-button-ripple,.mat-mdc-unelevated-button .mat-mdc-button-ripple,.mat-mdc-raised-button .mat-mdc-button-ripple,.mat-mdc-outlined-button .mat-mdc-button-ripple,.mat-tonal-button .mat-mdc-button-ripple{overflow:hidden}.mat-mdc-button .mat-mdc-button-persistent-ripple::before,.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,.mat-tonal-button .mat-mdc-button-persistent-ripple::before{content:"";opacity:0}.mat-mdc-button .mdc-button__label,.mat-mdc-button .mat-icon,.mat-mdc-unelevated-button .mdc-button__label,.mat-mdc-unelevated-button .mat-icon,.mat-mdc-raised-button .mdc-button__label,.mat-mdc-raised-button .mat-icon,.mat-mdc-outlined-button .mdc-button__label,.mat-mdc-outlined-button .mat-icon,.mat-tonal-button .mdc-button__label,.mat-tonal-button .mat-icon{z-index:1;position:relative}.mat-mdc-button .mat-focus-indicator,.mat-mdc-unelevated-button .mat-focus-indicator,.mat-mdc-raised-button .mat-focus-indicator,.mat-mdc-outlined-button .mat-focus-indicator,.mat-tonal-button .mat-focus-indicator{top:0;left:0;right:0;bottom:0;position:absolute;border-radius:inherit}.mat-mdc-button:focus>.mat-focus-indicator::before,.mat-mdc-unelevated-button:focus>.mat-focus-indicator::before,.mat-mdc-raised-button:focus>.mat-focus-indicator::before,.mat-mdc-outlined-button:focus>.mat-focus-indicator::before,.mat-tonal-button:focus>.mat-focus-indicator::before{content:"";border-radius:inherit}.mat-mdc-button._mat-animation-noopable,.mat-mdc-unelevated-button._mat-animation-noopable,.mat-mdc-raised-button._mat-animation-noopable,.mat-mdc-outlined-button._mat-animation-noopable,.mat-tonal-button._mat-animation-noopable{transition:none !important;animation:none !important}.mat-mdc-button>.mat-icon,.mat-mdc-unelevated-button>.mat-icon,.mat-mdc-raised-button>.mat-icon,.mat-mdc-outlined-button>.mat-icon,.mat-tonal-button>.mat-icon{display:inline-block;position:relative;vertical-align:top;font-size:1.125rem;height:1.125rem;width:1.125rem}.mat-mdc-outlined-button .mat-mdc-button-ripple,.mat-mdc-outlined-button .mdc-button__ripple{top:-1px;left:-1px;bottom:-1px;right:-1px}.mat-mdc-unelevated-button .mat-focus-indicator::before,.mat-tonal-button .mat-focus-indicator::before,.mat-mdc-raised-button .mat-focus-indicator::before{margin:calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px)*-1)}.mat-mdc-outlined-button .mat-focus-indicator::before{margin:calc(calc(var(--mat-focus-indicator-border-width, 3px) + 3px)*-1)}
</style><style ng-app-id="ng">@media(forced-colors: active){.mat-mdc-button:not(.mdc-button--outlined),.mat-mdc-unelevated-button:not(.mdc-button--outlined),.mat-mdc-raised-button:not(.mdc-button--outlined),.mat-mdc-outlined-button:not(.mdc-button--outlined),.mat-mdc-button-base.mat-tonal-button,.mat-mdc-icon-button.mat-mdc-icon-button,.mat-mdc-outlined-button .mdc-button__ripple{outline:solid 1px}}
</style><style ng-app-id="ng">@charset "UTF-8";



[_nghost-ng-c102696742] {
  display: block;
  width: 100%;
  box-sizing: border-box;
  background-color: var(--night);
}
.hero-wrapper[_ngcontent-ng-c102696742] {
  position: relative;
  width: 100%;
  min-height: 90vh;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  background-image:
    linear-gradient(
      180deg,
      rgba(6, 18, 14, 0.45) 0%,
      rgba(6, 18, 14, 0.85) 70%,
      var(--night) 100%),
    url(/images/body.jpg);
  background-position: center top;
  background-size: cover;
  background-repeat: no-repeat;
}
@media (max-width: 1024px) {
  .hero-wrapper[_ngcontent-ng-c102696742] {
    min-height: auto;
    padding-top: 40px;
    padding-bottom: 40px;
  }
}
.hero-section[_ngcontent-ng-c102696742] {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 60px 24px;
}
@media (max-width: 768px) {
  .hero-section[_ngcontent-ng-c102696742] {
    padding: 24px 16px;
  }
}
.hero-container[_ngcontent-ng-c102696742] {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 4vw;
  align-items: center;
}
@media (max-width: 1024px) {
  .hero-container[_ngcontent-ng-c102696742] {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
.hero-text-block[_ngcontent-ng-c102696742] {
  position: relative;
  padding-left: 24px;
  border-left: 1px solid var(--white-15);
}
@media (max-width: 1024px) {
  .hero-text-block[_ngcontent-ng-c102696742] {
    padding-left: 0;
    border-left: none;
  }
}
.hero-text-block[_ngcontent-ng-c102696742]   .side-tag[_ngcontent-ng-c102696742] {
  position: absolute;
  left: -55px;
  bottom: 20px;
  transform: rotate(-90deg);
  transform-origin: left bottom;
  font-size: 0.65rem;
  letter-spacing: 2px;
  color: var(--lima);
  font-family: var(--font-mono);
}
@media (max-width: 1024px) {
  .hero-text-block[_ngcontent-ng-c102696742]   .side-tag[_ngcontent-ng-c102696742] {
    display: none;
  }
}
.hero-text-block[_ngcontent-ng-c102696742]   .badge-tag[_ngcontent-ng-c102696742] {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 1px solid rgba(163, 230, 53, 0.35);
  background: rgba(163, 230, 53, 0.08);
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: var(--lima);
  margin-bottom: 24px;
  font-family: var(--font-mono);
}
@media (max-width: 600px) {
  .hero-text-block[_ngcontent-ng-c102696742]   .badge-tag[_ngcontent-ng-c102696742] {
    font-size: 0.6rem;
    letter-spacing: 1px;
    white-space: normal;
    word-break: break-word;
  }
}
.hero-text-block[_ngcontent-ng-c102696742]   .badge-dot[_ngcontent-ng-c102696742] {
  width: 6px;
  height: 6px;
  background-color: var(--lima);
  transform: rotate(45deg);
  flex-shrink: 0;
}
.hero-text-block[_ngcontent-ng-c102696742]   .hero-title[_ngcontent-ng-c102696742] {
  font-family: var(--font-display);
  font-size: 3.2rem;
  line-height: 1.1;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 24px;
  letter-spacing: -1px;
}
.hero-text-block[_ngcontent-ng-c102696742]   .hero-title[_ngcontent-ng-c102696742]   .highlight[_ngcontent-ng-c102696742] {
  display: block;
  color: var(--lima);
}
@media (max-width: 1024px) {
  .hero-text-block[_ngcontent-ng-c102696742]   .hero-title[_ngcontent-ng-c102696742] {
    font-size: 2.2rem;
  }
}
@media (max-width: 600px) {
  .hero-text-block[_ngcontent-ng-c102696742]   .hero-title[_ngcontent-ng-c102696742] {
    font-size: 1.75rem;
  }
}
.hero-text-block[_ngcontent-ng-c102696742]   .hero-description[_ngcontent-ng-c102696742] {
  font-size: 1rem;
  line-height: 1.6;
  color: var(--white-70);
  margin-bottom: 32px;
  max-width: 600px;
}
@media (max-width: 600px) {
  .hero-text-block[_ngcontent-ng-c102696742]   .hero-description[_ngcontent-ng-c102696742] {
    font-size: 0.875rem;
    margin-bottom: 24px;
  }
}
.hero-text-block[_ngcontent-ng-c102696742]   .hero-cta-group[_ngcontent-ng-c102696742] {
  display: flex;
  gap: 16px;
}
@media (max-width: 600px) {
  .hero-text-block[_ngcontent-ng-c102696742]   .hero-cta-group[_ngcontent-ng-c102696742] {
    flex-direction: column;
    width: 100%;
  }
}
.hero-text-block[_ngcontent-ng-c102696742]   .hero-cta-group[_ngcontent-ng-c102696742]   .btn-cta-primary[_ngcontent-ng-c102696742] {
  background-color: var(--lima) !important;
  color: var(--night) !important;
  font-weight: 700 !important;
  border-radius: 999px !important;
  padding: 0 28px !important;
  height: 48px !important;
  font-size: 0.95rem;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 10px !important;
}
.hero-text-block[_ngcontent-ng-c102696742]   .hero-cta-group[_ngcontent-ng-c102696742]   .btn-cta-primary[_ngcontent-ng-c102696742]   span[_ngcontent-ng-c102696742] {
  display: inline-flex;
  align-items: center;
}
.hero-text-block[_ngcontent-ng-c102696742]   .hero-cta-group[_ngcontent-ng-c102696742]   .btn-cta-primary[_ngcontent-ng-c102696742]   mat-icon[_ngcontent-ng-c102696742] {
  margin-left: 0 !important;
  font-size: 18px;
  width: 18px;
  height: 18px;
  color: var(--night);
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
}
@media (max-width: 600px) {
  .hero-text-block[_ngcontent-ng-c102696742]   .hero-cta-group[_ngcontent-ng-c102696742]   .btn-cta-primary[_ngcontent-ng-c102696742] {
    width: 100% !important;
    justify-content: center;
  }
}
.hero-text-block[_ngcontent-ng-c102696742]   .hero-cta-group[_ngcontent-ng-c102696742]   .btn-cta-secondary[_ngcontent-ng-c102696742] {
  border: 1px solid var(--white-15) !important;
  color: var(--white) !important;
  border-radius: 999px !important;
  padding: 0 28px !important;
  height: 48px !important;
  font-size: 0.95rem;
  background: rgba(0, 0, 0, 0.2) !important;
}
.hero-text-block[_ngcontent-ng-c102696742]   .hero-cta-group[_ngcontent-ng-c102696742]   .btn-cta-secondary[_ngcontent-ng-c102696742]:hover {
  border-color: var(--white-50) !important;
  background: rgba(255, 255, 255, 0.08) !important;
}
@media (max-width: 600px) {
  .hero-text-block[_ngcontent-ng-c102696742]   .hero-cta-group[_ngcontent-ng-c102696742]   .btn-cta-secondary[_ngcontent-ng-c102696742] {
    width: 100% !important;
    justify-content: center;
  }
}
.metrics-card[_ngcontent-ng-c102696742] {
  background: var(--carbon-2);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  border: 1px solid var(--white-12);
  border-radius: 16px;
  padding: 32px;
}
@media (max-width: 600px) {
  .metrics-card[_ngcontent-ng-c102696742] {
    padding: 20px 16px;
  }
}
.metrics-card[_ngcontent-ng-c102696742]   .metrics-header[_ngcontent-ng-c102696742] {
  color: var(--lima);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  margin-bottom: 20px;
  font-family: var(--font-display);
}
.metrics-card[_ngcontent-ng-c102696742]   .metric-item[_ngcontent-ng-c102696742] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid var(--white-08);
  gap: 12px;
}
.metrics-card[_ngcontent-ng-c102696742]   .metric-item[_ngcontent-ng-c102696742]:last-child {
  border-bottom: none;
  padding-bottom: 0;
}
.metrics-card[_ngcontent-ng-c102696742]   .metric-item[_ngcontent-ng-c102696742]   .metric-label[_ngcontent-ng-c102696742] {
  color: var(--white);
  font-size: 0.85rem;
  font-weight: 500;
  margin-bottom: 2px;
}
.metrics-card[_ngcontent-ng-c102696742]   .metric-item[_ngcontent-ng-c102696742]   .metric-sub[_ngcontent-ng-c102696742] {
  color: var(--safra-light);
  font-size: 0.7rem;
  font-family: var(--font-mono);
}
.metrics-card[_ngcontent-ng-c102696742]   .metric-item[_ngcontent-ng-c102696742]   .metric-value[_ngcontent-ng-c102696742] {
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--white);
  font-family: var(--font-display);
  white-space: nowrap;
}
.metrics-card[_ngcontent-ng-c102696742]   .metric-item[_ngcontent-ng-c102696742]   .metric-value.font-small[_ngcontent-ng-c102696742] {
  font-size: 1.3rem;
}
@media (max-width: 600px) {
  .metrics-card[_ngcontent-ng-c102696742]   .metric-item[_ngcontent-ng-c102696742]   .metric-value[_ngcontent-ng-c102696742] {
    font-size: 1.4rem;
  }
  .metrics-card[_ngcontent-ng-c102696742]   .metric-item[_ngcontent-ng-c102696742]   .metric-value.font-small[_ngcontent-ng-c102696742] {
    font-size: 1.1rem;
  }
}
.modules-section[_ngcontent-ng-c102696742] {
  width: 100%;
  background-color: var(--night);
  padding: 80px 24px;
}
@media (max-width: 1024px) {
  .modules-section[_ngcontent-ng-c102696742] {
    padding: 40px 16px;
  }
}
.modules-container[_ngcontent-ng-c102696742] {
  max-width: 1280px;
  margin: 0 auto;
}
.section-badge-row[_ngcontent-ng-c102696742] {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 32px;
}
.section-badge-row[_ngcontent-ng-c102696742]   .step-num[_ngcontent-ng-c102696742] {
  font-family: var(--font-mono);
  color: var(--safra-light);
  font-weight: 700;
  font-size: 0.85rem;
}
.section-badge-row[_ngcontent-ng-c102696742]   .line-divider[_ngcontent-ng-c102696742] {
  height: 1px;
  background: var(--white-12);
  width: 24px;
}
.section-badge-row[_ngcontent-ng-c102696742]   .line-divider.flex-1[_ngcontent-ng-c102696742] {
  flex: 1;
}
.section-badge-row[_ngcontent-ng-c102696742]   .badge-tag.green[_ngcontent-ng-c102696742] {
  border: 1px solid rgba(18, 183, 106, 0.35);
  background: rgba(18, 183, 106, 0.08);
  color: var(--safra-light);
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 0.65rem;
  font-family: var(--font-mono);
  letter-spacing: 1.5px;
  font-weight: 700;
}
.modules-header-grid[_ngcontent-ng-c102696742] {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 40px;
  margin-bottom: 48px;
}
@media (max-width: 1024px) {
  .modules-header-grid[_ngcontent-ng-c102696742] {
    grid-template-columns: 1fr;
    gap: 16px;
    margin-bottom: 32px;
  }
}
.modules-header-grid[_ngcontent-ng-c102696742]   .modules-title[_ngcontent-ng-c102696742] {
  font-family: var(--font-display);
  font-size: 2.2rem;
  color: var(--white);
  line-height: 1.2;
  font-weight: 700;
}
@media (max-width: 768px) {
  .modules-header-grid[_ngcontent-ng-c102696742]   .modules-title[_ngcontent-ng-c102696742] {
    font-size: 1.6rem;
  }
}
.modules-header-grid[_ngcontent-ng-c102696742]   .modules-intro[_ngcontent-ng-c102696742] {
  font-size: 0.95rem;
  color: var(--white-60);
  line-height: 1.6;
  align-self: center;
}
.cards-grid[_ngcontent-ng-c102696742] {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}
@media (max-width: 1024px) {
  .cards-grid[_ngcontent-ng-c102696742] {
    grid-template-columns: 1fr;
  }
}
.module-card[_ngcontent-ng-c102696742] {
  background: var(--carbon);
  border: 1px solid var(--white-08);
  border-radius: 12px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  transition: border-color 0.2s ease, transform 0.2s ease;
}
.module-card[_ngcontent-ng-c102696742]:hover {
  border-color: rgba(163, 230, 53, 0.3);
  transform: translateY(-2px);
}
@media (max-width: 600px) {
  .module-card[_ngcontent-ng-c102696742] {
    padding: 20px;
  }
}
.module-card[_ngcontent-ng-c102696742]   .card-top-bar[_ngcontent-ng-c102696742] {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}
.module-card[_ngcontent-ng-c102696742]   .card-top-bar[_ngcontent-ng-c102696742]   .icon-box[_ngcontent-ng-c102696742] {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: rgba(163, 230, 53, 0.1);
  border: 1px solid rgba(163, 230, 53, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
}
.module-card[_ngcontent-ng-c102696742]   .card-top-bar[_ngcontent-ng-c102696742]   .icon-box[_ngcontent-ng-c102696742]   mat-icon[_ngcontent-ng-c102696742] {
  color: var(--lima-light);
  font-size: 20px;
  width: 20px;
  height: 20px;
}
.module-card[_ngcontent-ng-c102696742]   .card-top-bar[_ngcontent-ng-c102696742]   .module-tag[_ngcontent-ng-c102696742] {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  letter-spacing: 1px;
  color: var(--white-50);
  font-weight: 600;
}
@media (max-width: 480px) {
  .module-card[_ngcontent-ng-c102696742]   .card-top-bar[_ngcontent-ng-c102696742]   .module-tag[_ngcontent-ng-c102696742] {
    font-size: 0.58rem;
  }
}
.module-card[_ngcontent-ng-c102696742]   .card-title[_ngcontent-ng-c102696742] {
  font-family: var(--font-display);
  font-size: 1.4rem;
  color: var(--white);
  margin-bottom: 12px;
  font-weight: 700;
}
.module-card[_ngcontent-ng-c102696742]   .card-desc[_ngcontent-ng-c102696742] {
  font-size: 0.9rem;
  color: var(--white-65);
  line-height: 1.5;
  margin-bottom: 20px;
}
.module-card[_ngcontent-ng-c102696742]   .card-features[_ngcontent-ng-c102696742] {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 28px;
}
.module-card[_ngcontent-ng-c102696742]   .card-features[_ngcontent-ng-c102696742]   li[_ngcontent-ng-c102696742] {
  font-size: 0.825rem;
  color: var(--white-70);
  display: flex;
  align-items: flex-start;
  gap: 8px;
  line-height: 1.4;
}
.module-card[_ngcontent-ng-c102696742]   .card-features[_ngcontent-ng-c102696742]   li[_ngcontent-ng-c102696742]   .bullet[_ngcontent-ng-c102696742] {
  color: var(--lima);
  font-size: 0.6rem;
  margin-top: 2px;
}
.module-card[_ngcontent-ng-c102696742]   .module-link[_ngcontent-ng-c102696742] {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--lima-light);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: gap 0.2s;
}
.module-card[_ngcontent-ng-c102696742]   .module-link[_ngcontent-ng-c102696742]:hover {
  gap: 10px;
  color: var(--lima);
}
.module-card[_ngcontent-ng-c102696742]   .module-link[_ngcontent-ng-c102696742]   .link-arrow[_ngcontent-ng-c102696742] {
  font-size: 16px;
  width: 16px;
  height: 16px;
}
/*# sourceMappingURL=/app/conteudo-home.component.css.map */</style><style ng-app-id="ng">.mat-ripple{overflow:hidden;position:relative}.mat-ripple:not(:empty){transform:translateZ(0)}.mat-ripple.mat-ripple-unbounded{overflow:visible}.mat-ripple-element{position:absolute;border-radius:50%;pointer-events:none;transition:opacity,transform 0ms cubic-bezier(0, 0, 0.2, 1);transform:scale3d(0, 0, 0);background-color:var(--mat-ripple-color, color-mix(in srgb, var(--mat-sys-on-surface) 10%, transparent))}@media(forced-colors: active){.mat-ripple-element{display:none}}.cdk-drag-preview .mat-ripple-element,.cdk-drag-placeholder .mat-ripple-element{display:none}
</style><style ng-app-id="ng">@charset "UTF-8";



[_nghost-ng-c3081633206] {
  display: block;
  width: 100%;
}
.section-container[_ngcontent-ng-c3081633206] {
  max-width: 1280px;
  margin: 0 auto;
  padding: 80px 24px;
}
@media (max-width: 1024px) {
  .section-container[_ngcontent-ng-c3081633206] {
    padding: 40px 16px;
  }
}
.mt-80[_ngcontent-ng-c3081633206] {
  margin-top: 80px;
}
@media (max-width: 1024px) {
  .mt-80[_ngcontent-ng-c3081633206] {
    margin-top: 40px;
  }
}
.badge-row[_ngcontent-ng-c3081633206] {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}
.badge-row[_ngcontent-ng-c3081633206]   .step-num[_ngcontent-ng-c3081633206] {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--safra-light);
  font-weight: 700;
}
.badge-row[_ngcontent-ng-c3081633206]   .line-divider[_ngcontent-ng-c3081633206] {
  height: 1px;
  background: var(--white-12);
  width: 24px;
}
.badge-row[_ngcontent-ng-c3081633206]   .line-divider.flex-1[_ngcontent-ng-c3081633206] {
  flex: 1;
}
.badge-row[_ngcontent-ng-c3081633206]   .badge-tag[_ngcontent-ng-c3081633206] {
  border: 1px solid rgba(163, 230, 53, 0.35);
  background: rgba(163, 230, 53, 0.08);
  color: var(--lima);
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 0.65rem;
  font-family: var(--font-mono);
  letter-spacing: 1.5px;
  font-weight: 700;
}
.header-split[_ngcontent-ng-c3081633206] {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 40px;
  margin-bottom: 40px;
}
@media (max-width: 1024px) {
  .header-split[_ngcontent-ng-c3081633206] {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
.header-split[_ngcontent-ng-c3081633206]   .section-title[_ngcontent-ng-c3081633206] {
  font-family: var(--font-display);
  font-size: 2.2rem;
  font-weight: 700;
  color: var(--white);
  line-height: 1.15;
}
@media (max-width: 1024px) {
  .header-split[_ngcontent-ng-c3081633206]   .section-title[_ngcontent-ng-c3081633206] {
    font-size: 1.6rem;
  }
}
.header-split[_ngcontent-ng-c3081633206]   .section-desc[_ngcontent-ng-c3081633206] {
  font-size: 0.95rem;
  color: var(--white-60);
  line-height: 1.6;
  align-self: center;
}
.saidas-grid[_ngcontent-ng-c3081633206] {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 28px;
}
@media (max-width: 1024px) {
  .saidas-grid[_ngcontent-ng-c3081633206] {
    grid-template-columns: 1fr;
  }
}
.tabs-column[_ngcontent-ng-c3081633206] {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.tabs-column[_ngcontent-ng-c3081633206]   .tab-item[_ngcontent-ng-c3081633206] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--white-08);
  border: 1px solid var(--white-10);
  border-radius: 999px;
  padding: 14px 22px;
  color: var(--white-80);
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s ease;
}
.tabs-column[_ngcontent-ng-c3081633206]   .tab-item[_ngcontent-ng-c3081633206]   mat-icon[_ngcontent-ng-c3081633206] {
  font-size: 18px;
  width: 18px;
  height: 18px;
  color: var(--lima);
}
.tabs-column[_ngcontent-ng-c3081633206]   .tab-item[_ngcontent-ng-c3081633206]:hover {
  background: var(--white-12);
  border-color: var(--white-15);
}
.tabs-column[_ngcontent-ng-c3081633206]   .tab-item.active[_ngcontent-ng-c3081633206] {
  background: rgba(163, 230, 53, 0.08);
  border-color: var(--lima);
  color: var(--lima);
  font-weight: 600;
}
.tabs-column[_ngcontent-ng-c3081633206]   .tab-detail-card[_ngcontent-ng-c3081633206] {
  margin-top: 16px;
  background: var(--carbon-2);
  border: 1px solid var(--white-12);
  border-radius: 12px;
  padding: 24px;
}
.tabs-column[_ngcontent-ng-c3081633206]   .tab-detail-card[_ngcontent-ng-c3081633206]   .detail-tag[_ngcontent-ng-c3081633206] {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--satelite-light);
  border: 1px solid rgba(34, 211, 238, 0.3);
  background: rgba(34, 211, 238, 0.08);
  padding: 3px 8px;
  border-radius: 999px;
  font-weight: 700;
}
.tabs-column[_ngcontent-ng-c3081633206]   .tab-detail-card[_ngcontent-ng-c3081633206]   .detail-title[_ngcontent-ng-c3081633206] {
  font-family: var(--font-display);
  font-size: 1.2rem;
  color: var(--white);
  margin: 12px 0 8px 0;
  font-weight: 700;
}
.tabs-column[_ngcontent-ng-c3081633206]   .tab-detail-card[_ngcontent-ng-c3081633206]   .detail-text[_ngcontent-ng-c3081633206] {
  font-size: 0.85rem;
  color: var(--white-60);
  line-height: 1.55;
}
.data-panel[_ngcontent-ng-c3081633206] {
  background: var(--carbon-2);
  border: 1px solid var(--white-12);
  border-radius: 16px;
  padding: 28px;
}
.data-panel[_ngcontent-ng-c3081633206]   .panel-header[_ngcontent-ng-c3081633206] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--white-08);
  margin-bottom: 24px;
}
.data-panel[_ngcontent-ng-c3081633206]   .panel-header[_ngcontent-ng-c3081633206]   .header-left[_ngcontent-ng-c3081633206] {
  display: flex;
  align-items: center;
  gap: 8px;
}
.data-panel[_ngcontent-ng-c3081633206]   .panel-header[_ngcontent-ng-c3081633206]   .panel-brand[_ngcontent-ng-c3081633206] {
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.75rem;
  color: var(--lima);
}
.data-panel[_ngcontent-ng-c3081633206]   .panel-header[_ngcontent-ng-c3081633206]   .panel-sep[_ngcontent-ng-c3081633206] {
  color: var(--white-40);
  font-size: 0.75rem;
}
.data-panel[_ngcontent-ng-c3081633206]   .panel-header[_ngcontent-ng-c3081633206]   .panel-sub[_ngcontent-ng-c3081633206] {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--white-50);
}
.data-panel[_ngcontent-ng-c3081633206]   .panel-header[_ngcontent-ng-c3081633206]   .panel-badge[_ngcontent-ng-c3081633206] {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  font-weight: 700;
  color: var(--white-60);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.data-panel[_ngcontent-ng-c3081633206]   .panel-header[_ngcontent-ng-c3081633206]   .panel-badge[_ngcontent-ng-c3081633206]   .status-dot[_ngcontent-ng-c3081633206] {
  color: var(--lima);
  font-weight: 900;
  font-size: 1.2rem;
  line-height: 0;
}
.data-panel[_ngcontent-ng-c3081633206]   .ranking-list[_ngcontent-ng-c3081633206] {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.data-panel[_ngcontent-ng-c3081633206]   .ranking-list[_ngcontent-ng-c3081633206]   .ranking-item[_ngcontent-ng-c3081633206]   .rank-info[_ngcontent-ng-c3081633206] {
  display: flex;
  justify-content: space-between;
  color: var(--white);
  font-size: 0.85rem;
  margin-bottom: 6px;
}
.data-panel[_ngcontent-ng-c3081633206]   .ranking-list[_ngcontent-ng-c3081633206]   .ranking-item[_ngcontent-ng-c3081633206]   .crop-name[_ngcontent-ng-c3081633206] {
  font-size: 0.9rem;
  font-weight: 500;
}
.data-panel[_ngcontent-ng-c3081633206]   .ranking-list[_ngcontent-ng-c3081633206]   .ranking-item[_ngcontent-ng-c3081633206]   .crop-val[_ngcontent-ng-c3081633206] {
  font-family: var(--font-display);
  color: var(--white);
  font-weight: 700;
  font-size: 1rem;
}
.data-panel[_ngcontent-ng-c3081633206]   .ranking-list[_ngcontent-ng-c3081633206]   .ranking-item[_ngcontent-ng-c3081633206]   .bar-bg[_ngcontent-ng-c3081633206] {
  height: 6px;
  background: var(--white-08);
  border-radius: 999px;
  overflow: hidden;
}
.data-panel[_ngcontent-ng-c3081633206]   .ranking-list[_ngcontent-ng-c3081633206]   .ranking-item[_ngcontent-ng-c3081633206]   .bar-fill[_ngcontent-ng-c3081633206] {
  height: 100%;
  border-radius: 999px;
  transition: width 0.5s ease-in-out;
}
.data-panel[_ngcontent-ng-c3081633206]   .ranking-list[_ngcontent-ng-c3081633206]   .ranking-item[_ngcontent-ng-c3081633206]   .bar-fill.bar-lima[_ngcontent-ng-c3081633206] {
  background: var(--lima);
}
.data-panel[_ngcontent-ng-c3081633206]   .ranking-list[_ngcontent-ng-c3081633206]   .ranking-item[_ngcontent-ng-c3081633206]   .bar-fill.bar-safra[_ngcontent-ng-c3081633206] {
  background: var(--safra-light);
}
.data-panel[_ngcontent-ng-c3081633206]   .ranking-list[_ngcontent-ng-c3081633206]   .ranking-item[_ngcontent-ng-c3081633206]   .bar-fill.bar-ambar[_ngcontent-ng-c3081633206] {
  background: var(--ambar-light);
}
.data-panel[_ngcontent-ng-c3081633206]   .ranking-list[_ngcontent-ng-c3081633206]   .ranking-item[_ngcontent-ng-c3081633206]   .bar-fill.bar-satelite[_ngcontent-ng-c3081633206] {
  background: var(--satelite-light);
}
.data-panel[_ngcontent-ng-c3081633206]   .ranking-list[_ngcontent-ng-c3081633206]   .ranking-item[_ngcontent-ng-c3081633206]   .bar-fill.bar-vermelho[_ngcontent-ng-c3081633206] {
  background: #ef4444;
}
.data-panel[_ngcontent-ng-c3081633206]   .panel-footnote[_ngcontent-ng-c3081633206] {
  margin-top: 28px;
  padding-top: 16px;
  border-top: 1px solid var(--white-08);
  font-size: 0.725rem;
  color: var(--white-40);
}
.animated-fade[_ngcontent-ng-c3081633206] {
  animation: _ngcontent-ng-c3081633206_fadeIn 0.35s ease-in-out;
}
@keyframes _ngcontent-ng-c3081633206_fadeIn {
  from {
    opacity: 0.2;
    transform: translateY(3px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mapa-hex-grid[_ngcontent-ng-c3081633206] {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 40px;
  align-items: center;
}
@media (max-width: 1024px) {
  .mapa-hex-grid[_ngcontent-ng-c3081633206] {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}
.mapa-hex-grid[_ngcontent-ng-c3081633206]   .mapa-info[_ngcontent-ng-c3081633206]   .section-title[_ngcontent-ng-c3081633206] {
  font-family: var(--font-display);
  font-size: 2.2rem;
  font-weight: 700;
  color: var(--white);
  line-height: 1.15;
  margin-bottom: 16px;
}
@media (max-width: 1024px) {
  .mapa-hex-grid[_ngcontent-ng-c3081633206]   .mapa-info[_ngcontent-ng-c3081633206]   .section-title[_ngcontent-ng-c3081633206] {
    font-size: 1.6rem;
  }
}
.mapa-hex-grid[_ngcontent-ng-c3081633206]   .mapa-info[_ngcontent-ng-c3081633206]   .section-desc[_ngcontent-ng-c3081633206] {
  font-size: 0.95rem;
  color: var(--white-60);
  line-height: 1.6;
  margin-bottom: 24px;
}
.mapa-hex-grid[_ngcontent-ng-c3081633206]   .mapa-indicators[_ngcontent-ng-c3081633206] {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 28px;
}
.mapa-hex-grid[_ngcontent-ng-c3081633206]   .mapa-indicators[_ngcontent-ng-c3081633206]   .indicator-item[_ngcontent-ng-c3081633206] {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  font-family: var(--font-mono);
  color: var(--white-80);
}
.mapa-hex-grid[_ngcontent-ng-c3081633206]   .mapa-indicators[_ngcontent-ng-c3081633206]   .indicator-item[_ngcontent-ng-c3081633206]   .dot[_ngcontent-ng-c3081633206] {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.mapa-hex-grid[_ngcontent-ng-c3081633206]   .mapa-indicators[_ngcontent-ng-c3081633206]   .indicator-item[_ngcontent-ng-c3081633206]   .dot.green[_ngcontent-ng-c3081633206] {
  background: var(--lima);
  box-shadow: 0 0 8px rgba(163, 230, 53, 0.6);
}
.mapa-hex-grid[_ngcontent-ng-c3081633206]   .mapa-indicators[_ngcontent-ng-c3081633206]   .indicator-item[_ngcontent-ng-c3081633206]   .dot.green-light[_ngcontent-ng-c3081633206] {
  background: var(--safra-light);
  box-shadow: 0 0 8px rgba(18, 183, 106, 0.6);
}
.mapa-hex-grid[_ngcontent-ng-c3081633206]   .mapa-indicators[_ngcontent-ng-c3081633206]   .indicator-item[_ngcontent-ng-c3081633206]   .dot.cyan[_ngcontent-ng-c3081633206] {
  background: var(--satelite-light);
  box-shadow: 0 0 8px rgba(34, 211, 238, 0.6);
}
.mapa-hex-grid[_ngcontent-ng-c3081633206]   .action-link[_ngcontent-ng-c3081633206] {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--lima);
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: gap 0.2s ease;
}
.mapa-hex-grid[_ngcontent-ng-c3081633206]   .action-link[_ngcontent-ng-c3081633206]:hover {
  gap: 12px;
  color: var(--lima-light);
}
.mapa-hex-grid[_ngcontent-ng-c3081633206]   .action-link[_ngcontent-ng-c3081633206]   mat-icon[_ngcontent-ng-c3081633206] {
  font-size: 18px;
  width: 18px;
  height: 18px;
}
.mapa-hex-grid[_ngcontent-ng-c3081633206]   .mapa-preview-card[_ngcontent-ng-c3081633206] {
  background: var(--carbon-2);
  border: 1px solid var(--white-12);
  border-radius: 16px;
  padding: 12px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
  transition: border-color 0.3s ease, transform 0.3s ease;
}
.mapa-hex-grid[_ngcontent-ng-c3081633206]   .mapa-preview-card[_ngcontent-ng-c3081633206]:hover {
  border-color: rgba(163, 230, 53, 0.35);
  transform: translateY(-2px);
}
.mapa-hex-grid[_ngcontent-ng-c3081633206]   .mapa-preview-card[_ngcontent-ng-c3081633206]   .mapa-img-wrapper[_ngcontent-ng-c3081633206] {
  position: relative;
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  background: var(--night);
  display: flex;
}
.mapa-hex-grid[_ngcontent-ng-c3081633206]   .mapa-preview-card[_ngcontent-ng-c3081633206]   .mapa-img-wrapper[_ngcontent-ng-c3081633206]   .hex-badge[_ngcontent-ng-c3081633206] {
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(6, 18, 14, 0.75);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(163, 230, 53, 0.4);
  color: var(--lima);
  font-family: var(--font-mono);
  font-size: 0.65rem;
  font-weight: 700;
  padding: 5px 12px;
  border-radius: 999px;
  letter-spacing: 1px;
}
.mapa-hex-grid[_ngcontent-ng-c3081633206]   .mapa-preview-card[_ngcontent-ng-c3081633206]   .mapa-img-wrapper[_ngcontent-ng-c3081633206]   .hex-badge[_ngcontent-ng-c3081633206]   .badge-dot[_ngcontent-ng-c3081633206] {
  width: 6px;
  height: 6px;
  background-color: var(--lima);
  border-radius: 50%;
  box-shadow: 0 0 6px var(--lima);
}
.mapa-hex-grid[_ngcontent-ng-c3081633206]   .mapa-preview-card[_ngcontent-ng-c3081633206]   .mapa-img-wrapper[_ngcontent-ng-c3081633206]   .mapa-img[_ngcontent-ng-c3081633206] {
  width: 100%;
  height: auto;
  min-height: 280px;
  max-height: 380px;
  object-fit: cover;
  object-position: center;
  display: block;
  transition: transform 0.5s ease;
}
.mapa-hex-grid[_ngcontent-ng-c3081633206]   .mapa-preview-card[_ngcontent-ng-c3081633206]   .mapa-img-wrapper[_ngcontent-ng-c3081633206]   .img-gradient-overlay[_ngcontent-ng-c3081633206] {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(
      180deg,
      rgba(6, 18, 14, 0.3) 0%,
      transparent 40%,
      rgba(6, 18, 14, 0.4) 100%);
}
/*# sourceMappingURL=/app/saida-plataforma.component.css.map */</style><style ng-app-id="ng">@charset "UTF-8";



[_nghost-ng-c2477660294] {
  display: block;
  width: 100%;
}
.modelos-wrapper[_ngcontent-ng-c2477660294] {
  position: relative;
  width: 100%;
  overflow: hidden;
  background-color: var(--night);
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.03) 1px,
      transparent 1px);
  background-size: 48px 48px;
  padding: 80px 24px;
}
@media (max-width: 1024px) {
  .modelos-wrapper[_ngcontent-ng-c2477660294] {
    padding: 40px 16px;
  }
}
.bg-glow[_ngcontent-ng-c2477660294] {
  position: absolute;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  pointer-events: none;
  filter: blur(120px);
  opacity: 0.12;
}
.bg-glow.top-right[_ngcontent-ng-c2477660294] {
  top: -100px;
  right: -100px;
  background:
    radial-gradient(
      circle,
      var(--lima) 0%,
      transparent 70%);
}
.bg-glow.bottom-left[_ngcontent-ng-c2477660294] {
  bottom: -100px;
  left: -100px;
  background:
    radial-gradient(
      circle,
      var(--satelite-light) 0%,
      transparent 70%);
}
.section-container[_ngcontent-ng-c2477660294] {
  position: relative;
  z-index: 2;
  max-width: 1280px;
  margin: 0 auto;
}
.badge-row[_ngcontent-ng-c2477660294] {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}
.badge-row[_ngcontent-ng-c2477660294]   .step-num[_ngcontent-ng-c2477660294] {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--safra-light);
  font-weight: 700;
}
.badge-row[_ngcontent-ng-c2477660294]   .line-divider[_ngcontent-ng-c2477660294] {
  height: 1px;
  background: var(--white-12);
  width: 24px;
}
.badge-row[_ngcontent-ng-c2477660294]   .line-divider.flex-1[_ngcontent-ng-c2477660294] {
  flex: 1;
}
.badge-row[_ngcontent-ng-c2477660294]   .badge-tag[_ngcontent-ng-c2477660294] {
  border: 1px solid rgba(163, 230, 53, 0.35);
  background: rgba(163, 230, 53, 0.08);
  color: var(--lima);
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 0.65rem;
  font-family: var(--font-mono);
  letter-spacing: 1.5px;
  font-weight: 700;
}
.header-split[_ngcontent-ng-c2477660294] {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 40px;
  margin-bottom: 40px;
}
@media (max-width: 1024px) {
  .header-split[_ngcontent-ng-c2477660294] {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
.header-split[_ngcontent-ng-c2477660294]   .section-title[_ngcontent-ng-c2477660294] {
  font-family: var(--font-display);
  font-size: 2.2rem;
  font-weight: 700;
  color: var(--white);
  line-height: 1.15;
}
@media (max-width: 1024px) {
  .header-split[_ngcontent-ng-c2477660294]   .section-title[_ngcontent-ng-c2477660294] {
    font-size: 1.6rem;
  }
}
.header-split[_ngcontent-ng-c2477660294]   .section-desc[_ngcontent-ng-c2477660294] {
  font-size: 0.95rem;
  color: var(--white-60);
  line-height: 1.6;
  align-self: center;
}
.modelos-grid[_ngcontent-ng-c2477660294] {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
@media (max-width: 1024px) {
  .modelos-grid[_ngcontent-ng-c2477660294] {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 640px) {
  .modelos-grid[_ngcontent-ng-c2477660294] {
    grid-template-columns: 1fr;
  }
}
.modelo-card[_ngcontent-ng-c2477660294] {
  background: var(--carbon-2);
  border: 1px solid var(--white-12);
  border-radius: 12px;
  padding: 24px;
  display: flex;
  flex-direction: column;
}
.modelo-card[_ngcontent-ng-c2477660294]   .card-head[_ngcontent-ng-c2477660294] {
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
}
.modelo-card[_ngcontent-ng-c2477660294]   .card-num[_ngcontent-ng-c2477660294] {
  font-family: var(--font-mono);
  color: var(--safra-light);
  font-size: 0.75rem;
}
.modelo-card[_ngcontent-ng-c2477660294]   .card-tag[_ngcontent-ng-c2477660294] {
  font-family: var(--font-mono);
  color: var(--white-40);
  font-size: 0.65rem;
}
.modelo-card[_ngcontent-ng-c2477660294]   h4[_ngcontent-ng-c2477660294] {
  font-family: var(--font-display);
  color: var(--white);
  font-size: 1.2rem;
  margin-bottom: 8px;
}
.modelo-card[_ngcontent-ng-c2477660294]   p[_ngcontent-ng-c2477660294] {
  font-size: 0.85rem;
  color: var(--white-60);
  line-height: 1.5;
  margin-bottom: 16px;
}
.modelo-card[_ngcontent-ng-c2477660294]   .card-sub-tag[_ngcontent-ng-c2477660294] {
  margin-top: auto;
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--lima);
}
.bases-section-wrapper[_ngcontent-ng-c2477660294] {
  width: 100%;
  background-color: #f4f8f5;
  background-image:
    linear-gradient(rgba(18, 183, 106, 0.08) 1px, transparent 1px),
    linear-gradient(
      90deg,
      rgba(18, 183, 106, 0.08) 1px,
      transparent 1px);
  background-size: 48px 48px;
  padding: 80px 24px;
  border-top: 1px solid rgba(18, 183, 106, 0.15);
}
@media (max-width: 1024px) {
  .bases-section-wrapper[_ngcontent-ng-c2477660294] {
    padding: 40px 16px;
  }
}
.badge-row.light-theme[_ngcontent-ng-c2477660294]   .step-num[_ngcontent-ng-c2477660294] {
  color: #12b76a;
}
.badge-row.light-theme[_ngcontent-ng-c2477660294]   .line-divider[_ngcontent-ng-c2477660294] {
  background: rgba(18, 183, 106, 0.2);
}
.badge-row.light-theme[_ngcontent-ng-c2477660294]   .badge-tag[_ngcontent-ng-c2477660294] {
  border: 1px solid rgba(18, 183, 106, 0.3);
  background: rgba(18, 183, 106, 0.1);
  color: #0f766e;
}
.header-split.light-theme[_ngcontent-ng-c2477660294]   .section-title[_ngcontent-ng-c2477660294] {
  color: #06120e;
}
.header-split.light-theme[_ngcontent-ng-c2477660294]   .section-desc[_ngcontent-ng-c2477660294] {
  color: #4b5563;
}
.bases-grid[_ngcontent-ng-c2477660294] {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
@media (max-width: 1024px) {
  .bases-grid[_ngcontent-ng-c2477660294] {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 640px) {
  .bases-grid[_ngcontent-ng-c2477660294] {
    grid-template-columns: 1fr;
  }
}
.base-card-light[_ngcontent-ng-c2477660294] {
  background: #ffffff;
  border: 1px solid rgba(18, 183, 106, 0.15);
  border-radius: 12px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 12px rgba(6, 18, 14, 0.03);
  transition: all 0.2s ease;
}
.base-card-light[_ngcontent-ng-c2477660294]:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(6, 18, 14, 0.08);
  border-color: rgba(18, 183, 106, 0.35);
}
.base-card-light[_ngcontent-ng-c2477660294]   .base-top[_ngcontent-ng-c2477660294] {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 12px;
}
.base-card-light[_ngcontent-ng-c2477660294]   .base-top[_ngcontent-ng-c2477660294]   h5[_ngcontent-ng-c2477660294] {
  font-family: var(--font-display);
  color: #06120e;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.3;
}
.base-card-light[_ngcontent-ng-c2477660294]   .base-top[_ngcontent-ng-c2477660294]   .cat-tag[_ngcontent-ng-c2477660294] {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  padding: 3px 8px;
  border-radius: 999px;
  font-weight: 700;
  letter-spacing: 0.5px;
  white-space: nowrap;
}
.base-card-light[_ngcontent-ng-c2477660294]   .base-top[_ngcontent-ng-c2477660294]   .cat-tag.green[_ngcontent-ng-c2477660294] {
  background: #e6f4ea;
  color: #137333;
  border: 1px solid rgba(19, 115, 51, 0.2);
}
.base-card-light[_ngcontent-ng-c2477660294]   .base-top[_ngcontent-ng-c2477660294]   .cat-tag.blue[_ngcontent-ng-c2477660294] {
  background: #e0f2fe;
  color: #0369a1;
  border: 1px solid rgba(3, 105, 161, 0.2);
}
.base-card-light[_ngcontent-ng-c2477660294]   p[_ngcontent-ng-c2477660294] {
  font-size: 0.85rem;
  color: #52525b;
  line-height: 1.5;
  margin-bottom: 16px;
}
.base-card-light[_ngcontent-ng-c2477660294]   .source-tag[_ngcontent-ng-c2477660294] {
  margin-top: auto;
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: #9ca3af;
  letter-spacing: 0.5px;
}
/*# sourceMappingURL=/app/modelos-camadas.component.css.map */</style><style ng-app-id="ng">@charset "UTF-8";



[_nghost-ng-c2951014348] {
  display: block;
  width: 100%;
}
.evidencias-wrapper[_ngcontent-ng-c2951014348] {
  width: 100%;
  background:
    linear-gradient(
      180deg,
      var(--night) 0%,
      #030a07 100%);
  padding: 80px 24px 40px 24px;
}
@media (max-width: 1024px) {
  .evidencias-wrapper[_ngcontent-ng-c2951014348] {
    padding: 40px 16px 24px 16px;
  }
}
.section-container[_ngcontent-ng-c2951014348] {
  max-width: 1280px;
  margin: 0 auto;
}
.mt-80[_ngcontent-ng-c2951014348] {
  margin-top: 80px;
}
.mb-80[_ngcontent-ng-c2951014348] {
  margin-bottom: 80px;
}
.mt-16[_ngcontent-ng-c2951014348] {
  margin-top: 16px;
}
.badge-row[_ngcontent-ng-c2951014348] {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}
.badge-row[_ngcontent-ng-c2951014348]   .step-num[_ngcontent-ng-c2951014348] {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--safra-light);
  font-weight: 700;
}
.badge-row[_ngcontent-ng-c2951014348]   .line-divider[_ngcontent-ng-c2951014348] {
  height: 1px;
  background: var(--white-12);
  width: 24px;
}
.badge-row[_ngcontent-ng-c2951014348]   .line-divider.flex-1[_ngcontent-ng-c2951014348] {
  flex: 1;
}
.badge-row[_ngcontent-ng-c2951014348]   .badge-tag[_ngcontent-ng-c2951014348] {
  border: 1px solid rgba(163, 230, 53, 0.35);
  background: rgba(163, 230, 53, 0.08);
  color: var(--lima);
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 0.65rem;
  font-family: var(--font-mono);
  letter-spacing: 1.5px;
  font-weight: 700;
}
.header-split[_ngcontent-ng-c2951014348] {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 40px;
  margin-bottom: 40px;
}
@media (max-width: 1024px) {
  .header-split[_ngcontent-ng-c2951014348] {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
.header-split[_ngcontent-ng-c2951014348]   .section-title[_ngcontent-ng-c2951014348] {
  font-family: var(--font-display);
  font-size: 2.2rem;
  font-weight: 700;
  color: var(--white);
  line-height: 1.15;
}
.header-split[_ngcontent-ng-c2951014348]   .section-desc[_ngcontent-ng-c2951014348] {
  font-size: 0.95rem;
  color: var(--white-60);
  line-height: 1.6;
  align-self: center;
}
.satelite-banner-card[_ngcontent-ng-c2951014348] {
  background: var(--carbon-2);
  border: 1px solid var(--white-12);
  border-radius: 16px;
  padding: 32px;
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 32px;
  align-items: center;
}
@media (max-width: 1024px) {
  .satelite-banner-card[_ngcontent-ng-c2951014348] {
    grid-template-columns: 1fr;
  }
}
.satelite-banner-card[_ngcontent-ng-c2951014348]   .card-cat[_ngcontent-ng-c2951014348] {
  font-family: var(--font-mono);
  color: var(--safra-light);
  font-size: 0.7rem;
  letter-spacing: 1px;
}
.satelite-banner-card[_ngcontent-ng-c2951014348]   h3[_ngcontent-ng-c2951014348] {
  font-family: var(--font-display);
  color: var(--white);
  font-size: 1.6rem;
  margin: 12px 0;
}
.satelite-banner-card[_ngcontent-ng-c2951014348]   p[_ngcontent-ng-c2951014348] {
  color: var(--white-60);
  font-size: 0.9rem;
  line-height: 1.6;
}
.satelite-banner-card[_ngcontent-ng-c2951014348]   .satelite-img-wrapper[_ngcontent-ng-c2951014348] {
  border-radius: 12px;
  overflow: hidden;
  max-height: 220px;
}
.satelite-banner-card[_ngcontent-ng-c2951014348]   .satelite-img-wrapper[_ngcontent-ng-c2951014348]   .img-satelite[_ngcontent-ng-c2951014348] {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.evidencias-grid[_ngcontent-ng-c2951014348] {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
@media (max-width: 1024px) {
  .evidencias-grid[_ngcontent-ng-c2951014348] {
    grid-template-columns: 1fr;
  }
}
.evidencia-card[_ngcontent-ng-c2951014348] {
  background: var(--carbon-2);
  border: 1px solid var(--white-12);
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease, border-color 0.3s ease;
}
.evidencia-card[_ngcontent-ng-c2951014348]:hover {
  transform: translateY(-4px);
  border-color: rgba(163, 230, 53, 0.4);
}
.evidencia-card[_ngcontent-ng-c2951014348]   .card-image-box[_ngcontent-ng-c2951014348] {
  width: 100%;
  height: 180px;
  overflow: hidden;
}
.evidencia-card[_ngcontent-ng-c2951014348]   .card-image-box[_ngcontent-ng-c2951014348]   img[_ngcontent-ng-c2951014348] {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}
.evidencia-card[_ngcontent-ng-c2951014348]:hover   .card-image-box[_ngcontent-ng-c2951014348]   img[_ngcontent-ng-c2951014348] {
  transform: scale(1.05);
}
.evidencia-card[_ngcontent-ng-c2951014348]   .card-body[_ngcontent-ng-c2951014348] {
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.evidencia-card[_ngcontent-ng-c2951014348]   .card-body[_ngcontent-ng-c2951014348]   .card-cat[_ngcontent-ng-c2951014348] {
  font-family: var(--font-mono);
  color: var(--safra-light);
  font-size: 0.65rem;
  letter-spacing: 1px;
}
.evidencia-card[_ngcontent-ng-c2951014348]   .card-body[_ngcontent-ng-c2951014348]   h4[_ngcontent-ng-c2951014348] {
  font-family: var(--font-display);
  color: var(--white);
  font-size: 1.25rem;
  margin: 10px 0;
}
.evidencia-card[_ngcontent-ng-c2951014348]   .card-body[_ngcontent-ng-c2951014348]   p[_ngcontent-ng-c2951014348] {
  font-size: 0.875rem;
  color: var(--white-60);
  line-height: 1.55;
  margin-bottom: 20px;
}
.evidencia-card[_ngcontent-ng-c2951014348]   .card-body[_ngcontent-ng-c2951014348]   .link-more[_ngcontent-ng-c2951014348] {
  margin-top: auto;
  color: var(--lima);
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.evidencia-card[_ngcontent-ng-c2951014348]   .card-body[_ngcontent-ng-c2951014348]   .link-more[_ngcontent-ng-c2951014348]   mat-icon[_ngcontent-ng-c2951014348] {
  font-size: 16px;
  width: 16px;
  height: 16px;
}
.jornada-wrapper[_ngcontent-ng-c2951014348]   .jornada-grid[_ngcontent-ng-c2951014348] {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
}
@media (max-width: 1024px) {
  .jornada-wrapper[_ngcontent-ng-c2951014348]   .jornada-grid[_ngcontent-ng-c2951014348] {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
.jornada-wrapper[_ngcontent-ng-c2951014348]   .section-sub[_ngcontent-ng-c2951014348] {
  font-family: var(--font-mono);
  color: var(--lima);
  font-size: 0.7rem;
  letter-spacing: 1.5px;
  font-weight: 700;
}
.jornada-wrapper[_ngcontent-ng-c2951014348]   .section-title[_ngcontent-ng-c2951014348] {
  font-family: var(--font-display);
  font-size: 2rem;
  color: var(--white);
  margin: 12px 0 16px 0;
  line-height: 1.2;
}
.jornada-wrapper[_ngcontent-ng-c2951014348]   .section-desc[_ngcontent-ng-c2951014348] {
  color: var(--white-60);
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 32px;
}
.jornada-wrapper[_ngcontent-ng-c2951014348]   .steps-list[_ngcontent-ng-c2951014348] {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.jornada-wrapper[_ngcontent-ng-c2951014348]   .steps-list[_ngcontent-ng-c2951014348]   .step-box[_ngcontent-ng-c2951014348] {
  display: flex;
  gap: 16px;
}
.jornada-wrapper[_ngcontent-ng-c2951014348]   .steps-list[_ngcontent-ng-c2951014348]   .step-box[_ngcontent-ng-c2951014348]   .step-code[_ngcontent-ng-c2951014348] {
  font-family: var(--font-mono);
  color: var(--safra-light);
  font-weight: 700;
  font-size: 0.9rem;
  background: rgba(18, 183, 106, 0.1);
  border: 1px solid rgba(18, 183, 106, 0.2);
  width: 32px;
  height: 32px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.jornada-wrapper[_ngcontent-ng-c2951014348]   .steps-list[_ngcontent-ng-c2951014348]   .step-box[_ngcontent-ng-c2951014348]   h5[_ngcontent-ng-c2951014348] {
  font-family: var(--font-display);
  color: var(--white);
  font-size: 0.95rem;
  margin-bottom: 4px;
}
.jornada-wrapper[_ngcontent-ng-c2951014348]   .steps-list[_ngcontent-ng-c2951014348]   .step-box[_ngcontent-ng-c2951014348]   p[_ngcontent-ng-c2951014348] {
  color: var(--white-60);
  font-size: 0.8rem;
  line-height: 1.4;
}
.jornada-wrapper[_ngcontent-ng-c2951014348]   .app-mockup-card[_ngcontent-ng-c2951014348] {
  background: var(--carbon-2);
  border: 1px solid var(--white-12);
  border-radius: 20px;
  padding: 16px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
}
.jornada-wrapper[_ngcontent-ng-c2951014348]   .app-mockup-card[_ngcontent-ng-c2951014348]   .img-app[_ngcontent-ng-c2951014348] {
  width: 100%;
  height: auto;
  border-radius: 12px;
  display: block;
}
.cta-banner[_ngcontent-ng-c2951014348] {
  background:
    linear-gradient(
      135deg,
      rgba(13, 31, 24, 0.95),
      rgba(6, 18, 14, 0.98));
  border: 1px solid rgba(163, 230, 53, 0.35);
  border-radius: 16px;
  padding: 48px 24px;
  text-align: center;
}
.cta-banner[_ngcontent-ng-c2951014348]   .banner-badge[_ngcontent-ng-c2951014348] {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--lima);
  letter-spacing: 1.5px;
}
.cta-banner[_ngcontent-ng-c2951014348]   h2[_ngcontent-ng-c2951014348] {
  font-family: var(--font-display);
  font-size: 2.2rem;
  color: var(--white);
  margin: 16px 0;
}
.cta-banner[_ngcontent-ng-c2951014348]   p[_ngcontent-ng-c2951014348] {
  max-width: 640px;
  margin: 0 auto 32px auto;
  color: var(--white-70);
  font-size: 0.95rem;
  line-height: 1.6;
}
.cta-banner[_ngcontent-ng-c2951014348]   .btn-row[_ngcontent-ng-c2951014348] {
  display: flex;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
}
.cta-banner[_ngcontent-ng-c2951014348]   .btn-row[_ngcontent-ng-c2951014348]   button[_ngcontent-ng-c2951014348] {
  border-radius: 8px;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  padding: 12px 24px;
}
.cta-banner[_ngcontent-ng-c2951014348]   .btn-row[_ngcontent-ng-c2951014348]   .btn-primary[_ngcontent-ng-c2951014348] {
  background: var(--lima);
  color: #06120e;
  font-weight: 700;
}
.cta-banner[_ngcontent-ng-c2951014348]   .btn-row[_ngcontent-ng-c2951014348]   .btn-secondary[_ngcontent-ng-c2951014348] {
  border: 1px solid var(--white-20);
  color: var(--white);
}
.footer-container[_ngcontent-ng-c2951014348] {
  border-top: 1px solid var(--white-10);
  padding-top: 48px;
}
.footer-container[_ngcontent-ng-c2951014348]   .footer-grid[_ngcontent-ng-c2951014348] {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 32px;
}
@media (max-width: 1024px) {
  .footer-container[_ngcontent-ng-c2951014348]   .footer-grid[_ngcontent-ng-c2951014348] {
    grid-template-columns: 1fr;
  }
}
.footer-container[_ngcontent-ng-c2951014348]   .footer-brand[_ngcontent-ng-c2951014348]   h3[_ngcontent-ng-c2951014348] {
  font-family: var(--font-display);
  color: var(--white);
  font-size: 1.4rem;
  margin-bottom: 12px;
}
.footer-container[_ngcontent-ng-c2951014348]   .footer-brand[_ngcontent-ng-c2951014348]   p[_ngcontent-ng-c2951014348] {
  color: var(--white-60);
  font-size: 0.85rem;
  line-height: 1.5;
  margin-bottom: 12px;
}
.footer-container[_ngcontent-ng-c2951014348]   .footer-brand[_ngcontent-ng-c2951014348]   .legal-code[_ngcontent-ng-c2951014348] {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--white-40);
}
.footer-container[_ngcontent-ng-c2951014348]   .footer-col[_ngcontent-ng-c2951014348] {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.footer-container[_ngcontent-ng-c2951014348]   .footer-col[_ngcontent-ng-c2951014348]   h6[_ngcontent-ng-c2951014348] {
  color: var(--lima);
  font-family: var(--font-mono);
  font-size: 0.75rem;
}
.footer-container[_ngcontent-ng-c2951014348]   .footer-col[_ngcontent-ng-c2951014348]   a[_ngcontent-ng-c2951014348] {
  color: var(--white-60);
  text-decoration: none;
  font-size: 0.85rem;
}
.footer-container[_ngcontent-ng-c2951014348]   .footer-col[_ngcontent-ng-c2951014348]   a[_ngcontent-ng-c2951014348]:hover {
  color: var(--white);
}
.footer-container[_ngcontent-ng-c2951014348]   .footer-bottom[_ngcontent-ng-c2951014348] {
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid var(--white-08);
  display: flex;
  justify-content: space-between;
  color: var(--white-40);
  font-size: 0.75rem;
}
@media (max-width: 600px) {
  .footer-container[_ngcontent-ng-c2951014348]   .footer-bottom[_ngcontent-ng-c2951014348] {
    flex-direction: column;
    gap: 12px;
  }
}
.footer-container[_ngcontent-ng-c2951014348]   .footer-bottom[_ngcontent-ng-c2951014348]   .footer-links[_ngcontent-ng-c2951014348] {
  display: flex;
  gap: 16px;
}
.footer-container[_ngcontent-ng-c2951014348]   .footer-bottom[_ngcontent-ng-c2951014348]   .footer-links[_ngcontent-ng-c2951014348]   a[_ngcontent-ng-c2951014348] {
  color: var(--white-40);
  text-decoration: none;
}
/*# sourceMappingURL=/app/evidencias-faq.component.css.map */</style><style ng-app-id="ng">.mat-expansion-panel{box-sizing:content-box;display:block;margin:0;overflow:hidden;position:relative;background:var(--mat-expansion-container-background-color, var(--mat-sys-surface));color:var(--mat-expansion-container-text-color, var(--mat-sys-on-surface));border-radius:var(--mat-expansion-container-shape, 12px)}.mat-expansion-panel.mat-expansion-panel-animations-enabled{transition:margin 225ms cubic-bezier(0.4, 0, 0.2, 1),box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1)}.mat-expansion-panel:not([class*=mat-elevation-z]){box-shadow:var(--mat-expansion-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12))}.mat-accordion .mat-expansion-panel:not(.mat-expanded),.mat-accordion .mat-expansion-panel:not(.mat-expansion-panel-spacing){border-radius:0}.mat-accordion .mat-expansion-panel:first-of-type{border-top-right-radius:var(--mat-expansion-container-shape, 12px);border-top-left-radius:var(--mat-expansion-container-shape, 12px)}.mat-accordion .mat-expansion-panel:last-of-type{border-bottom-right-radius:var(--mat-expansion-container-shape, 12px);border-bottom-left-radius:var(--mat-expansion-container-shape, 12px)}@media(forced-colors: active){.mat-expansion-panel{outline:solid 1px}}.mat-expansion-panel-content-wrapper{display:grid;grid-template-rows:0fr;grid-template-columns:100%}.mat-expansion-panel-animations-enabled .mat-expansion-panel-content-wrapper{transition:grid-template-rows 225ms cubic-bezier(0.4, 0, 0.2, 1)}.mat-expansion-panel.mat-expanded>.mat-expansion-panel-content-wrapper{grid-template-rows:1fr}@supports not (grid-template-rows: 0fr){.mat-expansion-panel-content-wrapper{height:0}.mat-expansion-panel.mat-expanded>.mat-expansion-panel-content-wrapper{height:auto}}.mat-expansion-panel-content{display:flex;flex-direction:column;overflow:visible;min-height:0;visibility:hidden;font-family:var(--mat-expansion-container-text-font, var(--mat-sys-body-large-font));font-size:var(--mat-expansion-container-text-size, var(--mat-sys-body-large-size));font-weight:var(--mat-expansion-container-text-weight, var(--mat-sys-body-large-weight));line-height:var(--mat-expansion-container-text-line-height, var(--mat-sys-body-large-line-height));letter-spacing:var(--mat-expansion-container-text-tracking, var(--mat-sys-body-large-tracking))}.mat-expansion-panel-animations-enabled .mat-expansion-panel-content{transition:visibility 190ms linear}.mat-expansion-panel.mat-expanded>.mat-expansion-panel-content-wrapper>.mat-expansion-panel-content{visibility:visible}.mat-expansion-panel-body{padding:0 24px 16px}.mat-expansion-panel-spacing{margin:16px 0}.mat-accordion>.mat-expansion-panel-spacing:first-child,.mat-accordion>*:first-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing{margin-top:0}.mat-accordion>.mat-expansion-panel-spacing:last-child,.mat-accordion>*:last-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing{margin-bottom:0}.mat-action-row{border-top-style:solid;border-top-width:1px;display:flex;flex-direction:row;justify-content:flex-end;padding:16px 8px 16px 24px;border-top-color:var(--mat-expansion-actions-divider-color, var(--mat-sys-outline))}.mat-action-row .mat-button-base,.mat-action-row .mat-mdc-button-base{margin-left:8px}[dir=rtl] .mat-action-row .mat-button-base,[dir=rtl] .mat-action-row .mat-mdc-button-base{margin-left:0;margin-right:8px}
</style><style ng-app-id="ng">.mat-expansion-panel-header{display:flex;flex-direction:row;align-items:center;padding:0 24px;border-radius:inherit;height:var(--mat-expansion-header-collapsed-state-height, 48px);font-family:var(--mat-expansion-header-text-font, var(--mat-sys-title-medium-font));font-size:var(--mat-expansion-header-text-size, var(--mat-sys-title-medium-size));font-weight:var(--mat-expansion-header-text-weight, var(--mat-sys-title-medium-weight));line-height:var(--mat-expansion-header-text-line-height, var(--mat-sys-title-medium-line-height));letter-spacing:var(--mat-expansion-header-text-tracking, var(--mat-sys-title-medium-tracking))}.mat-expansion-panel-animations-enabled .mat-expansion-panel-header{transition:height 225ms cubic-bezier(0.4, 0, 0.2, 1)}.mat-expansion-panel-header::before{border-radius:inherit}.mat-expansion-panel-header.mat-expanded{height:var(--mat-expansion-header-expanded-state-height, 64px)}.mat-expansion-panel-header[aria-disabled=true]{color:var(--mat-expansion-header-disabled-state-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent))}.mat-expansion-panel-header:not([aria-disabled=true]){cursor:pointer}.mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover{background:var(--mat-expansion-header-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent))}@media(hover: none){.mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover{background:var(--mat-expansion-container-background-color, var(--mat-sys-surface))}}.mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-keyboard-focused,.mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-program-focused{background:var(--mat-expansion-header-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent))}.mat-expansion-panel-header._mat-animation-noopable{transition:none}.mat-expansion-panel-header:focus,.mat-expansion-panel-header:hover{outline:none}.mat-expansion-panel-header.mat-expanded:focus,.mat-expansion-panel-header.mat-expanded:hover{background:inherit}.mat-expansion-panel-header.mat-expansion-toggle-indicator-before{flex-direction:row-reverse}.mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator{margin:0 16px 0 0}[dir=rtl] .mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator{margin:0 0 0 16px}.mat-content{display:flex;flex:1;flex-direction:row;overflow:hidden}.mat-content.mat-content-hide-toggle{margin-right:8px}[dir=rtl] .mat-content.mat-content-hide-toggle{margin-right:0;margin-left:8px}.mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle{margin-left:24px;margin-right:0}[dir=rtl] .mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle{margin-right:24px;margin-left:0}.mat-expansion-panel-header-title{color:var(--mat-expansion-header-text-color, var(--mat-sys-on-surface))}.mat-expansion-panel-header-title,.mat-expansion-panel-header-description{display:flex;flex-grow:1;flex-basis:0;margin-right:16px;align-items:center}[dir=rtl] .mat-expansion-panel-header-title,[dir=rtl] .mat-expansion-panel-header-description{margin-right:0;margin-left:16px}.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-title,.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-description{color:inherit}.mat-expansion-panel-header-description{flex-grow:2;color:var(--mat-expansion-header-description-color, var(--mat-sys-on-surface-variant))}.mat-expansion-panel-animations-enabled .mat-expansion-indicator{transition:transform 225ms cubic-bezier(0.4, 0, 0.2, 1)}.mat-expansion-panel-header.mat-expanded .mat-expansion-indicator{transform:rotate(180deg)}.mat-expansion-indicator::after{border-style:solid;border-width:0 2px 2px 0;content:"";padding:3px;transform:rotate(45deg);vertical-align:middle;color:var(--mat-expansion-header-indicator-color, var(--mat-sys-on-surface-variant));display:var(--mat-expansion-legacy-header-indicator-display, none)}.mat-expansion-indicator svg{width:24px;height:24px;margin:0 -8px;vertical-align:middle;fill:var(--mat-expansion-header-indicator-color, var(--mat-sys-on-surface-variant));display:var(--mat-expansion-header-indicator-display, inline-block)}@media(forced-colors: active){.mat-expansion-panel-content{border-top:1px solid;border-top-left-radius:0;border-top-right-radius:0}}
</style></head>
<body><!--nghm--><script type="text/javascript" id="ng-event-dispatch-contract">(()=>{function p(t,n,r,o,e,i,f,m){return{eventType:t,event:n,targetElement:r,eic:o,timeStamp:e,eia:i,eirp:f,eiack:m}}function u(t){let n=[],r=e=>{n.push(e)};return{c:t,q:n,et:[],etc:[],d:r,h:e=>{r(p(e.type,e,e.target,t,Date.now()))}}}function s(t,n,r){for(let o=0;o<n.length;o++){let e=n[o];(r?t.etc:t.et).push(e),t.c.addEventListener(e,t.h,r)}}function c(t,n,r,o,e=window){let i=u(t);e._ejsas||(e._ejsas={}),e._ejsas[n]=i,s(i,r),s(i,o,!0)}window.__jsaction_bootstrap=c;})();
</script><script>window.__jsaction_bootstrap(document.body,"ng",["click","mousedown","keydown"],[]);</script>
  <app-root ng-version="20.3.21" ngh="1" ng-server-context="ssg"><app-loading _nghost-ng-c1104749291="" ngh="0"><!--container--></app-loading><layout-app _nghost-ng-c3193617614="" ngh="12"><!--container--><div _ngcontent-ng-c3193617614="" class="page-body"><main _ngcontent-ng-c3193617614="" class="main-content"><router-outlet _ngcontent-ng-c3193617614=""></router-outlet><app-home _nghost-ng-c3857574837="" ngh="11"><div _ngcontent-ng-c3857574837="" class="home-container"><home-publico _ngcontent-ng-c3857574837="" _nghost-ng-c3464918079="" ngh="10"><mat-toolbar _ngcontent-ng-c3464918079="" class="mat-toolbar mat-header header mat-toolbar-single-row" ngh="1"><div _ngcontent-ng-c3464918079="" class="logo-wrapper"><img _ngcontent-ng-c3464918079="" alt="Logo AgroProdes" class="logo-img" src="/app/images/logo.png"><span _ngcontent-ng-c3464918079="" class="logo-text">AgroProdes</span></div><nav _ngcontent-ng-c3464918079="" class="nav-menu desktop-only"><a _ngcontent-ng-c3464918079="" href="#" class="nav-link">A Plataforma</a><a _ngcontent-ng-c3464918079="" class="mat-mdc-menu-trigger nav-link active" aria-haspopup="menu" aria-expanded="false" jsaction="click:;mousedown:;keydown:;"> Soluções <mat-icon _ngcontent-ng-c3464918079="" role="img" class="mat-icon notranslate arrow-icon material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">keyboard_arrow_down</mat-icon></a><!--container--><mat-menu _ngcontent-ng-c3464918079="" panelclass="custom-dropdown-panel" xposition="after" ngh="2"><!--container--></mat-menu><a _ngcontent-ng-c3464918079="" href="#" class="nav-link">Tecnologia</a><a _ngcontent-ng-c3464918079="" class="mat-mdc-menu-trigger nav-link" aria-haspopup="menu" aria-expanded="false" jsaction="click:;mousedown:;keydown:;"> Conformidade <mat-icon _ngcontent-ng-c3464918079="" role="img" class="mat-icon notranslate arrow-icon material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">keyboard_arrow_down</mat-icon></a><!--container--><mat-menu _ngcontent-ng-c3464918079="" panelclass="custom-dropdown-panel" xposition="after" ngh="2"><!--container--></mat-menu><a _ngcontent-ng-c3464918079="" class="mat-mdc-menu-trigger nav-link" aria-haspopup="menu" aria-expanded="false" jsaction="click:;mousedown:;keydown:;"> Para Quem <mat-icon _ngcontent-ng-c3464918079="" role="img" class="mat-icon notranslate arrow-icon material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">keyboard_arrow_down</mat-icon></a><!--container--><mat-menu _ngcontent-ng-c3464918079="" panelclass="custom-dropdown-panel" xposition="after" ngh="2"><!--container--></mat-menu><a _ngcontent-ng-c3464918079="" href="#" class="nav-link">Empresa</a></nav><div _ngcontent-ng-c3464918079="" class="actions-wrapper desktop-only"><button _ngcontent-ng-c3464918079="" mat-flat-button="" class="mdc-button mat-mdc-button-base btn-especialista mdc-button--unelevated mat-mdc-unelevated-button mat-unthemed" mat-ripple-loader-uninitialized="" mat-ripple-loader-class-name="mat-mdc-button-ripple" ngh="3" jsaction="click:;"><span class="mat-mdc-button-persistent-ripple mdc-button__ripple"></span><span class="mdc-button__label"><span _ngcontent-ng-c3464918079="">Falar com especialista</span></span><span class="mat-focus-indicator"></span><span class="mat-mdc-button-touch-target"></span></button><button _ngcontent-ng-c3464918079="" mat-stroked-button="" class="mdc-button mat-mdc-button-base btn-cadastrar mdc-button--outlined mat-mdc-outlined-button mat-unthemed" mat-ripple-loader-uninitialized="" mat-ripple-loader-class-name="mat-mdc-button-ripple" ngh="4" jsaction="click:;"><span class="mat-mdc-button-persistent-ripple mdc-button__ripple"></span><mat-icon _ngcontent-ng-c3464918079="" role="img" class="mat-icon notranslate material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">person_add</mat-icon><span class="mdc-button__label"><span _ngcontent-ng-c3464918079="">Cadastrar</span></span><span class="mat-focus-indicator"></span><span class="mat-mdc-button-touch-target"></span></button><button _ngcontent-ng-c3464918079="" mat-flat-button="" class="mdc-button mat-mdc-button-base btn-entrar mdc-button--unelevated mat-mdc-unelevated-button mat-unthemed" mat-ripple-loader-uninitialized="" mat-ripple-loader-class-name="mat-mdc-button-ripple" ngh="4" jsaction="click:;"><span class="mat-mdc-button-persistent-ripple mdc-button__ripple"></span><mat-icon _ngcontent-ng-c3464918079="" role="img" class="mat-icon notranslate material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">login</mat-icon><span class="mdc-button__label"><span _ngcontent-ng-c3464918079="">Entrar</span></span><span class="mat-focus-indicator"></span><span class="mat-mdc-button-touch-target"></span></button></div><button _ngcontent-ng-c3464918079="" aria-label="Abrir Menu" class="mobile-menu-btn mobile-only" jsaction="click:;"><mat-icon _ngcontent-ng-c3464918079="" role="img" class="mat-icon notranslate material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">menu</mat-icon></button></mat-toolbar><div _ngcontent-ng-c3464918079="" class="mobile-drawer"><nav _ngcontent-ng-c3464918079="" class="mobile-nav"><a _ngcontent-ng-c3464918079="" href="#" class="mobile-link" jsaction="click:;">A Plataforma</a><a _ngcontent-ng-c3464918079="" href="#" class="mobile-link" jsaction="click:;">Soluções</a><a _ngcontent-ng-c3464918079="" href="#" class="mobile-link" jsaction="click:;">Tecnologia</a><a _ngcontent-ng-c3464918079="" href="#" class="mobile-link" jsaction="click:;">Conformidade</a><a _ngcontent-ng-c3464918079="" href="#" class="mobile-link" jsaction="click:;">Para Quem</a><a _ngcontent-ng-c3464918079="" href="#" class="mobile-link" jsaction="click:;">Empresa</a></nav><div _ngcontent-ng-c3464918079="" class="mobile-actions"><button _ngcontent-ng-c3464918079="" mat-flat-button="" class="mdc-button mat-mdc-button-base btn-entrar w-full mdc-button--unelevated mat-mdc-unelevated-button mat-unthemed" mat-ripple-loader-uninitialized="" mat-ripple-loader-class-name="mat-mdc-button-ripple" ngh="4" jsaction="click:;"><span class="mat-mdc-button-persistent-ripple mdc-button__ripple"></span><mat-icon _ngcontent-ng-c3464918079="" role="img" class="mat-icon notranslate material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">login</mat-icon><span class="mdc-button__label"><span _ngcontent-ng-c3464918079="">Entrar</span></span><span class="mat-focus-indicator"></span><span class="mat-mdc-button-touch-target"></span></button><button _ngcontent-ng-c3464918079="" mat-flat-button="" class="mdc-button mat-mdc-button-base btn-especialista w-full mdc-button--unelevated mat-mdc-unelevated-button mat-unthemed" mat-ripple-loader-uninitialized="" mat-ripple-loader-class-name="mat-mdc-button-ripple" ngh="3" jsaction="click:;"><span class="mat-mdc-button-persistent-ripple mdc-button__ripple"></span><span class="mdc-button__label"><span _ngcontent-ng-c3464918079="">Falar com especialista</span></span><span class="mat-focus-indicator"></span><span class="mat-mdc-button-touch-target"></span></button><button _ngcontent-ng-c3464918079="" mat-stroked-button="" class="mdc-button mat-mdc-button-base btn-cadastrar w-full mdc-button--outlined mat-mdc-outlined-button mat-unthemed" mat-ripple-loader-uninitialized="" mat-ripple-loader-class-name="mat-mdc-button-ripple" ngh="4" jsaction="click:;"><span class="mat-mdc-button-persistent-ripple mdc-button__ripple"></span><mat-icon _ngcontent-ng-c3464918079="" role="img" class="mat-icon notranslate material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">person_add</mat-icon><span class="mdc-button__label"><span _ngcontent-ng-c3464918079="">Cadastrar</span></span><span class="mat-focus-indicator"></span><span class="mat-mdc-button-touch-target"></span></button></div></div><main _ngcontent-ng-c3464918079="" class="content"><app-conteudo-home _ngcontent-ng-c3464918079="" _nghost-ng-c102696742="" ngh="9"><div _ngcontent-ng-c102696742="" class="hero-wrapper"><section _ngcontent-ng-c102696742="" class="hero-section"><div _ngcontent-ng-c102696742="" class="hero-container"><div _ngcontent-ng-c102696742="" class="hero-text-block"><span _ngcontent-ng-c102696742="" class="side-tag">EPSG : 4326</span><div _ngcontent-ng-c102696742="" class="badge-tag"><span _ngcontent-ng-c102696742="" class="badge-dot"></span> INFRAESTRUTURA VMG • PORTARIA SDI/MAPA 739/2025 </div><h1 _ngcontent-ng-c102696742="" class="hero-title"> Cada talhão, verificado. <span _ngcontent-ng-c102696742="" class="highlight">Cada safra, comprovada.</span></h1><p _ngcontent-ng-c102696742="" class="hero-description"> O AgroProdes cruza a gleba declarada pelo produtor com quinze bases oficiais, classifica a cultura efetivamente plantada por inteligência artificial e emite atestados imutáveis com Identificador Único — dentro do padrão nacional de verificação agrícola, monitoramento e conformidade de grãos. </p><div _ngcontent-ng-c102696742="" class="hero-cta-group"><button _ngcontent-ng-c102696742="" mat-flat-button="" class="btn-cta-primary" jsaction="click:;"><span _ngcontent-ng-c102696742="">Consulte sua Propriedade</span><mat-icon _ngcontent-ng-c102696742="" role="img" class="mat-icon notranslate material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">arrow_forward</mat-icon></button></div></div><div _ngcontent-ng-c102696742="" class="metrics-card"><h3 _ngcontent-ng-c102696742="" class="metrics-header">PARÂMETROS NORMATIVOS</h3><div _ngcontent-ng-c102696742="" class="metric-item"><div _ngcontent-ng-c102696742="" class="metric-info"><p _ngcontent-ng-c102696742="" class="metric-label">Padrão mínimo de acurácia atendido</p><span _ngcontent-ng-c102696742="" class="metric-sub">Acurácia dos modelos</span></div><div _ngcontent-ng-c102696742="" class="metric-value">90%</div></div><div _ngcontent-ng-c102696742="" class="metric-item"><div _ngcontent-ng-c102696742="" class="metric-info"><p _ngcontent-ng-c102696742="" class="metric-label">Disponibilidade mínima dos sistemas</p><span _ngcontent-ng-c102696742="" class="metric-sub">Disponibilidade</span></div><div _ngcontent-ng-c102696742="" class="metric-value">99%</div></div><div _ngcontent-ng-c102696742="" class="metric-item"><div _ngcontent-ng-c102696742="" class="metric-info"><p _ngcontent-ng-c102696742="" class="metric-label">Prazo máximo de emissão do atestado</p><span _ngcontent-ng-c102696742="" class="metric-sub">Prazo de emissão</span></div><div _ngcontent-ng-c102696742="" class="metric-value">45 min</div></div><div _ngcontent-ng-c102696742="" class="metric-item"><div _ngcontent-ng-c102696742="" class="metric-info"><p _ngcontent-ng-c102696742="" class="metric-label">Histórico retroativo de classificação</p><span _ngcontent-ng-c102696742="" class="metric-sub">Série histórica</span></div><div _ngcontent-ng-c102696742="" class="metric-value font-small">60 meses</div></div></div></div></section></div><section _ngcontent-ng-c102696742="" class="modules-section"><div _ngcontent-ng-c102696742="" class="modules-container"><div _ngcontent-ng-c102696742="" class="section-badge-row"><span _ngcontent-ng-c102696742="" class="step-num">01</span><span _ngcontent-ng-c102696742="" class="line-divider"></span><div _ngcontent-ng-c102696742="" class="badge-tag green"> ARQUITETURA MODULAR </div><span _ngcontent-ng-c102696742="" class="line-divider flex-1"></span></div><div _ngcontent-ng-c102696742="" class="modules-header-grid"><h2 _ngcontent-ng-c102696742="" class="modules-title"> Quatro módulos que cobrem o ciclo inteiro da conformidade </h2><p _ngcontent-ng-c102696742="" class="modules-intro"> A portaria admite implementação em módulos e em etapas. Cada bloco do AgroProdes é independente e interoperável, e endereço um conjunto específico de requisitos do normativo. </p></div><div _ngcontent-ng-c102696742="" class="cards-grid"><div _ngcontent-ng-c102696742="" class="module-card"><div _ngcontent-ng-c102696742="" class="card-top-bar"><div _ngcontent-ng-c102696742="" class="icon-box"><mat-icon _ngcontent-ng-c102696742="" role="img" class="mat-icon notranslate material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">crop_free</mat-icon></div><span _ngcontent-ng-c102696742="" class="module-tag">CONTROLE SISTÊMICO DE PRODUÇÃO</span></div><h3 _ngcontent-ng-c102696742="" class="card-title">Verificação Agrícola</h3><p _ngcontent-ng-c102696742="" class="card-desc"> Cruzamento da gleba declarada com 15 bases oficiais e classificação de cultura por inteligência artificial. </p><ul _ngcontent-ng-c102696742="" class="card-features"><li _ngcontent-ng-c102696742=""><span _ngcontent-ng-c102696742="" class="bullet">◆</span> Validação por área delimitada (gleba) e por raio baseado no centroide</li><li _ngcontent-ng-c102696742=""><span _ngcontent-ng-c102696742="" class="bullet">◆</span> Classificação de culturas em safra vigente e nas cinco safras anteriores</li><li _ngcontent-ng-c102696742=""><span _ngcontent-ng-c102696742="" class="bullet">◆</span> Confronto entre cultura declarada e cultura observada por satélite</li></ul><a _ngcontent-ng-c102696742="" class="module-link" jsaction="click:;"><span _ngcontent-ng-c102696742="">Ver o módulo</span><mat-icon _ngcontent-ng-c102696742="" role="img" class="mat-icon notranslate link-arrow material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">call_made</mat-icon></a></div><div _ngcontent-ng-c102696742="" class="module-card"><div _ngcontent-ng-c102696742="" class="card-top-bar"><div _ngcontent-ng-c102696742="" class="icon-box"><mat-icon _ngcontent-ng-c102696742="" role="img" class="mat-icon notranslate material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">sensors</mat-icon></div><span _ngcontent-ng-c102696742="" class="module-tag">RASTREABILIDADE DE CONTRATOS</span></div><h3 _ngcontent-ng-c102696742="" class="card-title">Monitoramento de Safra</h3><p _ngcontent-ng-c102696742="" class="card-desc"> Acompanhamento fim a fim de contratos subsidiados, com metadados GeoTIFF e caderno de campo individualizado. </p><ul _ngcontent-ng-c102696742="" class="card-features"><li _ngcontent-ng-c102696742=""><span _ngcontent-ng-c102696742="" class="bullet">◆</span> Monitoramento de contratos de Plano Safra, Subvenção Rural e Proagro</li><li _ngcontent-ng-c102696742=""><span _ngcontent-ng-c102696742="" class="bullet">◆</span> Download de metadados em GeoTIFF por contrato individualizado</li><li _ngcontent-ng-c102696742=""><span _ngcontent-ng-c102696742="" class="bullet">◆</span> Bandas espectrais: Vermelho, NIR, SWIR 1, Red Edge 1, Verde e Azul</li></ul><a _ngcontent-ng-c102696742="" class="module-link" jsaction="click:;"><span _ngcontent-ng-c102696742="">Ver o módulo</span><mat-icon _ngcontent-ng-c102696742="" role="img" class="mat-icon notranslate link-arrow material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">call_made</mat-icon></a></div><div _ngcontent-ng-c102696742="" class="module-card"><div _ngcontent-ng-c102696742="" class="card-top-bar"><div _ngcontent-ng-c102696742="" class="icon-box"><mat-icon _ngcontent-ng-c102696742="" role="img" class="mat-icon notranslate material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">eco</mat-icon></div><span _ngcontent-ng-c102696742="" class="module-tag">CAPACITAÇÃO E MANEJO</span></div><h3 _ngcontent-ng-c102696742="" class="card-title">Assessoramento Digital</h3><p _ngcontent-ng-c102696742="" class="card-desc"> Capacitação digital com aconselhamento de janela de plantio, absorção de chuvas e manejo de solo. </p><ul _ngcontent-ng-c102696742="" class="card-features"><li _ngcontent-ng-c102696742=""><span _ngcontent-ng-c102696742="" class="bullet">◆</span> Melhor janela de plantio para a cultura identificada</li><li _ngcontent-ng-c102696742=""><span _ngcontent-ng-c102696742="" class="bullet">◆</span> Melhor janela para absorção das chuvas conforme a cultura</li><li _ngcontent-ng-c102696742=""><span _ngcontent-ng-c102696742="" class="bullet">◆</span> Matéria orgânica: áreas deficientes e áreas em nível adequado</li></ul><a _ngcontent-ng-c102696742="" class="module-link" jsaction="click:;"><span _ngcontent-ng-c102696742="">Ver o módulo</span><mat-icon _ngcontent-ng-c102696742="" role="img" class="mat-icon notranslate link-arrow material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">call_made</mat-icon></a></div><div _ngcontent-ng-c102696742="" class="module-card"><div _ngcontent-ng-c102696742="" class="card-top-bar"><div _ngcontent-ng-c102696742="" class="icon-box"><mat-icon _ngcontent-ng-c102696742="" role="img" class="mat-icon notranslate material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">verified</mat-icon></div><span _ngcontent-ng-c102696742="" class="module-tag">EMISSÃO DE ATESTADOS</span></div><h3 _ngcontent-ng-c102696742="" class="card-title">Atestados VMG</h3><p _ngcontent-ng-c102696742="" class="card-desc"> Certificados seguros, transparentes e imutáveis com Identificador Único e cadeia de custódia. </p><ul _ngcontent-ng-c102696742="" class="card-features"><li _ngcontent-ng-c102696742=""><span _ngcontent-ng-c102696742="" class="bullet">◆</span> Identificador Único (IU) por atestado emitido</li><li _ngcontent-ng-c102696742=""><span _ngcontent-ng-c102696742="" class="bullet">◆</span> Registro imutável com trilha de auditoria completa</li><li _ngcontent-ng-c102696742=""><span _ngcontent-ng-c102696742="" class="bullet">◆</span> Agregação de produtores e rastreabilidade por cadeia de custódia</li></ul><a _ngcontent-ng-c102696742="" class="module-link" jsaction="click:;"><span _ngcontent-ng-c102696742="">Ver o módulo</span><mat-icon _ngcontent-ng-c102696742="" role="img" class="mat-icon notranslate link-arrow material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">call_made</mat-icon></a></div></div></div><app-saida-plataforma _ngcontent-ng-c102696742="" _nghost-ng-c3081633206="" ngh="5"><section _ngcontent-ng-c3081633206="" class="section-container"><div _ngcontent-ng-c3081633206="" class="badge-row"><span _ngcontent-ng-c3081633206="" class="step-num">02</span><span _ngcontent-ng-c3081633206="" class="line-divider"></span><div _ngcontent-ng-c3081633206="" class="badge-tag">SAÍDAS DO SISTEMA</div><span _ngcontent-ng-c3081633206="" class="line-divider flex-1"></span></div><div _ngcontent-ng-c3081633206="" class="header-split"><h2 _ngcontent-ng-c3081633206="" class="section-title">O que a plataforma devolve sobre a sua gleba</h2><p _ngcontent-ng-c3081633206="" class="section-desc"> Cada resposta é uma medição rastreável, vinculada à geometria declarada, à data da consulta e à base de dados oficial consultada. </p></div><div _ngcontent-ng-c3081633206="" class="saidas-grid"><div _ngcontent-ng-c3081633206="" class="tabs-column"><button _ngcontent-ng-c3081633206="" class="tab-item active" jsaction="click:;"><span _ngcontent-ng-c3081633206="">Classificação de culturas</span><mat-icon _ngcontent-ng-c3081633206="" role="img" class="mat-icon notranslate material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">arrow_forward</mat-icon><!--container--></button><button _ngcontent-ng-c3081633206="" class="tab-item" jsaction="click:;"><span _ngcontent-ng-c3081633206="">Estimativa de produtividade</span><!--container--></button><button _ngcontent-ng-c3081633206="" class="tab-item" jsaction="click:;"><span _ngcontent-ng-c3081633206="">Inteligência climática</span><!--container--></button><button _ngcontent-ng-c3081633206="" class="tab-item" jsaction="click:;"><span _ngcontent-ng-c3081633206="">Propriedades do solo</span><!--container--></button><div _ngcontent-ng-c3081633206="" class="tab-detail-card animated-fade"><span _ngcontent-ng-c3081633206="" class="detail-tag">CLASSIFICAÇÃO POR IA</span><h4 _ngcontent-ng-c3081633206="" class="detail-title">Qual cultura foi efetivamente plantada</h4><p _ngcontent-ng-c3081633206="" class="detail-text">A cultura declarada é confrontada com a cultura observada na série multiespectral do talhão. A verificação alcança a safra vigente e as cinco safras-glebas anteriores, sem vistoria presencial.</p></div></div><div _ngcontent-ng-c3081633206="" class="data-panel"><div _ngcontent-ng-c3081633206="" class="panel-header"><div _ngcontent-ng-c3081633206="" class="header-left"><span _ngcontent-ng-c3081633206="" class="panel-brand">AGROPRODES</span><span _ngcontent-ng-c3081633206="" class="panel-sep">•</span><span _ngcontent-ng-c3081633206="" class="panel-sub">SAÍDA DO MÓDULO</span></div><span _ngcontent-ng-c3081633206="" class="panel-badge"><strong _ngcontent-ng-c3081633206="" class="status-dot">•</strong> EM OPERAÇÃO</span></div><div _ngcontent-ng-c3081633206="" class="ranking-list animated-fade"><div _ngcontent-ng-c3081633206="" class="ranking-item"><div _ngcontent-ng-c3081633206="" class="rank-info"><span _ngcontent-ng-c3081633206="" class="crop-name">Soja</span><span _ngcontent-ng-c3081633206="" class="crop-val">31.668</span></div><div _ngcontent-ng-c3081633206="" class="bar-bg"><div _ngcontent-ng-c3081633206="" class="bar-fill bar-lima" style="width: 90%;"></div></div></div><div _ngcontent-ng-c3081633206="" class="ranking-item"><div _ngcontent-ng-c3081633206="" class="rank-info"><span _ngcontent-ng-c3081633206="" class="crop-name">Milho</span><span _ngcontent-ng-c3081633206="" class="crop-val">24.882</span></div><div _ngcontent-ng-c3081633206="" class="bar-bg"><div _ngcontent-ng-c3081633206="" class="bar-ambar bar-fill" style="width: 75%;"></div></div></div><div _ngcontent-ng-c3081633206="" class="ranking-item"><div _ngcontent-ng-c3081633206="" class="rank-info"><span _ngcontent-ng-c3081633206="" class="crop-name">Café</span><span _ngcontent-ng-c3081633206="" class="crop-val">18.096</span></div><div _ngcontent-ng-c3081633206="" class="bar-bg"><div _ngcontent-ng-c3081633206="" class="bar-fill bar-safra" style="width: 55%;"></div></div></div><div _ngcontent-ng-c3081633206="" class="ranking-item"><div _ngcontent-ng-c3081633206="" class="rank-info"><span _ngcontent-ng-c3081633206="" class="crop-name">Trigo</span><span _ngcontent-ng-c3081633206="" class="crop-val">9.048</span></div><div _ngcontent-ng-c3081633206="" class="bar-bg"><div _ngcontent-ng-c3081633206="" class="bar-fill bar-satelite" style="width: 35%;"></div></div></div><div _ngcontent-ng-c3081633206="" class="ranking-item"><div _ngcontent-ng-c3081633206="" class="rank-info"><span _ngcontent-ng-c3081633206="" class="crop-name">Arroz</span><span _ngcontent-ng-c3081633206="" class="crop-val">4.524</span></div><div _ngcontent-ng-c3081633206="" class="bar-bg"><div _ngcontent-ng-c3081633206="" class="bar-fill bar-lima" style="width: 20%;"></div></div></div><div _ngcontent-ng-c3081633206="" class="ranking-item"><div _ngcontent-ng-c3081633206="" class="rank-info"><span _ngcontent-ng-c3081633206="" class="crop-name">Feijão</span><span _ngcontent-ng-c3081633206="" class="crop-val">2.262</span></div><div _ngcontent-ng-c3081633206="" class="bar-bg"><div _ngcontent-ng-c3081633206="" class="bar-ambar bar-fill" style="width: 12%;"></div></div></div><!--container--></div><p _ngcontent-ng-c3081633206="" class="panel-footnote"> Talhões classificados por cultura - exemplo de saída do módulo. Valores exibidos como exemplo de estrutura de saída, não referentes a uma área real. </p></div></div> Aqui estão as alterações no HTML e no SCSS do componente saida-plataforma para incluir a imagem images/mapa_talhao.webp no card do Mapa Tridimensional, garantindo o visual moderno, tecnológico e responsivo: 1. Atualização do HTML (saida-plataforma.component.html) Substitua o bloco da seção 03 MAPA TRIDIMENSIONAL pelo código abaixo. O mockup antigo com ícone foi substituído pela tag <img _ngcontent-ng-c3081633206=""> com overlay e badge sobrepostos: HTML <div _ngcontent-ng-c3081633206="" class="badge-row mt-80"><span _ngcontent-ng-c3081633206="" class="step-num">03</span><span _ngcontent-ng-c3081633206="" class="line-divider"></span><div _ngcontent-ng-c3081633206="" class="badge-tag">MAPA TRIDIMENSIONAL</div><span _ngcontent-ng-c3081633206="" class="line-divider flex-1"></span></div><div _ngcontent-ng-c3081633206="" class="mapa-hex-grid"><div _ngcontent-ng-c3081633206="" class="mapa-info"><h2 _ngcontent-ng-c3081633206="" class="section-title">Mapa interativo em três dimensões, no grid HEX exigido</h2><p _ngcontent-ng-c3081633206="" class="section-desc"> A geometria delimitada pelo produtor é reproduzida em CRS EPSG:4326, com exibição baseada em grid preenchido com valores HEX. Cada ponto dentro do polígono carrega os níveis de matéria orgânica, saúde das plantas e nitrogênio por latitude e longitude. </p><div _ngcontent-ng-c3081633206="" class="mapa-indicators"><div _ngcontent-ng-c3081633206="" class="indicator-item"><span _ngcontent-ng-c3081633206="" class="dot green"></span> Matéria orgânica</div><div _ngcontent-ng-c3081633206="" class="indicator-item"><span _ngcontent-ng-c3081633206="" class="dot green-light"></span> Saúde das plantas</div><div _ngcontent-ng-c3081633206="" class="indicator-item"><span _ngcontent-ng-c3081633206="" class="dot cyan"></span> Nitrogênio</div></div><a _ngcontent-ng-c3081633206="" class="action-link" jsaction="click:;"><span _ngcontent-ng-c3081633206="">Ver o módulo de verificação</span><mat-icon _ngcontent-ng-c3081633206="" role="img" class="mat-icon notranslate material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">arrow_forward</mat-icon></a></div><div _ngcontent-ng-c3081633206="" class="mapa-preview-card"><div _ngcontent-ng-c3081633206="" class="mapa-img-wrapper"><span _ngcontent-ng-c3081633206="" class="hex-badge"><span _ngcontent-ng-c3081633206="" class="badge-dot"></span> CRS EPSG:4326 </span><img _ngcontent-ng-c3081633206="" src="images/mapa_talhao.webp" alt="Visualização do Mapa 3D do Talhão em Grid HEX" class="mapa-img"><div _ngcontent-ng-c3081633206="" class="img-gradient-overlay"></div></div></div></div></section></app-saida-plataforma><app-modelos-camadas _ngcontent-ng-c102696742="" _nghost-ng-c2477660294="" ngh="1"><div _ngcontent-ng-c2477660294="" class="modelos-wrapper"><div _ngcontent-ng-c2477660294="" class="bg-glow top-right"></div><div _ngcontent-ng-c2477660294="" class="bg-glow bottom-left"></div><section _ngcontent-ng-c2477660294="" class="section-container"><div _ngcontent-ng-c2477660294="" class="badge-row"><span _ngcontent-ng-c2477660294="" class="step-num">04</span><span _ngcontent-ng-c2477660294="" class="line-divider"></span><div _ngcontent-ng-c2477660294="" class="badge-tag">METODOLOGIA PROPRIETÁRIA</div><span _ngcontent-ng-c2477660294="" class="line-divider flex-1"></span></div><div _ngcontent-ng-c2477660294="" class="header-split"><h2 _ngcontent-ng-c2477660294="" class="section-title">Modelos próprios, submetidos à prova de conceito</h2><p _ngcontent-ng-c2477660294="" class="section-desc"> A metodologia de classificação é de propriedade do AgroProdes. Cada modelo responde a uma pergunta específica da verificação e é validado de forma independente, com resultados acima do padrão de 90% de acurácia aplicável ao setor. </p></div><div _ngcontent-ng-c2477660294="" class="modelos-grid"><div _ngcontent-ng-c2477660294="" class="modelo-card"><div _ngcontent-ng-c2477660294="" class="card-head"><span _ngcontent-ng-c2477660294="" class="card-num">01</span><span _ngcontent-ng-c2477660294="" class="card-tag">PRODES-Cultura</span></div><h4 _ngcontent-ng-c2477660294="">Prodes-Cultura</h4><p _ngcontent-ng-c2477660294="">Classifica a cultura efetivamente plantada em cada talhão. Rede neural convolucional temporal treinada sobre séries multiespectrais.</p><span _ngcontent-ng-c2477660294="" class="card-sub-tag">ACIMA DO PADRÃO EXIGIDO DE 90%</span></div><div _ngcontent-ng-c2477660294="" class="modelo-card"><div _ngcontent-ng-c2477660294="" class="card-head"><span _ngcontent-ng-c2477660294="" class="card-num">02</span><span _ngcontent-ng-c2477660294="" class="card-tag">PRODES-Rendimento</span></div><h4 _ngcontent-ng-c2477660294="">Prodes-Rendimento</h4><p _ngcontent-ng-c2477660294="">Quantifica a produtividade do talhão em sacas por hectare. Modelo de redes espaço-temporal calibrado com dados de campo.</p><span _ngcontent-ng-c2477660294="" class="card-sub-tag">SAÍDA EM SACAS POR TALHÃO</span></div><div _ngcontent-ng-c2477660294="" class="modelo-card"><div _ngcontent-ng-c2477660294="" class="card-head"><span _ngcontent-ng-c2477660294="" class="card-num">03</span><span _ngcontent-ng-c2477660294="" class="card-tag">PRODES-Fenologia</span></div><h4 _ngcontent-ng-c2477660294="">Prodes-Fenologia</h4><p _ngcontent-ng-c2477660294="">Identifica as janelas de plantio e de colheita. Detecção de pontos de inflexão na curva fenológica para estimar mês, dia e ano.</p><span _ngcontent-ng-c2477660294="" class="card-sub-tag">PRECISÃO EM DIA/MÊS/ANO</span></div><div _ngcontent-ng-c2477660294="" class="modelo-card"><div _ngcontent-ng-c2477660294="" class="card-head"><span _ngcontent-ng-c2477660294="" class="card-num">04</span><span _ngcontent-ng-c2477660294="" class="card-tag">PRODES-Clima</span></div><h4 _ngcontent-ng-c2477660294="">Prodes-Clima</h4><p _ngcontent-ng-c2477660294="">Interpola o clima observado sobre a área delimitada. Triangulação de no mínimo três estações INMET operantes por IA.</p><span _ngcontent-ng-c2477660294="" class="card-sub-tag">SÉRIES HISTÓRICAS DE 60 MESES</span></div><div _ngcontent-ng-c2477660294="" class="modelo-card"><div _ngcontent-ng-c2477660294="" class="card-head"><span _ngcontent-ng-c2477660294="" class="card-num">05</span><span _ngcontent-ng-c2477660294="" class="card-tag">PRODES-Solo</span></div><h4 _ngcontent-ng-c2477660294="">Prodes-Solo</h4><p _ngcontent-ng-c2477660294="">Mapeia matéria orgânica, nitrogênio e saúde das plantas. Grid hexagonal preenchido com valores HEX por ponto de latitude e longitude.</p><span _ngcontent-ng-c2477660294="" class="card-sub-tag">CRS EPSG:4326</span></div><div _ngcontent-ng-c2477660294="" class="modelo-card"><div _ngcontent-ng-c2477660294="" class="card-head"><span _ngcontent-ng-c2477660294="" class="card-num">06</span><span _ngcontent-ng-c2477660294="" class="card-tag">PRODES-Guarda</span></div><h4 _ngcontent-ng-c2477660294="">Prodes-Guarda</h4><p _ngcontent-ng-c2477660294="">Verifica conformidade socioambiental da gleba. Sobreposição de geometria declarada com as quinze bases oficiais de restrição.</p><span _ngcontent-ng-c2477660294="" class="card-sub-tag">15 BASES OFICIAIS</span></div></div></section></div><div _ngcontent-ng-c2477660294="" class="bases-section-wrapper"><section _ngcontent-ng-c2477660294="" class="section-container"><div _ngcontent-ng-c2477660294="" class="badge-row light-theme"><span _ngcontent-ng-c2477660294="" class="step-num">05</span><span _ngcontent-ng-c2477660294="" class="line-divider"></span><div _ngcontent-ng-c2477660294="" class="badge-tag">BASES OFICIAIS</div><span _ngcontent-ng-c2477660294="" class="line-divider flex-1"></span></div><div _ngcontent-ng-c2477660294="" class="header-split light-theme"><h2 _ngcontent-ng-c2477660294="" class="section-title">Quinze bases oficiais cruzadas em cada consulta</h2><p _ngcontent-ng-c2477660294="" class="section-desc"> A validação acontece sobre a área delimitada e sobre o raio calculado a partir do centroide, sempre na versão mais recente de cada base. A reconsulta é executada a cada atualização de relatório. </p></div><div _ngcontent-ng-c2477660294="" class="bases-grid"><div _ngcontent-ng-c2477660294="" class="base-card-light"><div _ngcontent-ng-c2477660294="" class="base-top"><h5 _ngcontent-ng-c2477660294="">Área de Preservação Permanente</h5><span _ngcontent-ng-c2477660294="" class="cat-tag green">AMBIENTAL</span></div><p _ngcontent-ng-c2477660294="">Faixas marginais de corpos hídricos, encostas e topos de morro protegidas por lei, onde o cultivo é vedado.</p><span _ngcontent-ng-c2477660294="" class="source-tag">SICAR / CÓDIGO FLORESTAL</span></div><div _ngcontent-ng-c2477660294="" class="base-card-light"><div _ngcontent-ng-c2477660294="" class="base-top"><h5 _ngcontent-ng-c2477660294="">Reserva Legal</h5><span _ngcontent-ng-c2477660294="" class="cat-tag green">AMBIENTAL</span></div><p _ngcontent-ng-c2477660294="">Percentual do imóvel rural com cobertura de vegetação nativa de manutenção obrigatória, variável por bioma.</p><span _ngcontent-ng-c2477660294="" class="source-tag">SICAR</span></div><div _ngcontent-ng-c2477660294="" class="base-card-light"><div _ngcontent-ng-c2477660294="" class="base-top"><h5 _ngcontent-ng-c2477660294="">Vegetação Nativa</h5><span _ngcontent-ng-c2477660294="" class="cat-tag green">AMBIENTAL</span></div><p _ngcontent-ng-c2477660294="">Remanescentes de vegetação natural identificados por classificação de uso e cobertura do solo.</p><span _ngcontent-ng-c2477660294="" class="source-tag">MAPBIOMAS / PRODES</span></div><div _ngcontent-ng-c2477660294="" class="base-card-light"><div _ngcontent-ng-c2477660294="" class="base-top"><h5 _ngcontent-ng-c2477660294="">Desmatamento PRODES</h5><span _ngcontent-ng-c2477660294="" class="cat-tag green">AMBIENTAL</span></div><p _ngcontent-ng-c2477660294="">Incrementos anuais de supressão de vegetação nativa mapeados pelo programa oficial de monitoramento por satélite.</p><span _ngcontent-ng-c2477660294="" class="source-tag">INPE</span></div><div _ngcontent-ng-c2477660294="" class="base-card-light"><div _ngcontent-ng-c2477660294="" class="base-top"><h5 _ngcontent-ng-c2477660294="">Banhado</h5><span _ngcontent-ng-c2477660294="" class="cat-tag green">AMBIENTAL</span></div><p _ngcontent-ng-c2477660294="">Áreas úmidas de várzea com solo saturado, sujeitas a restrição de uso agrícola.</p><span _ngcontent-ng-c2477660294="" class="source-tag">BASES OFICIAIS DE ÁREAS ÚMIDAS</span></div><div _ngcontent-ng-c2477660294="" class="base-card-light"><div _ngcontent-ng-c2477660294="" class="base-top"><h5 _ngcontent-ng-c2477660294="">Manguezal</h5><span _ngcontent-ng-c2477660294="" class="cat-tag green">AMBIENTAL</span></div><p _ngcontent-ng-c2477660294="">Ecossistema costeiro de transição entre ambientes terrestre e marinho, com proteção integral.</p><span _ngcontent-ng-c2477660294="" class="source-tag">BASES OFICIAIS COSTEIRAS</span></div><div _ngcontent-ng-c2477660294="" class="base-card-light"><div _ngcontent-ng-c2477660294="" class="base-top"><h5 _ngcontent-ng-c2477660294="">Uso Restrito</h5><span _ngcontent-ng-c2477660294="" class="cat-tag green">AMBIENTAL</span></div><p _ngcontent-ng-c2477660294="">Áreas de pantanais, planícies pantaneiras e declividade entre 25 e 45 graus, com uso condicionado.</p><span _ngcontent-ng-c2477660294="" class="source-tag">SICAR</span></div><div _ngcontent-ng-c2477660294="" class="base-card-light"><div _ngcontent-ng-c2477660294="" class="base-top"><h5 _ngcontent-ng-c2477660294="">Unidades de Conservação</h5><span _ngcontent-ng-c2477660294="" class="cat-tag green">AMBIENTAL</span></div><p _ngcontent-ng-c2477660294="">Unidades de proteção integral e uso sustentável, incluindo as respectivas zonas de amortecimento.</p><span _ngcontent-ng-c2477660294="" class="source-tag">CNUC / MMA</span></div><div _ngcontent-ng-c2477660294="" class="base-card-light"><div _ngcontent-ng-c2477660294="" class="base-top"><h5 _ngcontent-ng-c2477660294="">Embargo IBAMA</h5><span _ngcontent-ng-c2477660294="" class="cat-tag green">AMBIENTAL</span></div><p _ngcontent-ng-c2477660294="">Áreas embargadas por infração ambiental, com vedação de atividade econômica até regularização.</p><span _ngcontent-ng-c2477660294="" class="source-tag">IBAMA</span></div><div _ngcontent-ng-c2477660294="" class="base-card-light"><div _ngcontent-ng-c2477660294="" class="base-top"><h5 _ngcontent-ng-c2477660294="">Embargo ICMBio</h5><span _ngcontent-ng-c2477660294="" class="cat-tag green">AMBIENTAL</span></div><p _ngcontent-ng-c2477660294="">Áreas embargadas em unidades de conservação federais e respectivo entorno.</p><span _ngcontent-ng-c2477660294="" class="source-tag">ICMBIO</span></div><div _ngcontent-ng-c2477660294="" class="base-card-light"><div _ngcontent-ng-c2477660294="" class="base-top"><h5 _ngcontent-ng-c2477660294="">Área Indígena</h5><span _ngcontent-ng-c2477660294="" class="cat-tag blue">TERRITORIAL</span></div><p _ngcontent-ng-c2477660294="">Terras indígenas demarcadas, homologadas ou em processo de identificação.</p><span _ngcontent-ng-c2477660294="" class="source-tag">FUNAI</span></div><div _ngcontent-ng-c2477660294="" class="base-card-light"><div _ngcontent-ng-c2477660294="" class="base-top"><h5 _ngcontent-ng-c2477660294="">Territórios Quilombolas</h5><span _ngcontent-ng-c2477660294="" class="cat-tag blue">TERRITORIAL</span></div><p _ngcontent-ng-c2477660294="">Territórios de comunidades remanescentes de quilombo reconhecidos e titulados.</p><span _ngcontent-ng-c2477660294="" class="source-tag">INCRA / FUNDAÇÃO PALMARES</span></div></div></section></div></app-modelos-camadas><app-evidencias-faq _ngcontent-ng-c102696742="" _nghost-ng-c2951014348="" ngh="8"><div _ngcontent-ng-c2951014348="" class="evidencias-wrapper"><section _ngcontent-ng-c2951014348="" class="section-container"><div _ngcontent-ng-c2951014348="" class="badge-row"><span _ngcontent-ng-c2951014348="" class="step-num">04</span><span _ngcontent-ng-c2951014348="" class="line-divider"></span><div _ngcontent-ng-c2951014348="" class="badge-tag">CULTURAS ABRANGIDAS</div><span _ngcontent-ng-c2951014348="" class="line-divider flex-1"></span></div><div _ngcontent-ng-c2951014348="" class="header-split"><h2 _ngcontent-ng-c2951014348="" class="section-title">Culturas validadas na safra e entre-safra</h2><p _ngcontent-ng-c2951014348="" class="section-desc"> O sistema atende as principais culturas de grãos do país com modelos calibrados por regiões e especificidades do ciclo fenológico. </p></div><div _ngcontent-ng-c2951014348="" class="satelite-banner-card mb-80"><div _ngcontent-ng-c2951014348="" class="satelite-info"><span _ngcontent-ng-c2951014348="" class="card-cat">MONITORAMENTO SATELETAL</span><h3 _ngcontent-ng-c2951014348="">Sistemas integrados de dados multiespectrais</h3><p _ngcontent-ng-c2951014348=""> Processamento automatizado das constelações Sentinel e Landsat para validação contínua da cobertura vegetal e saúde da lavoura. </p></div><div _ngcontent-ng-c2951014348="" class="satelite-img-wrapper"><img _ngcontent-ng-c2951014348="" src="images/satelite.png" alt="Satelite de monitoramento agrícola" class="img-satelite"></div></div><div _ngcontent-ng-c2951014348="" class="badge-row"><span _ngcontent-ng-c2951014348="" class="step-num">05</span><span _ngcontent-ng-c2951014348="" class="line-divider"></span><div _ngcontent-ng-c2951014348="" class="badge-tag">APLICAÇÃO PRÁTICA</div><span _ngcontent-ng-c2951014348="" class="line-divider flex-1"></span></div><div _ngcontent-ng-c2951014348="" class="header-split"><h2 _ngcontent-ng-c2951014348="" class="section-title">Onde o atestado é aceito como evidência</h2><p _ngcontent-ng-c2951014348="" class="section-desc"> O atestado emitido pela infraestrutura VMG pode ser usado como parte da comprovação de requisitos para acesso a mecanismos de crédito, desde que atendida a legislação. </p></div><div _ngcontent-ng-c2951014348="" class="evidencias-grid"><div _ngcontent-ng-c2951014348="" class="evidencia-card"><div _ngcontent-ng-c2951014348="" class="card-image-box"><img _ngcontent-ng-c2951014348="" src="images/colheita.png" alt="Colheita de grãos no campo"></div><div _ngcontent-ng-c2951014348="" class="card-body"><span _ngcontent-ng-c2951014348="" class="card-cat">CRÉDITO RURAL</span><h4 _ngcontent-ng-c2951014348="">Plano Safra e financiamento</h4><p _ngcontent-ng-c2951014348="">Comprovação de conformidade de produção com as boas práticas agropecuárias reconhecidas pelo MAPA para instrução de operações de crédito.</p><a _ngcontent-ng-c2951014348="" href="#" class="link-more">Saiba mais <mat-icon _ngcontent-ng-c2951014348="" role="img" class="mat-icon notranslate material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">call_made</mat-icon></a></div></div><div _ngcontent-ng-c2951014348="" class="evidencia-card"><div _ngcontent-ng-c2951014348="" class="card-image-box"><img _ngcontent-ng-c2951014348="" src="images/graos.jpg" alt="Análise e conformidade de grãos"></div><div _ngcontent-ng-c2951014348="" class="card-body"><span _ngcontent-ng-c2951014348="" class="card-cat">CONFORMIDADE</span><h4 _ngcontent-ng-c2951014348="">Origem livre de embargo</h4><p _ngcontent-ng-c2951014348="">Verificação de que a gleba não avança sobre área de preservação permanente, reserva legal, embargo ambiental ou território protegido.</p><a _ngcontent-ng-c2951014348="" href="#" class="link-more">Saiba mais <mat-icon _ngcontent-ng-c2951014348="" role="img" class="mat-icon notranslate material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">call_made</mat-icon></a></div></div><div _ngcontent-ng-c2951014348="" class="evidencia-card"><div _ngcontent-ng-c2951014348="" class="card-image-box"><img _ngcontent-ng-c2951014348="" src="images/regeneracao.png" alt="Rastreabilidade e regeneração"></div><div _ngcontent-ng-c2951014348="" class="card-body"><span _ngcontent-ng-c2951014348="" class="card-cat">CADEIA DE CUSTÓDIA</span><h4 _ngcontent-ng-c2951014348="">Rastreabilidade do grão</h4><p _ngcontent-ng-c2951014348="">Agregação de produtores por Identificador Único e encadeamento da custódia do talhão até a comercialização e o embarque.</p><a _ngcontent-ng-c2951014348="" href="#" class="link-more">Saiba mais <mat-icon _ngcontent-ng-c2951014348="" role="img" class="mat-icon notranslate material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">call_made</mat-icon></a></div></div></div><div _ngcontent-ng-c2951014348="" class="jornada-wrapper mt-80"><div _ngcontent-ng-c2951014348="" class="jornada-grid"><div _ngcontent-ng-c2951014348="" class="jornada-text"><span _ngcontent-ng-c2951014348="" class="section-sub">APLICATIVO DE PRODUTOR</span><h2 _ngcontent-ng-c2951014348="" class="section-title">O produtor desenha a gleba. O sistema faz o resto.</h2><p _ngcontent-ng-c2951014348="" class="section-desc"> A portaria determina que seja disponibilizado aplicativo que permita ao produtor rural delimitar áreas por meio de mapa interativo. A partir da geometria declarada, a plataforma executa toda a cadeia de validação. </p><div _ngcontent-ng-c2951014348="" class="steps-list"><div _ngcontent-ng-c2951014348="" class="step-box"><span _ngcontent-ng-c2951014348="" class="step-code">01</span><div _ngcontent-ng-c2951014348=""><h5 _ngcontent-ng-c2951014348="">Delimitação da área</h5><p _ngcontent-ng-c2951014348="">Desenho da gleba no mapa interativo, com cálculo automático da área total em hectares.</p></div></div><div _ngcontent-ng-c2951014348="" class="step-box"><span _ngcontent-ng-c2951014348="" class="step-code">02</span><div _ngcontent-ng-c2951014348=""><h5 _ngcontent-ng-c2951014348="">Validação socioambiental</h5><p _ngcontent-ng-c2951014348="">Sobreposição com as quinze bases oficiais, por gleba e por raio do centroide.</p></div></div><div _ngcontent-ng-c2951014348="" class="step-box"><span _ngcontent-ng-c2951014348="" class="step-code">03</span><div _ngcontent-ng-c2951014348=""><h5 _ngcontent-ng-c2951014348="">Verificação produtiva</h5><p _ngcontent-ng-c2951014348="">Confronto de cultura, datas de plantio e colheita e produtividade em sacas por hectare.</p></div></div><div _ngcontent-ng-c2951014348="" class="step-box"><span _ngcontent-ng-c2951014348="" class="step-code">04</span><div _ngcontent-ng-c2951014348=""><h5 _ngcontent-ng-c2951014348="">Emissão do atestado</h5><p _ngcontent-ng-c2951014348="">Documento com Identificador Único e registro imutável, em até quarenta e cinco minutos.</p></div></div></div></div><div _ngcontent-ng-c2951014348="" class="jornada-media"><div _ngcontent-ng-c2951014348="" class="app-mockup-card"><img _ngcontent-ng-c2951014348="" src="images/produtor.png" alt="Aplicativo do Produtor AgroProdes" class="img-app"></div></div></div></div><div _ngcontent-ng-c2951014348="" class="faq-section mt-80"><div _ngcontent-ng-c2951014348="" class="header-split"><div _ngcontent-ng-c2951014348=""><span _ngcontent-ng-c2951014348="" class="badge-tag">DÚVIDAS FREQUENTES</span><h2 _ngcontent-ng-c2951014348="" class="section-title mt-16">Perguntas sobre a Infraestrutura VMG</h2><p _ngcontent-ng-c2951014348="" class="section-desc">As respostas remetem diretamente aos dispositivos da Portaria SDI/MAPA nº 739/2025.</p></div></div><mat-accordion _ngcontent-ng-c2951014348="" class="mat-accordion custom-accordion"><mat-expansion-panel _ngcontent-ng-c2951014348="" class="mat-expansion-panel" ngh="6"><mat-expansion-panel-header _ngcontent-ng-c2951014348="" role="button" class="mat-expansion-panel-header mat-focus-indicator mat-expansion-toggle-indicator-after" id="mat-expansion-panel-header-0" tabindex="0" aria-controls="cdk-accordion-child-0" aria-expanded="false" aria-disabled="false" ngh="7" jsaction="click:;keydown:;"><span class="mat-content"><mat-panel-title _ngcontent-ng-c2951014348="" class="mat-expansion-panel-header-title">O que é a Infraestrutura VMG?</mat-panel-title></span><span class="mat-expansion-indicator"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" aria-hidden="true" focusable="false"><path d="M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z"></path></svg></span><!--container--></mat-expansion-panel-header><div class="mat-expansion-panel-content-wrapper" inert=""><div role="region" class="mat-expansion-panel-content" id="cdk-accordion-child-0" aria-labelledby="mat-expansion-panel-header-0"><div class="mat-expansion-panel-body"><p _ngcontent-ng-c2951014348="">É o padrão nacional de Verificação Agrícola, Monitoramento e Conformidade de Grãos regulamentado pelo MAPA.</p><!--container--></div></div></div></mat-expansion-panel><!--container--><mat-expansion-panel _ngcontent-ng-c2951014348="" class="mat-expansion-panel" ngh="6"><mat-expansion-panel-header _ngcontent-ng-c2951014348="" role="button" class="mat-expansion-panel-header mat-focus-indicator mat-expansion-toggle-indicator-after" id="mat-expansion-panel-header-1" tabindex="0" aria-controls="cdk-accordion-child-1" aria-expanded="false" aria-disabled="false" ngh="7" jsaction="click:;keydown:;"><span class="mat-content"><mat-panel-title _ngcontent-ng-c2951014348="" class="mat-expansion-panel-header-title">O que é o Identificador Único e para que serve?</mat-panel-title></span><span class="mat-expansion-indicator"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" aria-hidden="true" focusable="false"><path d="M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z"></path></svg></span><!--container--></mat-expansion-panel-header><div class="mat-expansion-panel-content-wrapper" inert=""><div role="region" class="mat-expansion-panel-content" id="cdk-accordion-child-1" aria-labelledby="mat-expansion-panel-header-1"><div class="mat-expansion-panel-body"><p _ngcontent-ng-c2951014348="">É o código alfanumérico único atribuído a cada atestado emitido, garantindo a imutabilidade e a rastreabilidade pública do documento.</p><!--container--></div></div></div></mat-expansion-panel><!--container--><mat-expansion-panel _ngcontent-ng-c2951014348="" class="mat-expansion-panel" ngh="6"><mat-expansion-panel-header _ngcontent-ng-c2951014348="" role="button" class="mat-expansion-panel-header mat-focus-indicator mat-expansion-toggle-indicator-after" id="mat-expansion-panel-header-2" tabindex="0" aria-controls="cdk-accordion-child-2" aria-expanded="false" aria-disabled="false" ngh="7" jsaction="click:;keydown:;"><span class="mat-content"><mat-panel-title _ngcontent-ng-c2951014348="" class="mat-expansion-panel-header-title">Quanto tempo leva para emitir um atestado?</mat-panel-title></span><span class="mat-expansion-indicator"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" aria-hidden="true" focusable="false"><path d="M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z"></path></svg></span><!--container--></mat-expansion-panel-header><div class="mat-expansion-panel-content-wrapper" inert=""><div role="region" class="mat-expansion-panel-content" id="cdk-accordion-child-2" aria-labelledby="mat-expansion-panel-header-2"><div class="mat-expansion-panel-body"><p _ngcontent-ng-c2951014348="">O tempo máximo regulamentado para processamento e emissão do atestado é de 45 minutos.</p><!--container--></div></div></div></mat-expansion-panel><!--container--></mat-accordion></div><div _ngcontent-ng-c2951014348="" class="cta-banner mt-80"><span _ngcontent-ng-c2951014348="" class="banner-badge">PRÓXIMO PASSO</span><h2 _ngcontent-ng-c2951014348="">Traga a sua gleba. Devolvemos evidência.</h2><p _ngcontent-ng-c2951014348="">Fale com a equipe técnica para avaliar a adesão ao processo de validação, entender a jornada de emissão do atestado ou conferir um documento já emitido pelo Identificador Único.</p><div _ngcontent-ng-c2951014348="" class="btn-row"><button _ngcontent-ng-c2951014348="" mat-flat-button="" class="btn-primary">Falar com especialista <mat-icon _ngcontent-ng-c2951014348="" role="img" class="mat-icon notranslate material-icons mat-ligature-font mat-icon-no-color" aria-hidden="true" data-mat-icon-type="font" ngh="1">arrow_forward</mat-icon></button><button _ngcontent-ng-c2951014348="" mat-stroked-button="" class="btn-secondary">Consultar atestado por IU</button></div></div><footer _ngcontent-ng-c2951014348="" class="footer-container mt-80"><div _ngcontent-ng-c2951014348="" class="footer-grid"><div _ngcontent-ng-c2951014348="" class="footer-brand"><h3 _ngcontent-ng-c2951014348="">AgroProdes</h3><p _ngcontent-ng-c2951014348="">Infraestrutura VMG de verificação agrícola, monitoramento e conformidade de grãos, estruturada conforme a Portaria SDI/MAPA nº 739/2025.</p><span _ngcontent-ng-c2951014348="" class="legal-code">SAUS Quadra 1, Bloco M - Asa Sul, Brasília, DF</span></div><div _ngcontent-ng-c2951014348="" class="footer-col"><h6 _ngcontent-ng-c2951014348="">SOLUÇÕES</h6><a _ngcontent-ng-c2951014348="" href="#">Verificação Agrícola</a><a _ngcontent-ng-c2951014348="" href="#">Monitoramento de Safra</a><a _ngcontent-ng-c2951014348="" href="#">Assessoramento Digital</a><a _ngcontent-ng-c2951014348="" href="#">Atestados VMG</a></div><div _ngcontent-ng-c2951014348="" class="footer-col"><h6 _ngcontent-ng-c2951014348="">CONFORMIDADE</h6><a _ngcontent-ng-c2951014348="" href="#">Portaria 739/2025</a><a _ngcontent-ng-c2951014348="" href="#">Camadas Oficiais</a><a _ngcontent-ng-c2951014348="" href="#">Segurança e Auditoria</a></div><div _ngcontent-ng-c2951014348="" class="footer-col"><h6 _ngcontent-ng-c2951014348="">PARA QUEM</h6><a _ngcontent-ng-c2951014348="" href="#">Produtor Rural</a><a _ngcontent-ng-c2951014348="" href="#">Instituições Financeiras</a><a _ngcontent-ng-c2951014348="" href="#">MAPA e Reguladores</a></div></div><div _ngcontent-ng-c2951014348="" class="footer-bottom"><span _ngcontent-ng-c2951014348="">© 2026 AGROPRODES • INFRAESTRUTURA VMG</span><div _ngcontent-ng-c2951014348="" class="footer-links"><a _ngcontent-ng-c2951014348="" href="#">Termos de Uso</a><a _ngcontent-ng-c2951014348="" href="#">Política de Privacidade</a></div></div></footer></section></div></app-evidencias-faq></section></app-conteudo-home></main></home-publico><!--container--><!--container--><!--container--><!--container--><!--container--><!--container--></div></app-home><!--container--></main></div><!--container--></layout-app></app-root>
<link rel="modulepreload" href="chunk-N6Z5N2IW.js"><link rel="modulepreload" href="chunk-YSF64T44.js"><link rel="modulepreload" href="chunk-EFOI3C3T.js"><link rel="modulepreload" href="chunk-RJQOXHEO.js"><link rel="modulepreload" href="chunk-U6GHYDZK.js"><link rel="modulepreload" href="chunk-DLTXGGQH.js"><link rel="modulepreload" href="chunk-SWXMWHMO.js"><link rel="modulepreload" href="chunk-FUOEIWU5.js"><link rel="modulepreload" href="chunk-SV6DDNYN.js"><link rel="modulepreload" href="chunk-IW3TEOHX.js"><script src="main.js" type="module"></script>

<script id="ng-state" type="application/json">{"__nghData__":[{"t":{"0":"t0"},"c":{"0":[]}},{},{"t":{"0":"t4"},"c":{"0":[]}},{"n":{"2":"hfn","5":"hfn2"}},{"n":{"2":"hfn2","5":"hfn3"}},{"t":{"18":"t5","22":"t6","26":"t7","30":"t8","53":"t9"},"c":{"18":[{"i":"t5","r":1,"n":{"1":"0f"}}],"22":[],"26":[],"30":[],"53":[{"i":"t9","r":1,"x":6}]},"n":{"86":"85f"}},{"n":{"1":"hfn","7":"5fn"},"t":{"7":"t10"},"c":{"7":[]}},{"t":{"4":"t11"},"c":{"4":[{"i":"t11","r":1}]}},{"n":{"50":"49f","64":"63f","78":"77f","135":"134f","136":"135f2","138":"134fnf3","141":"140f","142":"141f2","144":"140fnf3","147":"146f","148":"147f2","150":"146fnf3","163":"162f"},"c":{"134":[],"140":[],"146":[]}},{"n":{"20":"19f","75":"74f","99":"98f","104":"103f","128":"127f","133":"132f","157":"156f","162":"161f","186":"185f"}},{"n":{"1":"0f","11":"10f","39":"38f","65":"64f","92":"91fnf","95":"94fn","96":"95f","97":"94fn2f","100":"99fn","101":"100f","102":"99fn2f","106":"105f","123":"122fn","124":"123f","125":"122fn2f","128":"127fnf","131":"130fn","132":"131f","133":"130fn2f"},"c":{"8":[],"36":[],"62":[]},"d":[14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87]},{"t":{"1":"t3","2":"t12","3":"t13","4":"t14","5":"t15","6":"t16"},"c":{"1":[{"i":"t3","r":1}],"2":[],"3":[],"4":[],"5":[],"6":[]}},{"t":{"0":"t1","1":"t2"},"c":{"0":[],"1":[{"i":"t2","r":1,"c":{"2":[{"i":"c3857574837","r":1}]}}]}}]}</script></body></html>`;