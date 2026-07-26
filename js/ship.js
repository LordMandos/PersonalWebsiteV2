(function () {
  var STOPS = [0, 14, 15, 16, 17, 18, 19, 20, 21];
  var POSITIONS = [3, 15, 26.7, 38.4, 50.1, 61.9, 73.6, 85.3, 97];

  var FLAGS = {
    us: '<rect x="36" y="4" width="18" height="11" fill="#B22234"/>' +
        '<rect x="36" y="5.6" width="18" height="1.6" fill="#fff"/>' +
        '<rect x="36" y="8.8" width="18" height="1.6" fill="#fff"/>' +
        '<rect x="36" y="12" width="18" height="1.4" fill="#fff"/>' +
        '<rect x="36" y="4" width="8" height="6" fill="#3C3B6E"/>',
    mx: '<rect x="36" y="4" width="6" height="11" fill="#006341"/>' +
        '<rect x="42" y="4" width="6" height="11" fill="#fff"/>' +
        '<rect x="48" y="4" width="6" height="11" fill="#CE1126"/>',
    se: '<rect x="36" y="4" width="18" height="11" fill="#006AA7"/>' +
        '<rect x="42" y="4" width="3" height="11" fill="#FECC00"/>' +
        '<rect x="36" y="8" width="18" height="3" fill="#FECC00"/>'
  };

  function countryForAge(age) {
    if (age <= 13) return 'us';
    if (age === 14 || age === 15) return 'mx';
    if (age === 16 || age === 17) return 'se';
    return 'us';
  }

  function shipSVG(country) {
    return '<svg viewBox="-6 0 102 46" fill="none" stroke="currentColor">' +
      '<path d="M8 30 Q45 40 82 30 Q45 23 8 30 Z" fill="currentColor" stroke="none"/>' +
      '<path d="M82 30 Q93 25 93 13 Q93 4 82 3" stroke-width="1.3"/>' +
      '<path d="M8 30 Q-3 25 -3 13 Q-3 4 8 3" stroke-width="1.3"/>' +
      '<line x1="45" y1="25" x2="45" y2="6" stroke-width="1.4"/>' +
      '<line x1="36" y1="8" x2="54" y2="8" stroke-width="1.2"/>' +
      '<g stroke="none">' + FLAGS[country] + '</g>' +
      '</svg>';
  }

  var data = {
    0: {
      desc: 'planning',
      projects: []
    },
    14: {
      desc: '',
      projects: [
        { title: 'Sneaker reselling', desc: "My first venture, and my first big win was getting a hold of the Travis Scott Jordan 1s when they dropped.", tags: ['Resale'] }
      ]
    },
    15: {
      desc: '',
      projects: [
        { title: 'Into crypto', desc: 'Got into crypto blindly, purchasing Chainlink and Ethereum using sneaker earnings. You can check the charts for the rest of the story.', tags: ['Crypto'] }
      ]
    },
    16: {
      desc: '',
      projects: [
        { title: 'Trading Server', desc: 'Founded a discord server where I connected 2 friends who developed an NFT trading bot. Together we found arbitrage opportunities between Blur and OpenSea and generated a <a href="https://lordmandos.github.io/Personal-Website/assets/blur.png" target="_blank" rel="noopener">significant</a> amount in profits.', tags: ['Discord', 'NFT', 'Trading'] }
      ]
    },
    17: {
      desc: '',
      projects: [
        { title: 'IB Program', desc: 'Higher levels in Physics, Business Management, and Philosophy at SSHL.', tags: ['SSHL', 'IB'] },
        { title: 'Channel Acquisition & Resale', desc: "Acquired the well-established 500k subscriber @CinemaClipsAi YouTube channel and successfully resold it at a 66.67% profit margin, evaluating potential, negotiating, enhancing value, and marketing to buyers.", tags: ['YouTube', 'Resale'] }
      ]
    },
    18: {
      desc: '',
      projects: [
        { title: 'Crypto Sentiment Bot', desc: 'Used GPT to build a crypto sentiment bot in JavaScript that scans and filters tweets from a curated list of 30 successful crypto traders, sorting the past 24 hours into bearish or bullish categories and identifying mentioned coins. Generated <a href="https://lordmandos.github.io/Personal-Website/assets/Demo2.jpg" target="_blank" rel="noopener">$500</a> profit so far (paper account).', tags: ['JavaScript', 'GPT'] },
        { title: 'JesusAI + Meow Moments AI', desc: 'Started two YouTube channels, grew both past 1,000 subscribers within three weeks. JesusAI went on to reach 10,000 subscribers within the month.', tags: ['YouTube', 'Content'] },
        { title: 'IB Graduate → MSU', desc: 'Graduated IB and enrolled at Michigan State University as a materials engineer.', tags: ['MSU', 'Materials Engineering'] }
      ]
    },
    19: {
      desc: '',
      projects: [
        { title: 'TikTok Shop Owner', desc: 'Created a t-shirt brand and started a TikTok shop with my roommate at university. Within the first 2 months the shop did 13 thousand in revenue and gained over 2 million views on TikTok.', tags: ['TikTok Shop', 'E-commerce'] },
        { title: 'Perplexity Partnership', desc: 'Partnered with Perplexity as the on-campus ambassador for MSU, hosting events showcasing their Comet browser product.', tags: ['Perplexity'] }
      ]
    },
    20: {
      desc: '',
      projects: [
        { title: 'MSU → NYU Tandon', desc: 'Transferred to NYU Tandon as an applied physics major.', tags: ['NYU Tandon', 'Applied Physics'] },
        { title: 'T4P', desc: 'Group that makes tools to profit off prediction markets and the <a href="blog.html">degen trade</a>.', tags: ['Polymarket', 'Prediction Markets'], link: '#', linkLabel: 'Website coming soon' },
        { title: 'Polymarket Partnership', desc: 'Partnered with Polymarket as an affiliate, helping onboard users.', tags: ['Polymarket'] }
      ]
    },
    21: {
      desc: 'Hopefully good.',
      projects: [
        { title: 'More to come', desc: 'This section updates as new milestones land.', tags: ['In progress'] }
      ]
    }
  };

  // Assign a global, continuously-incrementing number to every project
  // in chronological order, so numbering never resets to 01 within an age.
  var counter = 0;
  STOPS.forEach(function (age) {
    data[age].projects.forEach(function (p) {
      counter += 1;
      p.n = counter < 10 ? '0' + counter : String(counter);
    });
  });

  document.addEventListener('DOMContentLoaded', function () {
    var slider = document.getElementById('age-slider');
    var shipIcon = document.getElementById('ship-icon');
    var eyebrow = document.getElementById('age-eyebrow');
    var title = document.getElementById('age-title');
    var desc = document.getElementById('age-desc');
    var grid = document.getElementById('project-grid');
    var labelSpans = document.querySelectorAll('.ship-labels span');

    if (!slider) return;

    function render(idx) {
      var age = STOPS[idx];
      var entry = data[age];

      labelSpans.forEach(function (el) {
        el.classList.toggle('active', Number(el.dataset.age) === age);
      });

      shipIcon.style.left = POSITIONS[idx] + '%';
      shipIcon.innerHTML = shipSVG(countryForAge(age));

      eyebrow.textContent = 'selected age';
      title.textContent = age === 0 ? 'Age 0' : 'Age ' + age;

      if (age === 0) {
        desc.textContent = '';
        grid.innerHTML = '<p class="age-loading">planning</p>';
        return;
      }

      desc.textContent = entry.desc || '';
      grid.innerHTML = entry.projects.map(function (p) {
        var linkHtml = p.link ? '<p><a href="' + p.link + '" style="text-decoration: underline;">' + (p.linkLabel || 'link') + '</a></p>' : '';
        return '<div class="project-card">' +
          '<div class="project-num">' + p.n + '</div>' +
          '<h3>' + p.title + '</h3>' +
          '<p>' + p.desc + '</p>' +
          linkHtml +
          '<div class="tag-row">' + p.tags.map(function (t) { return '<span class="tag">' + t + '</span>'; }).join('') + '</div>' +
          '</div>';
      }).join('');
    }

    slider.addEventListener('input', function () {
      render(Number(slider.value));
    });

    render(Number(slider.value));
  });
})();
