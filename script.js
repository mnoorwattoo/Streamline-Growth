/*
   Streamline Growth Partners - Interactive Scripts
   Features: Header scroll logic, Mobile navigation, Growth Engine flow animator, 
             Interactive ROI Calculator, Retainer plan toggle, and Multi-Step Lead Audit Form.
*/

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. HEADER & MOBILE NAVIGATION
     ========================================================================== */
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', !isExpanded);
    mainNav.style.display = isExpanded ? 'none' : 'flex';
    
    // Quick stylings for responsive slide-down
    if (!isExpanded) {
      mainNav.setAttribute('style', `
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 70px;
        left: 0;
        width: 100%;
        background: rgba(8, 15, 32, 0.98);
        border-bottom: 1px solid var(--card-border);
        padding: 2rem;
        gap: 1.5rem;
        z-index: 999;
      `);
    } else {
      mainNav.removeAttribute('style');
    }
  });

  // Close mobile menu on nav link click
  const navLinks = document.querySelectorAll('.nav-link, #main-nav .btn');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        menuToggle.setAttribute('aria-expanded', 'false');
        mainNav.removeAttribute('style');
      }
    });
  });


  /* ==========================================================================
     2. DYNAMIC GROWTH ENGINE SIMULATOR
     ========================================================================== */
  const nodes = document.querySelectorAll('.engine-node');
  const detailsTitle = document.getElementById('details-title');
  const detailsDesc = document.getElementById('details-desc');
  const pathAdsToAuto = document.getElementById('path-ads-to-auto');
  const pathAutoToOps = document.getElementById('path-auto-to-ops');

  const stageDetails = {
    'traffic-ads': {
      title: 'Front-End Ad Scaling Campaigns',
      desc: 'Our acquisition campaigns target high-ticket keywords and profiles on Meta, Google, and LinkedIn. We run precision split-testing and capture crucial UTM tracking codes. This stage activates the first database pipeline connector.',
      paths: ['ads']
    },
    'traffic-social': {
      title: 'Brand, Content & Short-Form Video',
      desc: 'We publish high-tier custom graphics and thought leadership content to build credibility. By managing short-form video explainers, we educate target prospects. Warm organic leads are queued up for data integration.',
      paths: ['ads']
    },
    'automation': {
      title: 'Active Automation Bridge (Make & Zapier)',
      desc: 'No manual copy-pasting. Custom automation flows capture lead data in real-time, clean it, format formatting, and synchronize it across multiple endpoints. Connects both paid/organic traffic sources and your internal CRMs.',
      paths: ['ads', 'ops']
    },
    'ops-crm': {
      title: 'Monday.com & GoHighLevel Workflows',
      desc: 'Leads are instantly logged into your CRM with accurate source attribution. Pipeline dashboard numbers update in real-time, alert triggers notify your sales executives, and custom sequences launch instantly to maximize close rates.',
      paths: ['ops']
    },
    'ops-support': {
      title: 'Dedicated Virtual Assistant Operations',
      desc: 'Every tier includes allocated VA hours. Our trained VAs handle database cleanup, phone enrichment, abandoned-cart follow-ups, and calendar bookings, ensuring no opportunity drops out of your growth pipeline.',
      paths: ['ops']
    }
  };

  function updateFlowPaths(activePaths) {
    // Reset path states
    pathAdsToAuto.classList.remove('active');
    pathAutoToOps.classList.remove('active');

    // Trigger paths depending on which node is active
    if (activePaths.includes('ads')) {
      pathAdsToAuto.classList.add('active');
    }
    if (activePaths.includes('ops')) {
      pathAutoToOps.classList.add('active');
    }
  }

  // Pre-activate flow lines for the default stage
  updateFlowPaths(['ads']);

  nodes.forEach(node => {
    node.addEventListener('click', () => {
      // Clear previous active nodes
      nodes.forEach(n => n.classList.remove('active'));
      
      // Activate clicked node
      node.classList.add('active');
      
      // Update details content
      const stage = node.getAttribute('data-stage');
      const info = stageDetails[stage];
      
      if (info) {
        detailsTitle.textContent = info.title;
        detailsDesc.textContent = info.desc;
        updateFlowPaths(info.paths);
      }
    });
  });





  /* ==========================================================================
     4. RETAINER PRICING TIERS TOGGLE (MONTHLY VS YEARLY COMMIT)
     ========================================================================== */
  const pricingToggle = document.getElementById('pricing-toggle');
  const labelMonthly = document.getElementById('label-monthly');
  const labelYearlyCommit = document.getElementById('label-yearly-commit');

  const priceGrowthVal = document.getElementById('price-growth-val');
  const priceProVal = document.getElementById('price-pro-val');
  const priceEliteVal = document.getElementById('price-elite-val');

  // Plan Prices (Monthly Base Retainers)
  const prices = {
    monthly: { growth: 796, pro: 1396, elite: 2196 },
    yearlyCommitDiscount: 0.85 // 15% discount
  };

  pricingToggle.addEventListener('change', () => {
    const isYearlyCommit = pricingToggle.checked;
    
    if (isYearlyCommit) {
      labelMonthly.classList.remove('active');
      labelYearlyCommit.classList.add('active');

      priceGrowthVal.textContent = Math.round(prices.monthly.growth * prices.yearlyCommitDiscount).toLocaleString();
      priceProVal.textContent = Math.round(prices.monthly.pro * prices.yearlyCommitDiscount).toLocaleString();
      priceEliteVal.textContent = Math.round(prices.monthly.elite * prices.yearlyCommitDiscount).toLocaleString();
    } else {
      labelMonthly.classList.add('active');
      labelYearlyCommit.classList.remove('active');

      priceGrowthVal.textContent = prices.monthly.growth.toLocaleString();
      priceProVal.textContent = prices.monthly.pro.toLocaleString();
      priceEliteVal.textContent = prices.monthly.elite.toLocaleString();
    }
  });


  /* ==========================================================================
     5. MULTI-STEP LEAD AUDIT FORM VALIDATION
     ========================================================================== */
  const form = document.getElementById('growth-audit-form');
  const formWrapper = document.getElementById('lead-form-wrapper');
  const successPanel = document.getElementById('form-success-panel');
  const btnPrev = document.getElementById('btn-form-prev');
  const btnNext = document.getElementById('btn-form-next');
  const btnReset = document.getElementById('btn-form-reset');

  const stepPanels = document.querySelectorAll('.form-step-panel');
  const stepDots = document.querySelectorAll('.form-step-dot');
  const progressBar = document.getElementById('step-indicator-bar');

  let currentStep = 1;
  const totalSteps = stepPanels.length;

  function updateFormUI() {
    // Show/Hide Panels
    stepPanels.forEach(panel => {
      const panelStep = parseInt(panel.getAttribute('data-step'));
      if (panelStep === currentStep) {
        panel.classList.add('active');
      } else {
        panel.classList.remove('active');
      }
    });

    // Update Dots Status
    stepDots.forEach((dot, index) => {
      const dotStep = index + 1;
      if (dotStep === currentStep) {
        dot.className = 'form-step-dot active';
      } else if (dotStep < currentStep) {
        dot.className = 'form-step-dot completed';
      } else {
        dot.className = 'form-step-dot';
      }
    });

    // Update Progress Bar width
    const percentage = ((currentStep - 1) / (totalSteps - 1)) * 100;
    progressBar.style.width = `${percentage}%`;
    document.getElementById('form-progress-indicator').setAttribute('aria-valuenow', percentage);

    // Update Navigation Buttons visibility & label
    if (currentStep === 1) {
      btnPrev.style.visibility = 'hidden';
    } else {
      btnPrev.style.visibility = 'visible';
    }

    if (currentStep === totalSteps) {
      btnNext.textContent = 'Submit Request';
    } else {
      btnNext.textContent = 'Next Step';
    }
  }

  function validateStep(step) {
    const activePanel = document.querySelector(`.form-step-panel[data-step="${step}"]`);
    const inputs = activePanel.querySelectorAll('input[required], select[required]');
    let isValid = true;

    // Reset previous input borders
    inputs.forEach(input => {
      input.style.borderColor = '';
      
      if (!input.checkValidity()) {
        isValid = false;
        input.style.borderColor = '#EF4444'; // Red border on error
      }
    });

    return isValid;
  }

  btnNext.addEventListener('click', () => {
    // Validate current step before proceeding
    if (!validateStep(currentStep)) {
      return;
    }

    if (currentStep < totalSteps) {
      currentStep++;
      updateFormUI();
    } else {
      // Handle form submission logic
      handleFormSubmit();
    }
  });

  btnPrev.addEventListener('click', () => {
    if (currentStep > 1) {
      currentStep--;
      updateFormUI();
    }
  });

  function handleFormSubmit() {
    // Extract info if needed
    const nameVal = document.getElementById('contact-name').value;
    const companyVal = document.getElementById('company-name').value;
    console.log(`Lead Captured: ${nameVal} from ${companyVal}`);

    // Transition to success screen
    form.style.display = 'none';
    progressBar.style.width = '100%';
    stepDots.forEach(dot => dot.className = 'form-step-dot completed');
    successPanel.style.display = 'block';
  }

  btnReset.addEventListener('click', () => {
    // Reset Form Fields
    form.reset();
    
    // Reset Step State
    currentStep = 1;
    form.style.display = 'block';
    successPanel.style.display = 'none';
    updateFormUI();
  });

  // Pre-initialize Step UI
  updateFormUI();

});
