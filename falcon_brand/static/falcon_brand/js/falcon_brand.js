/**
 * Falcon-i Document Management System — Official Corporate Client Script
 * Reference: https://falconitracking.com
 */
(function() {
    'use strict';

    function applyFalconBranding() {
        // 1. After-login navbar brand: show falcon-navbar-logo.png (from falcon-i (1).png) and 'Falcon-i Pvt Ltd'
        var brandLinks = document.querySelectorAll('.navbar-brand, .mayan-navbar-brand');
        brandLinks.forEach(function(brandLink) {
            var logoIcon = brandLink.querySelector('.icon-mayan-edms-logo');
            if (logoIcon) {
                logoIcon.style.display = 'none';
            }
            var existingLogo = brandLink.querySelector('.falcon-navbar-logo');
            if (!existingLogo) {
                var img = document.createElement('img');
                img.className = 'falcon-navbar-logo me-2';
                img.src = '/static/falcon_brand/img/falcon-navbar-logo.png';
                img.alt = 'Falcon-i';
                img.style.height = '38px';
                img.style.width = 'auto';
                img.style.verticalAlign = 'middle';
                brandLink.insertBefore(img, brandLink.firstChild);
            } else {
                existingLogo.src = '/static/falcon_brand/img/falcon-navbar-logo.png';
            }

            // Replace any residual "Mayan EDMS" text in navbar brand with "Falcon-i Pvt Ltd"
            for (var i = 0; i < brandLink.childNodes.length; i++) {
                var node = brandLink.childNodes[i];
                if (node.nodeType === Node.TEXT_NODE && node.nodeValue) {
                    if (node.nodeValue.indexOf('Mayan EDMS') !== -1 || node.nodeValue.indexOf('Mayan') !== -1) {
                        node.nodeValue = ' Falcon-i Pvt Ltd';
                    }
                }
            }
        });

        // 2. Favicon
        var existingFavicons = document.querySelectorAll("link[rel*='icon']");
        var hasFalconFavicon = false;
        existingFavicons.forEach(function(fav) {
            if (fav.href.indexOf('falcon_brand') !== -1) {
                hasFalconFavicon = true;
            } else {
                fav.remove();
            }
        });

        if (!hasFalconFavicon) {
            var newFav = document.createElement('link');
            newFav.rel = 'icon';
            newFav.type = 'image/png';
            newFav.href = '/static/falcon_brand/img/favicon.png';
            document.head.appendChild(newFav);
        }

        // 3. Move Falcon-i brand heading into login form left column
        var brandHeader = document.querySelector('.falcon-login-top-brand');
        var loginForm = document.querySelector('#body-plain .content.login form');
        if (brandHeader && loginForm && brandHeader.nextElementSibling !== loginForm) {
            loginForm.parentNode.insertBefore(brandHeader, loginForm);
        }

        // 4. Update login page illustration banner to login-header.jpg
        var loginImage = document.getElementById('authentication-login-image-top');
        if (loginImage && loginImage.src.indexOf('login-header.jpg') === -1) {
            loginImage.src = '/static/falcon_brand/img/login-header.jpg';
        }

        // 5. Completely hide any "Roberto Rosario" copyright text & horizontal lines
        var allParas = document.querySelectorAll('#body-plain p, .content.login p, footer p');
        allParas.forEach(function(p) {
            if (p.innerText && (p.innerText.indexOf('Roberto Rosario') !== -1 || p.innerText.indexOf('Mayan') !== -1)) {
                p.style.display = 'none';
            }
        });
        var allHrs = document.querySelectorAll('#body-plain hr, .content.login hr');
        allHrs.forEach(function(hr) {
            hr.style.display = 'none';
        });

        // 6. Ensure exact Falcon-i footer is placed directly below the Login form/button
        if (loginForm && !document.querySelector('.falcon-official-footer')) {
            var footerDiv = document.createElement('div');
            footerDiv.className = 'falcon-official-footer text-center';
            footerDiv.style.cssText = 'margin-top: 2rem !important; clear: both; display: block;';
            footerDiv.innerHTML = '<p class="mb-1" style="font-size: 0.88rem; font-weight: 500; color: #374151; margin-bottom: 4px !important;">&copy; 2026 Falcon-i (Pvt.) Ltd. All Rights Reserved</p>' +
                '<p class="mb-0" style="font-size: 0.88rem;">' +
                '<a href="https://falconitracking.com/" target="_blank" style="color: #F16021; text-decoration: none; font-weight: 500;">Terms</a> - ' +
                '<a href="https://falconitracking.com/" target="_blank" style="color: #F16021; text-decoration: none; font-weight: 500;">Privacy</a>' +
                '</p>';
            loginForm.parentNode.appendChild(footerDiv);
        }

        // 7. Change button text to 'Login'
        var loginBtn = document.querySelector('#body-plain .btn-primary');
        if (loginBtn) {
            var btnText = loginBtn.innerText || loginBtn.textContent;
            if (btnText.indexOf('Sign in') !== -1 || btnText.indexOf('Confirm') !== -1) {
                loginBtn.innerHTML = 'Login';
            }
        }
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyFalconBranding);
    } else {
        applyFalconBranding();
    }

    // Hook into Mayan partial navigation events
    if (window.jQuery) {
        window.jQuery(document).on('partialNavigation.success ajaxComplete', function() {
            setTimeout(applyFalconBranding, 50);
        });
    }

    window.addEventListener('load', applyFalconBranding);

    console.log('%c Falcon-i %c Document Management System ', 
        'background: #F16021; color: #ffffff; font-weight: bold; font-size: 12px; padding: 4px 8px; border-radius: 4px 0 0 4px;',
        'background: #1B1B28; color: #F16021; font-weight: bold; font-size: 12px; padding: 4px 8px; border-radius: 0 4px 4px 0;'
    );
})();
