/* ==========================================================================
   Benz IT Services - shared behaviour
   Injects the navbar/footer, then wires up page interactions.
   ========================================================================== */
(function ($) {
    'use strict';

    document.documentElement.classList.add('js-enabled');

    var NAV_LINKS = [
        { page: 'home', href: 'index.html', label: 'Home' },
        { page: 'about', href: 'about.html', label: 'About' },
        { page: 'services', href: 'services.html', label: 'Services' },
        { page: 'salesforce', href: 'salesforce.html', label: 'Salesforce' },
        { page: 'solutions', href: 'salesforce-solutions.html', label: 'Solutions' },
        { page: 'faq', href: 'faq.html', label: 'FAQ' },
        { page: 'contact', href: 'contact.html', label: 'Contact' }
    ];

    // Maps ?service= values to the contact form dropdown options.
    var SERVICE_PARAM_MAP = {
        'salesforce': 'Salesforce Development',
        'web': 'Web Development',
        'it-support': 'IT Support',
        'support': 'IT Support',
        'it-training': 'IT Training',
        'training': 'IT Training',
        'software': 'Software Development',
        'other': 'Other Services'
    };

    var OTHER_SERVICE_VALUE = 'Other Services';
    var EMAIL_PATTERN = /^[^\s@]+@(?!.*\.\.)[^\s@.][^\s@]*\.[^\s@.]{2,}$/;
    var PHONE_PATTERN = /^\+?[0-9\s().-]{6,20}(\s*(x|ext\.?|extension|#)\s*\d{1,6})?$/i;

    function currentPage() {
        if (document.body.dataset.page) {
            return document.body.dataset.page;
        }
        var file = window.location.pathname.split('/').pop() || 'index.html';
        var match = NAV_LINKS.filter(function (link) { return link.href === file; })[0];
        return match ? match.page : 'home';
    }

    function renderNavbar(activePage) {
        var items = NAV_LINKS.map(function (link) {
            var isActive = link.page === activePage;
            return '<li class="nav-item' + (isActive ? ' active' : '') + '">' +
                '<a class="nav-link" href="' + link.href + '"' + (isActive ? ' aria-current="page"' : '') + '>' +
                link.label + (isActive ? ' <span class="sr-only">(current)</span>' : '') +
                '</a></li>';
        }).join('');

        return '<nav class="navbar navbar-expand-lg navbar-dark bg-dark fixed-top site-navbar" id="mainNav">' +
            '<div class="container">' +
            '<a class="navbar-brand" href="index.html"><img src="benzLogo.jpg" alt="Benz IT Services Logo"></a>' +
            '<button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarResponsive" ' +
            'aria-controls="navbarResponsive" aria-expanded="false" aria-label="Toggle navigation">' +
            '<span class="navbar-toggler-icon"></span></button>' +
            '<div class="collapse navbar-collapse" id="navbarResponsive">' +
            '<ul class="navbar-nav ml-auto">' + items + '</ul>' +
            '</div></div></nav>';
    }

    function renderFooter() {
        var year = new Date().getFullYear();
        var quickLinks = NAV_LINKS.map(function (link) {
            return '<li><a href="' + link.href + '">' + link.label + '</a></li>';
        }).join('');

        return '<footer class="site-footer">' +
            '<div class="container">' +
            '<div class="row">' +
            '<div class="col-lg-4 mb-4">' +
            '<img src="benzLogo.jpg" alt="Benz IT Services Logo" class="footer-logo">' +
            '<p>Innovative IT solutions from Tasmania, Australia &mdash; specialising in Salesforce development, ' +
            'web and software development, IT support and training.</p>' +
            '</div>' +
            '<div class="col-6 col-lg-2 mb-4"><h5>Explore</h5><ul>' + quickLinks + '</ul></div>' +
            '<div class="col-6 col-lg-3 mb-4"><h5>Services</h5><ul>' +
            '<li><a href="salesforce.html">Salesforce Development</a></li>' +
            '<li><a href="services.html#web-development">Web Development</a></li>' +
            '<li><a href="services.html#it-support">IT Support</a></li>' +
            '<li><a href="services.html#it-training">IT Training</a></li>' +
            '<li><a href="services.html#software-development">Software Development</a></li>' +
            '<li><a href="services.html#other-services">Cloud &amp; Consulting</a></li>' +
            '</ul></div>' +
            '<div class="col-lg-3 mb-4"><h5>Get in Touch</h5>' +
            '<p><i class="fas fa-map-marker-alt mr-2" aria-hidden="true"></i>Tasmania, Australia</p>' +
            '<p><i class="fas fa-globe mr-2" aria-hidden="true"></i>benzitservices.com</p>' +
            '<a href="contact.html" class="btn btn-cta btn-sm mt-2">Contact Us</a>' +
            '</div>' +
            '</div>' +
            '<div class="footer-bottom text-center">&copy; ' + year + ' Benz IT Services. All rights reserved.</div>' +
            '</div></footer>' +
            '<button type="button" class="back-to-top" id="backToTop" aria-label="Back to top">' +
            '<i class="fas fa-arrow-up" aria-hidden="true"></i></button>';
    }

    function injectLayout() {
        var page = currentPage();
        var header = document.getElementById('site-header');
        var footer = document.getElementById('site-footer');
        if (header) {
            header.outerHTML = renderNavbar(page);
        }
        if (footer) {
            footer.outerHTML = renderFooter();
        }
    }

    function initScrollEffects() {
        var nav = document.getElementById('mainNav');
        var backToTop = document.getElementById('backToTop');

        function onScroll() {
            var y = window.pageYOffset || document.documentElement.scrollTop;
            if (nav) {
                nav.classList.toggle('navbar-shrink', y > 50);
            }
            if (backToTop) {
                backToTop.classList.toggle('show', y > 400);
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        if (backToTop) {
            backToTop.addEventListener('click', function () {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }

    function initMobileMenu() {
        var $menu = $('#navbarResponsive');

        // Collapse the mobile menu after choosing a link or tapping outside it.
        $menu.on('click', '.nav-link', function () {
            if ($menu.hasClass('show')) {
                $menu.collapse('hide');
            }
        });

        $(document).on('click', function (event) {
            if ($menu.hasClass('show') && !$(event.target).closest('#mainNav').length) {
                $menu.collapse('hide');
            }
        });
    }

    function initFadeIn() {
        var elements = document.querySelectorAll('.fade-in');
        if (!elements.length) {
            return;
        }

        if (!('IntersectionObserver' in window)) {
            Array.prototype.forEach.call(elements, function (el) { el.classList.add('visible'); });
            return;
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

        Array.prototype.forEach.call(elements, function (el) { observer.observe(el); });
    }

    function getQueryParam(name) {
        if (window.URLSearchParams) {
            return new URLSearchParams(window.location.search).get(name);
        }
        var match = new RegExp('[?&]' + name + '=([^&#]*)').exec(window.location.search);
        return match ? decodeURIComponent(match[1].replace(/\+/g, ' ')) : null;
    }

    function setFieldError($field, message) {
        $field.addClass('is-invalid').attr('aria-invalid', 'true');
        $field.siblings('.invalid-feedback').text(message);
    }

    function clearFieldError($field) {
        $field.removeClass('is-invalid').removeAttr('aria-invalid');
    }

    function initContactForm() {
        var $form = $('#contact-form');
        if (!$form.length) {
            return;
        }

        var $service = $('#service');
        var $otherGroup = $form.find('.other-services');
        var $otherInput = $('#otherService');

        function toggleOtherServices() {
            var isOther = $service.val() === OTHER_SERVICE_VALUE;
            $otherGroup.toggle(isOther);
            $otherInput.prop('required', isOther);
            if (!isOther) {
                $otherInput.val('');
                clearFieldError($otherInput);
            }
        }

        // Pre-select the service from ?service= (e.g. contact.html?service=salesforce).
        var requested = getQueryParam('service');
        if (requested) {
            var key = requested.toLowerCase().trim();
            var value = SERVICE_PARAM_MAP[key];
            if (!value) {
                $service.find('option').each(function () {
                    if (this.value && this.value.toLowerCase() === key) {
                        value = this.value;
                    }
                });
            }
            if (value) {
                $service.val(value);
            }
        }

        $service.on('change', toggleOtherServices);
        toggleOtherServices();

        $form.on('input change', '.form-control', function () {
            clearFieldError($(this));
        });

        function validate() {
            var valid = true;
            var $name = $('#name');
            var $email = $('#email');
            var $phone = $('#phone');

            [$name, $email, $phone, $service, $otherInput].forEach(clearFieldError);

            if (!$.trim($name.val())) {
                setFieldError($name, 'Please enter your name.');
                valid = false;
            }

            var email = $.trim($email.val());
            if (!email) {
                setFieldError($email, 'Please enter your email address.');
                valid = false;
            } else if (!EMAIL_PATTERN.test(email)) {
                setFieldError($email, 'Please enter a valid email address (e.g. name@example.com).');
                valid = false;
            }

            var phone = $.trim($phone.val());
            if (phone && !PHONE_PATTERN.test(phone)) {
                setFieldError($phone, 'Please enter a valid phone number.');
                valid = false;
            }

            if (!$service.val()) {
                setFieldError($service, 'Please select a service.');
                valid = false;
            }

            if ($service.val() === OTHER_SERVICE_VALUE && !$.trim($otherInput.val())) {
                setFieldError($otherInput, 'Please tell us which service you need.');
                valid = false;
            }

            return valid;
        }

        $form.on('submit', function (event) {
            event.preventDefault();
            if (!validate()) {
                $form.find('.is-invalid').first().trigger('focus');
                return;
            }
            $('#submissionModal').modal('show');
        });

        $('#submissionModal').on('hidden.bs.modal', function () {
            $form[0].reset();
            $form.find('.is-invalid').each(function () { clearFieldError($(this)); });
            toggleOtherServices();
        });
    }

    $(function () {
        injectLayout();
        initScrollEffects();
        initMobileMenu();
        initFadeIn();
        initContactForm();
    });
})(jQuery);
