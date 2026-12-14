const A='/assets/ryvont/';
const capabilities=[
 ['Custom Software Development','custom-software-development','Purpose-built applications designed around your workflows, customers, and long-term goals.','studio/svc-custom-software.jpg'],
 ['Web Application Development','web-application-development','Fast, secure web applications that bring your product and operations online.','studio/svc-web-application.jpg'],
 ['Mobile App Development','mobile-app-development','iOS and Android applications designed for useful, polished mobile experiences.','studio/svc-mobile-app.jpg'],
 ['AI & Machine Learning','ai-machine-learning','Practical AI and machine learning capabilities integrated into software products.','studio/svc-ai-ml.jpg'],
 ['SaaS Product Development','saas-development','Scalable SaaS products, from product discovery and MVP through launch and growth.','studio/svc-saas.jpg'],
 ['Cloud Solutions','cloud-solutions','Cloud architecture, migration, and optimization for secure and dependable systems.','studio/svc-cloud.jpg'],
 ['UI/UX Design','ui-ux-design','Research-led product design that makes complex tools feel clear and intuitive.','studio/svc-ui-ux.jpg'],
 ['Product Engineering','product-engineering','Turn a product vision into a maintainable roadmap and production-ready software.','studio/svc-product-engineering.jpg'],
 ['MVP Development','mvp-development','Validate a product idea with a focused MVP designed for real user feedback.','studio/svc-mvp.jpg'],
 ['API Development & Integration','api-development-integration','Connect platforms and build reliable APIs that let your systems work together.','studio/svc-api.jpg'],
 ['Enterprise Software','enterprise-software','Modernize internal platforms and simplify complex business workflows.','studio/svc-enterprise.jpg'],
 ['E-Commerce Development','ecommerce-development','Customer-friendly commerce experiences with dependable catalog, checkout, and order flows.','studio/svc-ecommerce.jpg'],
 ['Custom CRM Development','crm-development','Customer platforms shaped around how your sales and service teams actually work.','studio/svc-crm.jpg'],
 ['ERP Software Development','erp-development','Integrated business systems that connect finance, operations, and reporting.','studio/svc-erp.jpg'],
 ['Software Modernization','software-modernization','Improve legacy applications with a practical, phased modernization plan.','studio/svc-modernization.jpg'],
 ['DevOps & Automation','devops-automation','Automate delivery and improve the reliability of your development workflow.','studio/svc-devops.jpg'],
 ['Quality Assurance & Testing','quality-assurance-testing','Functional, performance, and usability testing that helps teams ship with confidence.','studio/svc-qa.jpg'],
 ['Data Engineering & Analytics','data-engineering-analytics','Organize data pipelines and reporting into a foundation for better decisions.','studio/svc-data-analytics.jpg'],
 ['Generative AI Solutions','generative-ai-solutions','Explore generative AI features with attention to user experience and practical value.','studio/svc-generative-ai.jpg'],
 ['Chatbot Development','chatbot-development','Conversational interfaces for customer support, internal knowledge, and product experiences.','studio/svc-chatbot.jpg'],
 ['Dedicated Development Teams','dedicated-development-teams','Add a focused software team to support your product roadmap and delivery needs.','studio/svc-dedicated-teams.jpg'],
 ['IT Staff Augmentation','it-staff-augmentation','Extend your in-house engineering team with complementary technical skills.','studio/svc-staff-augmentation.jpg'],
 ['Software Consulting','software-consulting','Get help with architecture, product planning, technical choices, and delivery strategy.','studio/svc-consulting.jpg'],
 ['Cybersecurity Engineering','cybersecurity-engineering','Build security reviews and resilient practices into software development.','studio/svc-cybersecurity.jpg'],
 ['Software Development Outsourcing','software-development-outsourcing','Extend delivery capacity with an experienced software development partner.','studio/svc-outsourcing.jpg'],
 ['Hire Software Developers','hire-software-developers','Add software engineering skills to your team for a project or product roadmap.','studio/svc-hire-developers.jpg'],
 ['iOS App Development','ios-app-development','Build native iPhone and iPad applications around your product and customer needs.','studio/svc-ios.jpg'],
 ['Android App Development','android-app-development','Create Android applications with useful, consistent mobile experiences.','studio/svc-android.jpg'],
 ['Cross-Platform Development','cross-platform-development','Deliver mobile experiences across platforms while sharing the right parts of the codebase.','studio/svc-cross-platform.jpg'],
 ['Generative AI Consulting','generative-ai-consulting','Explore practical generative AI opportunities and define a product-ready implementation plan.','studio/svc-generative-ai-consulting.jpg'],
 ['Machine Learning Development','machine-learning-development','Develop machine learning capabilities to support product and operational use cases.','studio/svc-machine-learning.jpg'],
 ['AI Chatbot Development','ai-chatbot-development','Build conversational software for customer support, internal knowledge, and product help.','studio/svc-ai-chatbot.jpg'],
 ['Face Recognition AI','face-recognition-ai','Develop image analysis capabilities for appropriate, consent-based identity workflows.','studio/svc-face-recognition.jpg'],
 ['Proof Of Concept Development','proof-of-concept-development','Test product and technical assumptions with a focused proof of concept.','studio/svc-proof-of-concept.jpg'],
 ['Back-End Development','back-end-development','Build server-side systems, business logic, and data services for digital products.','studio/svc-backend.jpg'],
 ['Corporate Website Development','corporate-website-development','Create a clear, responsive corporate website shaped around your brand and goals.','studio/svc-corporate-website.jpg'],
 ['Cloud Migration','cloud-migration','Plan and deliver a measured transition of applications and data to cloud environments.','studio/svc-cloud-migration.jpg'],
 ['Onshore Development Teams','onshore-development-teams','Coordinate software delivery with an aligned, onshore engineering team.','studio/svc-onshore-teams.jpg'],
 ['AI Recommendation Systems','ai-recommendation-systems','Personalize product discovery with recommendation features grounded in user needs.','studio/svc-recommendation.jpg']
];
const tools=[
 ['Java','java-development','Backend','studio/tech-java.jpg'],['Angular','angular-development','Frontend','studio/tech-angular.jpg'],['Node.js','nodejs-development','Backend','studio/tech-nodejs.jpg'],['Python','python-development','AI','studio/tech-python.jpg'],['.NET','dotnet-development','Backend','studio/tech-dotnet.jpg'],['Ruby On Rails','ruby-on-rails-development','Backend','studio/tech-rails.jpg'],['React Native','react-native-development','Mobile','studio/tech-react-native.jpg'],['React','react-development','Frontend','studio/tech-react.jpg'],['Apache Spark','apache-spark-development','Data','studio/tech-spark.jpg'],['Kubeflow','kubeflow-development','AI','studio/tech-kubeflow.jpg'],['MLflow','mlflow-development','AI','studio/tech-mlflow.jpg'],['Docker','docker-consulting','Cloud','studio/tech-docker.jpg'],['OpenAI','openai-development','AI','studio/tech-openai.jpg'],['OpenCV','opencv-development','AI','studio/tech-opencv.jpg'],['PyTorch','pytorch-development','AI','studio/tech-pytorch.jpg'],['Llama','llama-ai-development','AI','studio/tech-llama.jpg'],['TensorFlow','tensorflow-development','AI','studio/tech-tensorflow.jpg'],['Cloud Computing','cloud-computing','Cloud','studio/tech-cloud.jpg'],['API Integration','api-integration','Backend','studio/tech-api-integration.jpg'],['Quality Engineering','quality-engineering','Delivery','studio/tech-quality-engineering.jpg'],['DevOps','devops','Cloud','studio/tech-devops.jpg']
];
const industries=[
 ['Healthcare','healthcare','Digital products and workflow tools designed to support healthcare teams and services.','studio/ind-healthcare.jpg'],
 ['Financial Services','financial-services','Secure applications and connected systems for finance and fintech products.','studio/ind-financial.jpg'],
 ['Retail & E-Commerce','retail-ecommerce','Customer-facing commerce, inventory, and operations experiences.','studio/ind-retail.jpg'],
 ['Education','education','Learning platforms and digital tools for students, educators, and organizations.','studio/ind-education.jpg'],
 ['Logistics','logistics','Software to coordinate fleet, delivery, and supply chain workflows.','studio/ind-logistics.jpg'],
 ['Real Estate','real-estate','Property and operations platforms that simplify complex transactions and tasks.','studio/ind-real-estate.jpg']
];
const projects=[
 ['KhathaTune','khathatune','A Ryvont software project focused on making everyday business record-keeping clearer and easier to manage.','studio/case-khathatune.jpg','Finance','showcase/khathatune-showcase.png'],
 ['Skin Analyzing System','skin-analyzing-system','Computer vision concept for analyzing skin images and organizing visible results into a clear review workflow.','studio/case-skin-analysis.jpg','Healthcare','showcase/skin-analysis-showcase.png'],
 ['Computer Vision Technologies: Analyze The Object On Image','computer-vision-technologies-analyze-the-object-on-image','An image analysis solution concept that identifies objects and helps teams interpret visual data.','studio/case-computer-vision.jpg','AI','showcase/computer-vision-showcase.png'],
 ['Fleet Management Platform','fleet-management-platform','A fleet operations platform concept for vehicle visibility, dispatch planning, and transport workflows.','studio/case-fleet.jpg','Logistics','showcase/fleet-management-showcase.png'],
 ['GTW Prop Trade Pty','gtw-prop-trade-pty','A foreign exchange trading platform concept focused on clear market information and reliable trading workflows.','studio/case-fx-trade.jpg','Finance','showcase/gtw-prop-trade-showcase.png'],
 ['Music Recommendation System','music-recommendation-system','A personalized discovery experience that recommends music based on listener interests and behavior.','studio/case-music.jpg','Media'],
 ['Natural Language Processing Toolkit (NLTK)','natural-language-processing-toolkit','A language processing toolkit concept for classifying, extracting, and working with text data.','studio/case-nlp.jpg','AI'],
 ['HoloLens Facilitation Tool','hololens-facilitation-tool','A mixed-reality collaboration concept designed to support guided facilitation and shared sessions.','studio/case-hololens.jpg','Collaboration'],
 ['CVParser Documents','cvparser-documents','A document processing concept for extracting and organizing information from resumes.','studio/case-cv-parser.jpg','HR Technology'],
 ['Optical Character Recognition Document','optical-character-recognition-document','An OCR workflow concept for turning document images into searchable, structured information.','studio/case-ocr.jpg','Automation'],
 ['Product Recognition','product-recognition','A visual product recognition concept for identifying catalog items in image data.','studio/case-product-recognition.jpg','Retail'],
 ['Semantic Search For Travel Place Document','semantic-search-for-travel-place-document','A semantic search concept that helps people discover relevant travel destinations from natural language.','studio/case-semantic-search.jpg','Travel']
];
const siteMetrics={services:capabilities.length,technologies:tools.length,industries:industries.length,projects:projects.length};
const blogs=[
 ['AI In Modern Software Products','ai-in-modern-software','Practical ways to bring AI capabilities into products and business workflows.','studio/insight-ai.jpg','AI'],
 ['Designing A Useful SaaS MVP','designing-a-useful-saas-mvp','Focus an early product release on the user problems that matter most.','studio/insight-mvp.jpg','Product'],
 ['Modernizing Legacy Applications','modernizing-legacy-applications','A phased approach to improving software while keeping day-to-day operations moving.','studio/insight-legacy.jpg','Engineering'],
 ['Building Better Customer Experiences','building-better-customer-experiences','Use product research and thoughtful design to make digital experiences clearer.','studio/insight-cx.jpg','Design'],
 ['Connecting Systems With APIs','connecting-systems-with-apis','Integration patterns that help business applications share information reliably.','studio/insight-apis.jpg','Engineering'],
 ['Planning Software For Growth','planning-software-for-growth','Architecture and product decisions that give growing teams room to adapt.','studio/insight-growth.jpg','Product']
];
const faqHome=[
 ['What Software Solutions Does Ryvont Provide?','Ryvont builds custom software, web and mobile applications, SaaS products, cloud solutions, and AI-enabled features.'],
 ['Can Ryvont Support An Existing Product?','Yes. We can help improve, extend, integrate, and modernize existing software.'],
 ['Can Ryvont Help Plan A New Product?','Yes. Product discovery, design, MVP planning, and engineering can help take an idea toward launch.'],
 ['How Can I Contact Ryvont?','Email info@ryvont.com to discuss a software project or ask a question.'],
 ['How Does A Project Usually Start?','A short discovery conversation, a written plan with scope and milestones, then a kickoff with the team doing the work.'],
 ['Does Ryvont Work Across Time Zones?','Yes. Ryvont works with teams across time zones.']
];

const capBySlug=Object.fromEntries(capabilities.map(c=>[c[1],c]));
const toolBySlug=Object.fromEntries(tools.map(t=>[t[1],t]));
const indBySlug=Object.fromEntries(industries.map(i=>[i[1],i]));
const caseBySlug=Object.fromEntries(projects.map(p=>[p[1],p]));
const postBySlug=Object.fromEntries(blogs.map(b=>[b[1],b]));

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(url,label,cls='')=>`<a class="${cls}" href="${url}">${label}</a>`;
const img=(name,alt='',cls='')=>`<img class="${cls}" src="${A+name}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
const src=name=>A+name;

const arw='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
const ul='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>';
const ur='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const up='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
const plus='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const chev='<svg class="nav-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const ICON={
 code:'<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
 mobile:'<rect x="6" y="2" width="12" height="20" rx="2.4"/><path d="M11 18h2"/>',
 ai:'<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/><circle cx="12" cy="12" r="4"/>',
 cloud:'<path d="M17.5 19a4.5 4.5 0 0 0 .5-8.97A6 6 0 0 0 6.3 9.3 3.5 3.5 0 0 0 7 19h10.5z"/>',
 team:'<circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9" r="2.4"/><path d="M15 19a4.6 4.6 0 0 1 5.5-4.4"/>',
 design:'<path d="M12 3l2.6 5.6L20.5 11l-5.9 2.4L12 19l-2.6-5.6L3.5 11l5.9-2.4z"/>',
 shield:'<path d="M12 3l7 3v5c0 4.4-3 8.2-7 9.4C8 19.2 5 15.4 5 11V6z"/><path d="m9 12 2 2 4-4"/>',
 check:'<path d="M20 6 9 17l-5-5"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 pin:'<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 layers:'<path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/>',
 spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.8 5.8l2.8 2.8M15.4 15.4l2.8 2.8M18.2 5.8l-2.8 2.8M8.6 15.4l-2.8 2.8"/><circle cx="12" cy="12" r="2.2"/>',
 doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M8 13h8M8 17h5"/>',
 monitor:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
 book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5A2.5 2.5 0 0 1 6.5 8H20"/>',
 heart:'<path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9z"/>',
 bag:'<path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
 eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 download:'<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M5 21h14"/>'
};
const ico=k=>`<span class="svc-ico"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]||ICON.code}</svg></span>`;
const mark=inner=>`<svg class="mi" viewBox="0 0 24 24" aria-hidden="true">${inner}</svg>`;
const markKey=k=>mark(ICON[k]||ICON.code);
const withIcon=(icon,text)=>`${icon}<span>${text}</span>`;
const IND_ICON={healthcare:'heart','financial-services':'chart','retail-ecommerce':'bag',education:'book',logistics:'layers','real-estate':'pin'};
const NAV_ICON={'/about-us/':'team','/services/':'grid','/products/':'layers','/technologies/':'gear','/industries/':'pin','/case-studies/':'doc','/blog/':'book','/careers/':'team'};
const button=(url,text,cls='btn btn-dark')=>link(url,`${esc(text)} ${arw}`,cls);
const pill=()=>'';

/* ---------------- theme ---------------- */
const THEME_KEY='ryvont-theme';
const themeToggle=()=>`<button class="theme-toggle" id="themeToggle" type="button" aria-label="Switch To Night Mode" title="Switch To Night Mode">
  <svg class="ti-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
  <svg class="ti-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>
</button>`;
const currentTheme=()=>document.documentElement.dataset.theme==='dark'?'dark':'light';
function syncThemeToggle(){
  const b=document.getElementById('themeToggle');
  if(!b) return;
  const light=currentTheme()==='light';
  const label=light?'Switch To Night Mode':'Switch To Light Mode';
  b.setAttribute('aria-label',label);
  b.title=label;
  b.setAttribute('aria-pressed',String(light));
}
function setTheme(theme){
  document.documentElement.dataset.theme=theme;
  try{localStorage.setItem(THEME_KEY,theme);}catch(e){}
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta) meta.setAttribute('content',theme==='light'?'#ffffff':'#000000');
  syncThemeToggle();
}

/* ---------------- chrome ---------------- */
function header(){
  const path=location.pathname.replace(/\/+$/,'')||'/';
  const on=base=>{const b=base.replace(/\/+$/,'')||'/';return path===b||path.startsWith(b+'/');};
  const navA=(href,label,active=on(href))=>`<a href="${href}"${active?' class="is-active" aria-current="page"':''}>${label}</a>`;
  const navDrop=(label,menu,href,wide,active,icon)=>`<div class="nav-drop${active?' is-active':''}"><button type="button" aria-haspopup="true">${label}${chev}</button><div class="drop${wide?' wide':''}">${menu}${link(href,withIcon(markKey(icon),'All '+label),'drop-all')}</div></div>`;
  const serviceMenu=capabilities.slice(0,10).map(c=>link('/services/'+c[1]+'/',withIcon(markKey(serviceIcon(c[1])),esc(c[0])))).join('');
  const techMenu=tools.slice(0,9).map(t=>link('/technologies/'+t[1]+'/',withIcon(mark(techIcons[t[0]]||techIcons.DevOps),esc(t[0])))).join('');
  const indMenu=industries.map(i=>link('/industries/'+i[1]+'/',withIcon(markKey(IND_ICON[i[1]]||'pin'),esc(i[0])))).join('');
  return `<header class="site-head" id="siteHead">
    <div class="wrap head-in">
      <a class="brand" href="/" aria-label="Ryvont home"><img class="logo-light" src="/assets/images/ryvont-rv-logo.png" alt="Ryvont"><img class="logo-dark" src="/assets/images/ryvont-rv-logo-dark.png" alt="Ryvont"></a>
      <nav class="nav-main" aria-label="Main navigation">
        ${navA('/about-us/','About Us')}
        ${navA('/products/','Products')}
        ${navDrop('Services',serviceMenu,'/services/',false,/^\/(services|software)(\/|$)/.test(path),'grid')}
        ${navDrop('Technologies',techMenu,'/technologies/',true,on('/technologies'),'gear')}
        ${navDrop('Industries',indMenu,'/industries/',false,on('/industries'),'pin')}
        ${navA('/case-studies/','Project Concepts')}
        ${navA('/blog/','Insights')}
        ${navA('/careers/','Careers')}
      </nav>
      <div class="head-end">
        ${themeToggle()}
        ${link('/contact/','<span class="hc-txt">Contact Us</span><b class="hc-ic">'+arw+'</b><i class="hc-shine"></i>','head-cta hc2')}
        <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
      </div>
    </div>
    <span class="scroll-bar" id="scrollBar" aria-hidden="true"></span>
    <div class="mobile-panel" id="mobilePanel">
      ${navA('/about-us/',withIcon(markKey('team'),'About Us'))}
      <div class="m-group">Services</div>
      ${['custom-software-development','web-application-development','mobile-app-development','ai-machine-learning','cloud-solutions'].map(sl=>navA('/services/'+sl+'/',withIcon(markKey(serviceIcon(sl)),esc(capBySlug[sl][0])))).join('')}
      ${navA('/services/',withIcon(markKey('grid'),'All Services'))}
      <div class="m-group">Products</div>
      ${products.map(p=>navA('/products/'+p.slug+'/',withIcon(markKey(productIconKey(p)),esc(p.name)))).join('')}
      ${navA('/products/',withIcon(markKey('layers'),'All Products'))}
      <div class="m-group">Explore</div>
      ${navA('/technologies/',withIcon(markKey('gear'),'Technologies'))}
      ${navA('/industries/',withIcon(markKey('pin'),'Industries'))}
      ${navA('/case-studies/',withIcon(markKey('doc'),'Project Concepts'))}
      ${navA('/blog/',withIcon(markKey('book'),'Insights'))}
      ${navA('/careers/',withIcon(markKey('team'),'Careers'))}
      ${button('/contact/','Contact Us','btn btn-blue')}
    </div>
  </header>`;
}
/* Curved, gently moving edge shared by the contact section and the footer. */
function curveEdge(){
  return `<div class="curve-wrap" aria-hidden="true"><span class="curve-dome"></span></div>`;
}
const footBlobs=`<div class="foot-blobs" aria-hidden="true"><i></i><i></i><i></i></div>`;
function footer(){
  return `<footer class="foot">${curveEdge()}${footBlobs}<div class="wrap">
    <div class="foot-top">
      <div class="foot-brand">
        ${link('/','<img class="logo-light" src="/assets/images/ryvont-rv-logo.png" alt="Ryvont"><img class="logo-dark" src="/assets/images/ryvont-rv-logo-dark.png" alt="Ryvont">')}
        <p>Ryvont is a software solutions company building thoughtful digital products, platforms, and practical AI for ambitious teams.</p>
        <div class="socials">
          <a href="https://www.instagram.com/ryvont?srtk=MTRlaGxpcTZkbGw4cw==" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.43.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.57-.22-.96-.48-1.38-.9-.42-.42-.69-.82-.9-1.38-.17-.42-.36-1.06-.42-2.23-.05-1.26-.06-1.65-.06-4.85s.01-3.58.06-4.85c.06-1.17.25-1.81.42-2.23.21-.57.48-.96.9-1.38.42-.42.81-.69 1.38-.9.43-.17 1.05-.36 2.22-.42 1.27-.05 1.65-.06 4.85-.06M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.31-1.46.72-2.13 1.38C1.35 2.68.94 3.35.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.28.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13.67.67 1.34 1.08 2.13 1.38.77.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.28-.06 2.15-.26 2.91-.56.79-.31 1.46-.72 2.13-1.38.67-.67 1.08-1.34 1.38-2.13.3-.77.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.28-.26-2.15-.56-2.91-.31-.79-.72-1.46-1.38-2.13-.67-.67-1.34-1.08-2.13-1.38-.77-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0m0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32M12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8m7.85-10.41a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0"/></svg></a>
          <a href="https://www.facebook.com/share/1KnXZ6fyLJ/" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M24 12.07C24 5.44 18.63.07 12 .07S0 5.44 0 12.07c0 5.99 4.39 10.95 10.13 11.85v-8.38H7.08v-3.47h3.05V9.43c0-3.01 1.79-4.67 4.53-4.67 1.31 0 2.69.24 2.69.24v2.95h-1.51c-1.49 0-1.96.93-1.96 1.87v2.25h3.33l-.53 3.47h-2.8v8.38C19.61 23.03 24 18.06 24 12.07"/></svg></a>
          <a href="https://github.com/TeamRyvont" target="_blank" rel="noopener" aria-label="GitHub"><svg viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg></a>
          <a href="https://x.com/TeamRyvont" target="_blank" rel="noopener" aria-label="X"><svg viewBox="0 0 24 24"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg></a>
        </div>
      </div>
      <div><h4>Explore</h4><div class="foot-links">${[['About Us','/about-us/'],['Services','/services/'],['Products','/products/'],['Technologies','/technologies/'],['Industries','/industries/'],['Project Concepts','/case-studies/'],['Insights','/blog/'],['Careers','/careers/']].map(([n,h])=>link(h,withIcon(markKey(NAV_ICON[h]),n))).join('')}</div></div>
      <div><h4>Services</h4><div class="foot-links">${capabilities.slice(0,6).map(c=>link('/services/'+c[1]+'/',withIcon(markKey(serviceIcon(c[1])),esc(c[0])))).join('')}</div></div>
      <div class="foot-contact"><h4>Contact</h4><p>Tell us what you are building and we will reply with a practical next step.</p><p><a href="mailto:info@ryvont.com">${markKey('mail')}<span>info@ryvont.com</span></a></p></div>
    </div>
    <div class="foot-bottom"><span>© 2026 Ryvont. All rights reserved.</span><div class="fb-links">${link('/privacy-policy/','Privacy Policy')}${link('/terms-of-use/','Terms Of Use')}</div></div>
  </div></footer>`;
}

/* ---------------- home sections ---------------- */
function heroHome(){
  return `<section class="hero">
    <div class="hero-bg" aria-hidden="true">${heroStage()}</div>
    <div class="wrap hero-in">
      <div class="hero-copy">
        ${pill('Software Solutions Company')}
        <h1><span class="h1-l1">Software That</span><span class="h1-l2">Moves</span><span class="h1-l3">Business Forward</span></h1>
        <p class="lead">Ryvont designs and builds custom software, web and mobile applications, cloud platforms, and practical AI for teams that need to ship.</p>
        <div class="hero-btns">${button('/contact/','Start A Project','btn btn-blue')}${link('/services/','Explore Services','btn btn-light')}</div>
        <div class="hero-points">
          <div><div class="hp-ico">${ico('grid')}</div><strong>${siteMetrics.services}+</strong><span>Software Services</span></div>
          <div><div class="hp-ico">${ico('gear')}</div><strong>${siteMetrics.technologies}+</strong><span>Technologies</span></div>
          <div><div class="hp-ico">${ico('chart')}</div><strong>Global</strong><span>Delivery Partnership</span></div>
        </div>
      </div>
    </div>
  </section>`;
}
function partnerBand(){
  const marks=[['chart','Product Strategy'],['mobile','Web & Mobile'],['cloud','Cloud & Data'],['ai','AI & Machine Learning'],['design','Product Design'],['shield','Quality & Delivery']];
  return `<section class="partners"><div class="wrap"><p>Software solutions from product strategy through delivery</p><div class="p-marks">${marks.map(m=>`<span class="p-mark"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[m[0]]}</svg><span>${esc(m[1])}</span></span>`).join('')}</div></div></section>`;
}
function productIconKey(p){return p.kind==='viewer'?'doc':p.kind==='records'?'book':p.kind==='queue'?'grid':p.kind==='automation'?'spark':'layers';}
function homeProducts(){
  return `<section class="section home-products"><div class="wrap" data-slider-wrap>
    <div class="sec-head-row">
      <div class="sec-head"><h2>Products In <em>Development</em></h2><p>Software Ryvont is shaping into products. Nothing here is released, and a download appears only when a real build exists.</p></div>
      <div class="hp-actions">
        <div class="slider-nav" aria-label="Product carousel controls"><button class="slider-btn" data-slide="prev" aria-label="Previous products">${ul}</button><button class="slider-btn" data-slide="next" aria-label="Next products">${ur}</button></div>
        ${button('/products/','All Products','btn btn-light')}
      </div>
    </div>
    <div class="hp-slider"><div class="slider" data-slider aria-label="Products in development">
      ${products.map(p=>`<a class="hp-card" href="/products/${p.slug}/">
        ${productArt(p,`<div class="hp-art">${ART['p-'+p.slug]?art('p-'+p.slug):img(p.image,p.name)}</div>`)}
        <div class="hp-body">
          ${markKey(productIconKey(p))}
          <div class="prod-kicker">${statusMark(p.status)}<span class="post-tag">${esc(p.category)}</span></div>
          <h3>${esc(p.name)}</h3>
          ${productStats(p)}
          <p>${esc(p.summary)}</p>
          <span class="tlink">Explore Product ${arw}</span>
        </div>
      </a>`).join('')}
    </div></div>
  </div></section>`;
}
const techIcons={
 'Java':'<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9z"/><path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2"/><path d="M8.5 3.5c-1 1.5 1 2 0 3.5M12.5 3.5c-1 1.5 1 2 0 3.5"/>',
 'Angular':'<path d="M12 2.5 20 5.5l-1.3 12L12 21.5 5.3 17.5 4 5.5z"/><path d="M8.5 15.5 12 7l3.5 8.5M9.8 12.8h4.4"/>',
 'Node.js':'<path d="M12 2.5 20 7v10l-8 4.5L4 17V7z"/><circle cx="12" cy="12" r="2.2"/><path d="M12 9.8V6.5M10.1 13.1l-2.9 1.7M13.9 13.1l2.9 1.7"/>',
 'Python':'<path d="M8 3h6a3 3 0 0 1 3 3v3H9a3 3 0 0 0-3 3v2H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h3z"/><path d="M16 21h-6a3 3 0 0 1-3-3v-3h8a3 3 0 0 0 3-3v-2h1a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-3z"/><circle cx="10" cy="5.6" r=".9" fill="currentColor" stroke="none"/><circle cx="14" cy="18.4" r=".9" fill="currentColor" stroke="none"/>',
 '.NET':'<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
 'Ruby On Rails':'<path d="M7 4h10l4 5-9 11L3 9z"/><path d="M3 9h18M9.5 9 12 20l2.5-11"/>',
 'React Native':'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><ellipse cx="12" cy="11" rx="3.2" ry="1.4"/><ellipse cx="12" cy="11" rx="3.2" ry="1.4" transform="rotate(60 12 11)"/><ellipse cx="12" cy="11" rx="3.2" ry="1.4" transform="rotate(120 12 11)"/>',
 'React':'<ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
 'Apache Spark':'<path d="M12 2.5 14 9l6.5 1.5L14 13l-2 6.5L10 13l-6.5-2.5L10 9z"/><path d="M18.5 3.5v3M20 5h-3M5.5 17.5v3M7 19H4"/>',
 'Kubeflow':'<rect x="3" y="4" width="6" height="6" rx="1.4"/><rect x="15" y="4" width="6" height="6" rx="1.4"/><rect x="9" y="14" width="6" height="6" rx="1.4"/><path d="M9 7h6M6 10v2a4 4 0 0 0 4 4h2M18 10v2a4 4 0 0 1-4 4"/>',
 'MLflow':'<path d="M4 16V8M4 8h6l2 4 2-4h6M20 8v8"/><circle cx="4" cy="16" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="20" cy="8" r="1.6" fill="currentColor" stroke="none"/>',
 'Docker':'<path d="M4 10h3v3H4zM7.5 10h3v3h-3zM11 10h3v3h-3zM7.5 6.5h3V10h-3zM11 6.5h3V10h-3z"/><path d="M2.5 13h16c1.5 0 2.6-.8 3.2-2 .6.5 1.4.7 2.3.6-.4 1.4-1.4 2.3-2.7 2.6-.6 3.4-3.5 5.8-7.8 5.8-4.6 0-7.6-2.6-8.5-7z"/>',
 'OpenAI':'<path d="M12 3.2 14.2 8l5.3.4-4 3.5 1.3 5.1L12 14.4 7.2 17l1.3-5.1-4-3.5L9.8 8z"/>',
 'OpenCV':'<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 'PyTorch':'<path d="M9 5.5a7.5 7.5 0 1 0 6 0"/><path d="M12 2.5v7"/>',
 'Llama':'<path d="M9 21v-9c-2-1-3-3-3-5l1.5-4L10 6h4l2.5-3L18 7c0 2-1 4-3 5v9"/><circle cx="9.5" cy="8.5" r=".8" fill="currentColor" stroke="none"/>',
 'TensorFlow':'<circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M8 7.2 10.6 16M16 7.2 13.4 16M8.2 6h7.6"/>',
 'Cloud Computing':'<path d="M17.5 18.5a4.5 4.5 0 0 0 0-9h-1.3A7 7 0 1 0 7 18.5z"/>',
 'API Integration':'<path d="M8 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h2M16 4h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-2M9 12h6M13 9.5 15.5 12 13 14.5"/>',
 'Quality Engineering':'<path d="M12 2.5 19.5 5.5v6c0 5-3.2 8.3-7.5 10-4.3-1.7-7.5-5-7.5-10v-6z"/><path d="M8.8 11.8l2.3 2.3 4.2-4.2"/>',
 'DevOps':'<path d="M12 12c-2-2.7-3.2-4-5-4a4 4 0 0 0 0 8c1.8 0 3-1.3 5-4zM12 12c2 2.7 3.2 4 5 4a4 4 0 0 0 0-8c-1.8 0-3 1.3-5 4z"/>'
};
function techIcon(name){
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${esc(name)}"><title>${esc(name)}</title>${techIcons[name]||techIcons['DevOps']}</svg>`;
}
function marqueeRow(list,rev){
  const items=[...list,...list];
  return `<div class="marquee"><div class="marquee-track ${rev?'rev':''}">${items.map(t=>`<span class="mq-item" title="${esc(t[0])}"><span class="mq-icon">${techIcon(t[0])}</span><small>${esc(t[0])}</small></span>`).join('')}</div></div>`;
}
function techsSection(){
  return `<section class="techs-section"><div class="wrap"><div class="sec-head-row">
    <div class="sec-head">${pill('Our Toolkit')}<h2>Technologies We <em>Build With</em></h2><p>We choose tools that fit the product and the team — and that will still make sense to maintain in a few years.</p></div>
    ${button('/technologies/','All Technologies','btn btn-light')}
  </div></div>
  <div class="techs">${marqueeRow(tools.slice(0,11),false)}${marqueeRow(tools.slice(11),true)}</div></section>`;
}
function projectsSection(){
  // Light bento grid: two wide cards on top, three compact cards below.
  // Uses the small studio JPGs (~60KB) instead of the 2MB showcase PNGs.
  const shortName=n=>n.split(':')[0];
  return `<section class="section home-projects"><div class="wrap">
    <div class="sec-head-row">
      <div class="sec-head">${pill('Project Concepts')}<h2>Projects That Show <em>How We Think</em></h2><p>Illustrative software concepts across AI, computer vision, logistics, finance, and data.</p></div>
      ${button('/case-studies/','All Project Concepts','btn btn-light')}
    </div>
    <div class="pc-grid">
      ${projects.slice(0,5).map((p,i)=>`<a class="pc-card${i<2?' pc-wide':''}" href="/case-studies/${p[1]}/" aria-label="${esc(p[0])}">
        <div class="pc-media">${ART['pr-'+p[1]]?art('pr-'+p[1],'0 0 360 200'):img(p[3],p[0])}</div>
        <div class="pc-body">
          <div class="pc-meta"><span class="pc-num">${String(i+1).padStart(2,'0')}</span><span class="pc-tag">${esc(p[4])}</span></div>
          <h3 class="pc-title">${esc(shortName(p[0]))}</h3>
          <p>${esc(p[2])}</p>
          <span class="pc-go" aria-hidden="true">${arw}</span>
        </div>
      </a>`).join('')}
    </div>
    <p class="proj-more">${link('/products/','Products In Development '+arw,'tlink')}</p>
  </div></section>`;
}
function whySection(){
  // Home-only: a looping "video" of one delivery week, Plan → Build → Review → Demo (12s, pure CSS).
  const chapters=['Plan','Build','Review','Demo'];
  const tick='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const kan=[[1,1,0],[0,1,1],[1,0,0]];
  const code=[[0,62],[1,44],[1,70],[2,38],[1,56],[0,30]];
  return `<section class="section why3-section"><div class="wrap"><div class="why3">
    <div class="why3-copy">
      <div class="sec-head">${pill('Why Ryvont')}<h2>A Partner That Keeps <em>The Work Visible</em></h2><p>Every week you watch real progress, not slides.</p></div>
      <div class="why3-points">
        ${[
          ['Weekly Working Demos','See it running every Friday','<rect x="3" y="5" width="26" height="18" rx="4"/><path class="ic-play" d="M14 10.5v7l6-3.5z"/><path class="ic-track" d="M7 27h18"/><path class="ic-run" d="M7 27h18"/>'],
          ['Small Senior Teams','No juniors learning on your budget','<circle class="ic-bob" style="--b:0s" cx="9" cy="11" r="3.4"/><circle class="ic-bob" style="--b:.25s" cx="16" cy="9" r="4"/><circle class="ic-bob" style="--b:.5s" cx="23" cy="11" r="3.4"/><path d="M3.5 24c.8-4 3-6 5.5-6M28.5 24c-.8-4-3-6-5.5-6M9.5 26c.9-5 3.4-8 6.5-8s5.6 3 6.5 8"/>'],
          ['Decisions Written Down','Every choice logged, nothing lost','<path d="M8 3h11l6 6v18a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M19 3v6h6"/><path class="ic-write" style="--w:0s" d="M10 15h12"/><path class="ic-write" style="--w:.5s" d="M10 19.5h12"/><path class="ic-write" style="--w:1s" d="M10 24h7"/>']
        ].map((t,i)=>`<div class="w3p" style="--i:${i}"><span class="w3p-num">0${i+1}</span><div class="w3p-body"><b><span class="w3p-hl">${t[0]}</span><span class="w3p-ic"><svg viewBox="0 0 32 32" aria-hidden="true">${t[2]}</svg></span></b><small>${t[1]}</small></div></div>`).join('')}
      </div>
      ${button('/about-us/','More About Us')}
    </div>
    <div class="wv-stage" aria-label="A typical Ryvont delivery week: plan, build, review, demo">
      <div class="wv-glow" aria-hidden="true"></div>
      <div class="wv-player" aria-hidden="true">
        <div class="wv-bar"><i></i><i></i><i></i><span>sprint-14 · ryvont</span><b class="wv-live"><em></em>Live</b></div>
        <div class="wv-screen">
          <div class="wv-scene wv-plan" style="--i:0">
            ${kan.map((col,c)=>`<div class="wv-col"><span class="wv-colhead"></span>${col.map((on,r)=>`<span class="wv-card${on?' on':''}" style="--k:${c*3+r}"></span>`).join('')}</div>`).join('')}
            <span class="wv-mover"></span>
          </div>
          <div class="wv-scene wv-build" style="--i:1">
            <div class="wv-code">${code.map(([ind,w],i)=>`<span style="--k:${i};--w:${w}%;margin-left:${ind*18}px"></span>`).join('')}<em class="wv-caret"></em></div>
            <span class="wv-pass">${tick}Build passing</span>
          </div>
          <div class="wv-scene wv-review" style="--i:2">
            <div class="wv-mock"><span class="m1"></span><span class="m2"></span><span class="m3"></span><span class="m4"></span></div>
            <span class="wv-bubble b1">Looks great 👍</span>
            <span class="wv-bubble b2">Tweak spacing?</span>
            <svg class="wv-cursor" viewBox="0 0 24 24"><path d="M4 2l0 18 5-5 4 8 3-1.5-4-8 7 0z"/></svg>
          </div>
          <div class="wv-scene wv-demo" style="--i:3">
            <div class="wv-chart">${[38,56,44,72,64,90].map((h,i)=>`<span style="--k:${i};--h:${h}%"></span>`).join('')}</div>
            <span class="wv-toast"><b>${tick}</b>Shipped to staging</span>
          </div>
        </div>
        <div class="wv-controls">
          <span class="wv-play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>
          <div class="wv-time"><div class="wv-progress"><span></span></div>
            <div class="wv-chapters">${chapters.map((c,i)=>`<b style="--i:${i}">${c}</b>`).join('')}</div>
          </div>
        </div>
      </div>
    </div>
  </div></div></section>`;
}
function ctaSection(o={}){
  // Shared CTA banner: rotating headline word + orbiting icons around a chat bubble (all CSS loops).
  const words=o.words||['Next Software','Mobile App','AI Product','Cloud Platform'];
  const ic={
    code:'<path d="M9 8l-5 4 5 4M15 8l5 4-5 4"/>',
    phone:'<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
    spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
    cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 9.6 4.2 4.2 0 0 0 7 18z"/>',
    chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    lock:'<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'
  };
  const orb=(keys,cls)=>`<div class="c3-orbit ${cls}">${keys.map((k,i)=>`<span class="c3-sat" style="--a:${i*(360/keys.length)}deg"><i><svg viewBox="0 0 24 24">${ic[k]}</svg></i></span>`).join('')}</div>`;
  return `<section class="section-tight"><div class="wrap"><div class="cta3">
    <div class="c3-grid" aria-hidden="true"></div>
    <div class="c3-copy">
      <span class="c3-kicker"><em></em>${o.kicker||'Open for new projects'}</span>
      <h2>${o.lead||'Let’s Build Your'}<span class="c3-rot" aria-label="${words.join(', ')}">${words.concat(words[0]).map(w=>`<span>${w}</span>`).join('')}</span></h2>
      <p>${o.text||'Tell us what you are building. We reply with a practical next step, not a sales deck.'}</p>
      ${link(o.href||'/contact/',`<span>${o.btn||'Let’s Talk'}</span><b>${arw}</b>`,'c3-btn')}
    </div>
    <div class="c3-visual" aria-hidden="true">
      <div class="c3-ring r1"></div><div class="c3-ring r2"></div><div class="c3-ring r3"></div>
      ${orb(['code','cloud','chart'],'o1')}${orb(['phone','spark','lock'],'o2')}
      <div class="c3-chat"><span class="c3-msg">${o.msg||'Hi! What are you building?'}</span><span class="c3-typing"><i></i><i></i><i></i></span></div>
    </div>
  </div></div></section>`;
}
/* ---------- looping line illustrations (replace stock photos on home) ---------- */
const CARD='<rect class="a-card" x="34" y="24" width="252" height="132" rx="24"/>';
const winGrid=(x,y,cols,rows,seed)=>{let o='';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const k=(r*cols+c+seed)%7;o+=`<rect class="a-win" style="--d:${(k*0.45).toFixed(2)}s" x="${x+c*14}" y="${y+r*14}" width="8" height="8" rx="2"/>`;}return o;};
const ART={
 healthcare:`${CARD}<path class="a-mute" d="M58 92H118l12-22 14 46 14-66 12 54 10-12h82"/><path class="a-stroke a-run" pathLength="1" d="M58 92H118l12-22 14 46 14-66 12 54 10-12h82"/><circle class="a-ring" cx="244" cy="54" r="8"/><circle class="a-fill a-beat" cx="244" cy="54" r="8"/>`,
 'financial-services':`${CARD}${[0,1,2,3,4,5].map(i=>`<rect class="a-fill a-bar" style="--d:-${(i*0.37).toFixed(2)}s;opacity:${(0.3+i*0.14).toFixed(2)}" x="${66+i*32}" y="52" width="20" height="86" rx="7"/>`).join('')}<path class="a-mute" d="M58 140H262"/>`,
 'retail-ecommerce':`${CARD}${[0,1,2].map(i=>`<rect class="a-fill a-drop" style="--d:${(i*0.9).toFixed(1)}s" x="${139+i*15}" y="62" width="12" height="12" rx="3.5"/>`).join('')}<path class="a-body" d="M124 78h72l7 58a10 10 0 0 1-10 11h-66a10 10 0 0 1-10-11z"/><path class="a-stroke" d="M140 78v-6a20 20 0 0 1 40 0v6"/><circle class="a-fill a-twinkle" cx="222" cy="66" r="4"/><circle class="a-fill a-twinkle" style="--d:.8s" cx="98" cy="96" r="3"/>`,
 education:`${CARD}<path class="a-soft" d="M64 54c22-9 44-9 66 2v86c-22-11-44-11-66-2z"/><path class="a-stroke" d="M64 54c22-9 44-9 66 2v86c-22-11-44-11-66-2zM130 56v86"/>${[[0,92],[1,72],[2,84],[3,56]].map(([i,w])=>`<rect class="a-fill a-type" style="--d:${(i*0.35).toFixed(2)}s" x="152" y="${58+i*16}" width="${w}" height="7" rx="3.5"/>`).join('')}<rect class="a-track" x="152" y="128" width="96" height="7" rx="3.5"/><rect class="a-fill a-progress" x="152" y="128" width="96" height="7" rx="3.5"/>`,
 logistics:`${CARD}<path class="a-mute a-flow" d="M58 128C104 128 108 64 160 72S230 122 262 56"/><circle class="a-soft" cx="58" cy="128" r="9"/><circle class="a-fill" cx="58" cy="128" r="4"/><circle class="a-ring" cx="262" cy="56" r="7"/><circle class="a-fill" cx="262" cy="56" r="7"/><g><animateMotion dur="5s" repeatCount="indefinite" rotate="auto" calcMode="spline" keyTimes="0;1" keySplines=".45 0 .55 1" path="M58 128C104 128 108 64 160 72S230 122 262 56"/><rect class="a-fill" x="-14" y="-9" width="22" height="14" rx="4"/><rect class="a-fill" x="9" y="-5" width="8" height="10" rx="2.5" opacity=".7"/></g>`,
 'real-estate':`${CARD}<path class="a-mute" d="M58 140H262"/><rect class="a-body" x="72" y="74" width="54" height="66" rx="6"/><rect class="a-body" x="136" y="46" width="58" height="94" rx="6"/><rect class="a-body" x="204" y="86" width="46" height="54" rx="6"/>${winGrid(82,86,3,3,0)}${winGrid(147,58,3,5,3)}${winGrid(213,98,2,2,5)}`,
 ai:`<g class="a-mute">${[[70,60],[70,100],[70,140]].flatMap(a=>[[160,44],[160,84],[160,124],[160,164]].map(b=>`<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}"/>`)).join('')}${[[160,44],[160,84],[160,124],[160,164]].flatMap(a=>[[250,80],[250,124]].map(b=>`<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}"/>`)).join('')}</g>${[['M70 60L160 84L250 80',2.6,0],['M70 140L160 124L250 124',3.2,.8],['M70 100L160 164L250 124',3.8,1.6]].map(([d,t,b])=>`<circle class="a-fill" r="4"><animateMotion dur="${t}s" begin="${b}s" repeatCount="indefinite" path="${d}"/></circle>`).join('')}${[[70,60],[70,100],[70,140],[160,44],[160,84],[160,124],[160,164],[250,80],[250,124]].map(([x,y],i)=>`<circle class="a-node" style="--d:${(i*0.3).toFixed(1)}s" cx="${x}" cy="${y}" r="9"/>`).join('')}`,
 mvp:`${[40,122,204].map(x=>`<rect class="a-soft" x="${x}" y="34" width="76" height="132" rx="14"/><rect class="a-card" x="${x+8}" y="${x===40?82:44}" width="60" height="22" rx="7"/><rect class="a-card" x="${x+8}" y="${x===204?44:112}" width="60" height="22" rx="7"/>`).join('')}<rect class="a-fill a-kanban" x="48" y="44" width="60" height="22" rx="7"/>`,
 legacy:`${[0,1,2].map(i=>`<rect class="a-old" x="48" y="${58+i*30}" width="72" height="22" rx="5" transform="rotate(${[-3,2,-1][i]} 84 ${69+i*30})"/>`).join('')}<path class="a-stroke a-flow" d="M134 100H184"/><path class="a-stroke" d="M176 92l9 8-9 8"/>${[0,1,2].map(i=>`<rect class="a-fill a-pop" style="--d:${(i*0.35).toFixed(2)}s" x="200" y="${58+i*30}" width="72" height="22" rx="8"/>`).join('')}`,
 cx:`<rect class="a-card" x="50" y="32" width="220" height="136" rx="16"/><path class="a-mute" d="M50 54H270"/><circle class="a-fill" cx="64" cy="43" r="3" opacity=".5"/><circle class="a-fill" cx="75" cy="43" r="3" opacity=".35"/><rect class="a-fill" x="70" y="70" width="96" height="9" rx="4.5" opacity=".8"/><rect class="a-track" x="70" y="88" width="150" height="7" rx="3.5"/><rect class="a-track" x="70" y="102" width="120" height="7" rx="3.5"/><rect class="a-soft a-btn" x="70" y="126" width="84" height="26" rx="13"/><circle class="a-click" cx="112" cy="139" r="10"/><path class="a-cursor" d="M0 0l0 18 5-5 4 9 4-2-4-8 7 0z"/>`,
 api:`<rect class="a-card" x="36" y="64" width="84" height="72" rx="18"/><rect class="a-card" x="200" y="64" width="84" height="72" rx="18"/><path class="a-stroke" d="M70 88l-9 12 9 12M86 88l9 12-9 12M234 88l-9 12 9 12M250 88l9 12-9 12"/><path class="a-mute" d="M120 90H200M120 110H200" stroke-dasharray="3 7"/><circle class="a-fill" r="5"><animateMotion dur="1.8s" repeatCount="indefinite" path="M122 90H198"/></circle><circle class="a-fill" r="5" opacity=".55"><animateMotion dur="1.8s" begin=".9s" repeatCount="indefinite" path="M198 110H122"/></circle>`,
 growth:`<path class="a-mute" d="M52 160H272M52 160V40"/><path class="a-soft a-area" d="M60 150L104 128L144 136L188 96L228 82L264 50V160H60z"/><path class="a-stroke a-draw" pathLength="1" d="M60 150L104 128L144 136L188 96L228 82L264 50"/><circle class="a-ring" cx="264" cy="50" r="6"/><circle class="a-fill" cx="264" cy="50" r="6"/>`
};
/* live app-screen loops for "Products In Development" */
const WIN='<rect class="a-card" x="30" y="16" width="260" height="150" rx="16"/><path class="a-mute" d="M30 38H290"/><circle class="a-fill" cx="44" cy="27" r="3" opacity=".55"/><circle class="a-fill" cx="55" cy="27" r="3" opacity=".35"/><circle class="a-fill" cx="66" cy="27" r="3" opacity=".2"/>';
Object.assign(ART,{
 'p-secure-pdf-viewer':`${WIN}${[0,1,2].map(i=>`<rect class="${i===0?'a-body':'a-card'}" x="44" y="${48+i*36}" width="40" height="30" rx="5"/>`).join('')}<rect class="a-card" x="98" y="46" width="118" height="112" rx="7"/>${[88,70,82,58,86,48,74].map((w,i)=>`<rect class="a-track" x="110" y="${58+i*13}" width="${w}" height="5" rx="2.5"/>`).join('')}<rect class="a-fill a-hl" x="108" y="82" width="86" height="11" rx="3"/><rect class="a-fill a-scan" x="98" y="46" width="118" height="3" rx="1.5"/><circle class="a-ring" cx="252" cy="98" r="18"/><path class="a-body" d="M252 74l20 8v14c0 13-9 22-20 26-11-4-20-13-20-26V82z"/><rect class="a-fill" x="244" y="96" width="16" height="13" rx="3"/><path class="a-stroke" d="M247 96v-4a5 5 0 0 1 10 0v4"/>`,
 'p-khathatune':`${WIN}<rect class="a-track" x="46" y="48" width="70" height="7" rx="3.5"/><rect class="a-soft" x="216" y="45" width="58" height="14" rx="7"/>${[0,1,2,3].map(i=>`<g class="a-row" style="--d:${(i*0.5).toFixed(1)}s"><circle class="a-soft" cx="54" cy="${76+i*22}" r="7"/><rect class="a-track" x="68" y="${73+i*22}" width="${[96,78,104,66][i]}" height="6" rx="3"/><rect class="a-fill" x="${274-[44,30,52,36][i]}" y="${72+i*22}" width="${[44,30,52,36][i]}" height="8" rx="4" opacity="${(0.45+i*0.15).toFixed(2)}"/></g>`).join('')}<path class="a-mute" d="M46 158H274" opacity=".5"/>`,
 'p-fleet-console':`${WIN}<rect class="a-soft" x="42" y="46" width="168" height="112" rx="10"/><path class="a-mute" d="M42 92H210M118 46V158"/><path class="a-mute a-flow" d="M42 136C92 136 150 70 210 70"/><g><animateMotion dur="6s" repeatCount="indefinite" path="M42 136C92 136 150 70 210 70"/><circle class="a-fill" r="5.5"/></g><g><animateMotion dur="4.5s" repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear" path="M118 50V154"/><circle class="a-fill" r="4.5" opacity=".7"/></g><circle class="a-ring" cx="210" cy="70" r="6"/><circle class="a-fill" cx="210" cy="70" r="4"/>${[0,1,2].map(i=>`<circle class="a-fill a-twinkle" style="--d:${(i*0.7).toFixed(1)}s" cx="230" cy="${62+i*30}" r="4.5"/><rect class="a-track" x="242" y="${59+i*30}" width="36" height="6" rx="3"/><rect class="a-track" x="230" y="${72+i*30}" width="48" height="4" rx="2" opacity=".6"/>`).join('')}`,
 'p-handoff-desk':`${WIN}<clipPath id="hpQueueClip"><rect x="40" y="44" width="240" height="114"/></clipPath><g clip-path="url(#hpQueueClip)">${[0,1,2,3,4].map(i=>`<g class="a-q a-q${i}"><rect class="a-card" x="46" y="${50+i*28}" width="170" height="22" rx="7"/><circle class="a-soft" cx="60" cy="${61+i*28}" r="6"/><rect class="a-track" x="72" y="${58+i*28}" width="${[90,70,104,80,94][i]}" height="6" rx="3"/></g>`).join('')}</g><circle class="a-ring" cx="254" cy="96" r="18"/><circle class="a-body" cx="254" cy="96" r="18"/><circle class="a-fill" cx="254" cy="90" r="6"/><path class="a-fill" d="M242 108a12 9 0 0 1 24 0z"/>`,
 'p-routine':`${WIN}${[0,1,2].map(i=>`<rect class="a-body" x="${46+i*86}" y="82" width="56" height="38" rx="11"/>`).join('')}<path class="a-stroke" d="M77 92l-7 10h8l-6 10"/><circle class="a-stroke" cx="160" cy="101" r="7"/><path class="a-stroke" d="M238 101l5 5 9-10"/><path class="a-mute a-flow" d="M102 101H132M188 101H218"/><circle class="a-fill" r="4"><animateMotion dur="1.6s" repeatCount="indefinite" path="M102 101H132"/></circle><circle class="a-fill" r="4"><animateMotion dur="1.6s" begin=".8s" repeatCount="indefinite" path="M188 101H218"/></circle>${[0,1,2].map(i=>`<g class="a-tick" style="--d:${(i*0.6).toFixed(1)}s"><circle class="a-fill" cx="${74+i*86}" cy="60" r="9"/><path d="M${69+i*86} 60l3.5 3.5 6-6.5" fill="none" stroke="var(--on-accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('')}<rect class="a-track" x="46" y="136" width="228" height="6" rx="3"/><rect class="a-fill a-progress" x="46" y="136" width="228" height="6" rx="3"/>`,
 'p-signal-board':`${WIN}${[0,1,2].map(i=>`<rect class="a-soft" x="${44+i*78}" y="46" width="70" height="34" rx="9"/><rect class="a-fill a-type" style="--d:${(i*0.3).toFixed(1)}s" x="${52+i*78}" y="58" width="${[38,28,46][i]}" height="9" rx="4.5"/>`).join('')}<path class="a-mute" d="M44 154H200"/><path class="a-soft a-area" d="M46 146L72 128L96 136L122 108L148 118L174 94L198 100V154H46z"/><path class="a-stroke a-draw" pathLength="1" d="M46 146L72 128L96 136L122 108L148 118L174 94L198 100"/><path class="a-track-s" d="M220 140a30 30 0 0 1 60 0"/><path class="a-stroke a-gauge" pathLength="1" d="M220 140a30 30 0 0 1 60 0"/><circle class="a-fill a-twinkle" cx="250" cy="138" r="5"/>`
});
/* richer live screens for "Projects That Show How We Think": app window + floating chips */
const PW='<rect class="a-card" x="24" y="20" width="224" height="162" rx="16"/><path class="a-mute" d="M24 42H248"/><circle class="a-fill" cx="38" cy="31" r="3" opacity=".55"/><circle class="a-fill" cx="49" cy="31" r="3" opacity=".35"/><circle class="a-fill" cx="60" cy="31" r="3" opacity=".2"/>';
const chip=(x,y,w,h,inner,d=0)=>`<g class="a-float" style="--d:${d}s"><rect class="a-chip" x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/>${inner}</g>`;
const dots=(x,y,w,h,step)=>{let o='';for(let yy=y;yy<y+h;yy+=step)for(let xx=x;xx<x+w;xx+=step){const v=((xx*7+yy*13)%11)/11;o+=`<circle class="a-fill" cx="${xx}" cy="${yy}" r="${(1.2+v*1.6).toFixed(1)}" opacity="${(0.08+v*0.22).toFixed(2)}"/>`;}return o;};
Object.assign(ART,{
 'pr-khathatune':`${PW}${[0,1,2,3,4].map(i=>`<g class="a-row" style="--d:${(i*0.45).toFixed(2)}s"><circle class="a-soft" cx="42" cy="${62+i*24}" r="7"/><rect class="a-track" x="56" y="${59+i*24}" width="${[92,74,104,66,86][i]}" height="6" rx="3"/><rect class="a-fill" x="${234-[42,30,54,36,46][i]}" y="${58+i*24}" width="${[42,30,54,36,46][i]}" height="8" rx="4" opacity="${(0.4+i*0.13).toFixed(2)}"/></g>`).join('')}
  ${chip(262,26,84,64,`<path class="a-track-s" style="stroke-width:6" d="M290 44m-14 0a14 14 0 1 0 28 0a14 14 0 1 0-28 0"/><path class="a-stroke a-donut" style="stroke-width:6" pathLength="1" d="M290 44m-14 0a14 14 0 1 0 28 0a14 14 0 1 0-28 0"/><rect class="a-track" x="312" y="38" width="24" height="5" rx="2.5"/><rect class="a-track" x="312" y="48" width="18" height="5" rx="2.5"/><rect class="a-track" x="274" y="70" width="60" height="5" rx="2.5"/>`)}
  ${chip(222,116,124,58,`<rect class="a-track" x="236" y="130" width="46" height="6" rx="3"/><rect class="a-track" x="236" y="152" width="96" height="8" rx="4"/><rect class="a-fill a-progress" x="236" y="152" width="96" height="8" rx="4"/><circle class="a-fill a-twinkle" cx="324" cy="133" r="5"/>`,-2.4)}`,
 'pr-skin-analyzing-system':`${PW}<rect class="a-soft" x="36" y="52" width="200" height="118" rx="12"/>${dots(46,60,184,104,12)}<rect class="a-fill a-scan" style="--h:112px" x="36" y="54" width="200" height="3" rx="1.5"/>${[[90,92,0],[160,130,.6],[196,78,1.2]].map(([x,y,d])=>`<g class="a-mark" style="--d:${d}s"><circle cx="${x}" cy="${y}" r="11" fill="none" stroke="var(--accent)" stroke-width="2"/><circle class="a-fill" cx="${x}" cy="${y}" r="3"/><path class="a-stroke" style="stroke-width:1.6" d="M${x+11} ${y-6}l10-8h18"/></g>`).join('')}
  ${chip(256,30,92,56,`<rect class="a-soft" x="268" y="42" width="30" height="12" rx="6"/><rect class="a-soft" x="302" y="42" width="34" height="12" rx="6"/><rect class="a-fill a-type" x="268" y="64" width="68" height="7" rx="3.5"/>`)}
  ${chip(230,112,118,66,`<path class="a-track-s" d="M252 162a18 18 0 0 1 36 0"/><path class="a-stroke a-gauge" pathLength="1" d="M252 162a18 18 0 0 1 36 0"/><rect class="a-track" x="298" y="128" width="38" height="6" rx="3"/><rect class="a-fill a-type" style="--d:.4s" x="298" y="142" width="30" height="6" rx="3"/><rect class="a-fill a-type" style="--d:.8s" x="298" y="156" width="22" height="6" rx="3" opacity=".6"/>`,-2.5)}`,
 'pr-computer-vision-technologies-analyze-the-object-on-image':`${PW}<rect class="a-soft" x="36" y="52" width="200" height="118" rx="12"/><path class="a-mute" style="opacity:.35" d="M36 92H236M36 132H236M102 52V170M168 52V170"/><rect class="a-old" x="56" y="98" width="46" height="52" rx="8"/><circle class="a-old" cx="150" cy="122" r="24"/><path class="a-old" d="M196 150l22-46 22 46z" transform="translate(-14 0)"/>${[[50,92,58,64,0],[120,92,60,60,.7],[176,98,56,58,1.4]].map(([x,y,w,h,d])=>`<g class="a-det" style="--d:${d}s"><rect class="a-stroke a-boxdraw" pathLength="1" x="${x}" y="${y}" width="${w}" height="${h}" rx="6" style="stroke-width:2"/><rect class="a-fill" x="${x}" y="${y-12}" width="${Math.round(w*0.6)}" height="10" rx="3"/></g>`).join('')}
  ${chip(254,40,94,118,`${[0,1,2].map(i=>`<circle class="a-soft" cx="272" cy="${62+i*32}" r="8"/><rect class="a-track" x="286" y="${56+i*32}" width="48" height="5" rx="2.5"/><rect class="a-fill a-type" style="--d:${(0.7*i).toFixed(1)}s" x="286" y="${66+i*32}" width="${[44,36,40][i]}" height="5" rx="2.5"/>`).join('')}`,-1.2)}`,
 'pr-fleet-management-platform':`${PW}<rect class="a-soft" x="36" y="52" width="200" height="118" rx="12"/><path class="a-mute" d="M36 100H236M120 52V170M36 140C80 140 90 80 150 80S210 130 236 130"/><path class="a-stroke a-draw" pathLength="1" d="M52 158C90 150 96 112 120 100S180 70 220 64"/><g><animateMotion dur="6s" repeatCount="indefinite" path="M52 158C90 150 96 112 120 100S180 70 220 64" rotate="auto"/><rect class="a-fill" x="-9" y="-6" width="18" height="12" rx="3.5"/></g><g><animateMotion dur="7s" repeatCount="indefinite" path="M36 140C80 140 90 80 150 80S210 130 236 130"/><circle class="a-fill" r="5" opacity=".6"/></g><circle class="a-ring" cx="220" cy="64" r="7"/><circle class="a-fill" cx="220" cy="64" r="5"/>
  ${chip(258,28,90,58,`${[0,1,2].map(i=>`<circle class="a-fill a-twinkle" style="--d:${(0.6*i).toFixed(1)}s" cx="272" cy="${42+i*15}" r="4"/><rect class="a-track" x="282" y="${39+i*15}" width="${[52,40,46][i]}" height="5" rx="2.5"/>`).join('')}`)}
  ${chip(226,116,122,58,`<circle class="a-soft" cx="246" cy="137" r="9"/><rect class="a-track" x="262" y="132" width="50" height="6" rx="3"/><rect class="a-track" x="240" y="156" width="94" height="7" rx="3.5"/><rect class="a-fill a-progress" x="240" y="156" width="94" height="7" rx="3.5"/>`,-2.6)}`,
 'pr-gtw-prop-trade-pty':`${PW}<path class="a-mute a-flow" d="M36 108H236"/>${[0,1,2,3,4,5,6,7,8].map(i=>{const up=[1,0,1,1,0,1,0,1,1][i];const y=[112,104,96,84,92,76,86,70,58][i];const h=[26,20,30,22,18,28,20,24,30][i];const x=44+i*21;return `<path class="a-mute" d="M${x+6} ${y-10}V${y+h+10}"/><rect class="${up?'a-fill':'a-old'} a-candle" style="--d:-${(i*0.33).toFixed(2)}s" x="${x}" y="${y}" width="12" height="${h}" rx="3"/>`;}).join('')}<path class="a-stroke a-draw" pathLength="1" d="M50 136L71 126L92 128L113 108L134 112L155 96L176 100L197 84L218 72"/>
  ${chip(258,26,90,62,`<path class="a-stroke" style="stroke-width:2" d="M272 70l14-12 12 6 16-18 14 6"/><path class="a-stroke" style="stroke-width:2" d="M322 40h8v8"/><rect class="a-track" x="272" y="38" width="30" height="6" rx="3"/>`)}
  ${chip(226,114,122,64,`<rect class="a-fill a-buy" x="240" y="128" width="44" height="18" rx="9"/><rect class="a-soft" x="290" y="128" width="44" height="18" rx="9"/><rect class="a-track" x="240" y="156" width="94" height="6" rx="3"/><rect class="a-fill a-tickbar" x="240" y="156" width="94" height="6" rx="3"/>`,-2.2)}`
});
/* ---------- home "What we build" tiles: each one is a tiny live software screen ---------- */
const SWIN=(title,side=0)=>`<rect class="a-card sw-win" x="18" y="12" width="284" height="156" rx="16"/><path class="a-mute" d="M18 34H302"/><circle class="sw-dot" cx="32" cy="23" r="3"/><circle class="sw-dot" cx="42" cy="23" r="3"/><circle class="sw-dot" cx="52" cy="23" r="3"/><rect class="a-track" x="${160-title/2}" y="20" width="${title}" height="6" rx="3"/>`+
 `<rect class="sw-side" x="26" y="42" width="40" height="118" rx="9"/>${[0,1,2,3].map(i=>`<rect class="${i===side?'a-fill':'a-track'}" x="37" y="${54+i*22}" width="18" height="${i===side?8:6}" rx="3"/>`).join('')}`;
Object.assign(ART,{
 'sv-ai-llm':`${SWIN(62,1)}
  <rect class="sw-panel" x="74" y="42" width="220" height="118" rx="10"/>
  <g class="sw-msg sw-m1"><rect class="a-fill" x="176" y="50" width="108" height="20" rx="10"/><rect class="sw-white-f" x="186" y="58" width="76" height="4" rx="2" opacity=".85"/></g>
  <g class="sw-msg sw-m2"><circle class="a-soft" cx="92" cy="86" r="9"/><path class="a-stroke" stroke-width="1.6" d="M92 80v3M92 89v3M86 86h3M95 86h3"/>${[0,1,2].map(i=>`<rect class="sw-line sw-stream" style="--d:${(i*.35).toFixed(2)}s" x="108" y="${80+i*10}" width="${[150,170,96][i]}" height="5" rx="2.5"/>`).join('')}</g>
  <rect class="a-track" x="82" y="132" width="204" height="20" rx="10"/><rect class="sw-line sw-typein" x="94" y="140" width="110" height="4" rx="2"/><rect class="a-fill sw-caret2" x="206" y="137" width="2" height="10"/><circle class="a-fill" cx="274" cy="142" r="7"/><path class="sw-white" stroke-width="1.8" d="M274 146v-7M271 141l3-3 3 3"/>`,
 'sv-mobile':`<rect class="a-card" x="18" y="12" width="284" height="156" rx="16" opacity=".0"/>${[0,1].map(i=>{const x=i?176:92;return `<g class="sw-phone${i?' p2':''}"><rect class="a-card" x="${x}" y="${i?22:16}" width="64" height="${i?132:142}" rx="14"/><rect class="a-track" x="${x+24}" y="${i?27:21}" width="16" height="4" rx="2"/>${i?`<rect class="a-soft" x="${x+6}" y="38" width="52" height="40" rx="8"/><circle class="a-fill a-beat" cx="${x+32}" cy="58" r="8"/><rect class="sw-line" x="${x+8}" y="86" width="40" height="4" rx="2"/><rect class="a-track" x="${x+8}" y="96" width="30" height="4" rx="2"/><rect class="a-fill" x="${x+8}" y="130" width="48" height="12" rx="6"/>`:`<rect class="a-fill" x="${x+6}" y="32" width="52" height="30" rx="8"/><rect class="sw-white-f sw-count" x="${x+12}" y="44" width="30" height="6" rx="3"/>${[0,1,2,3].map(r=>`<g class="sw-row" style="--d:${(r*.25).toFixed(2)}s"><circle class="a-soft" cx="${x+14}" cy="${76+r*16}" r="5"/><rect class="sw-line" x="${x+24}" y="${74+r*16}" width="${[28,22,30,18][r]}" height="4" rx="2"/></g>`).join('')}<rect class="a-track" x="${x+6}" y="140" width="52" height="10" rx="5"/>${[0,1,2].map(t=>`<circle class="${t===0?'a-fill':'sw-line'}" cx="${x+18+t*14}" cy="145" r="2.5"/>`).join('')}`}</g>`}).join('')}<path class="sw-cursor sw-tap" d="M0 0l0 13 3.6-3.6 2.9 6.4 2.8-1.3-2.9-6.2 5.1 0z"/>`,
 'sv-cloud':`${SWIN(66,2)}
  <rect class="sw-term" x="74" y="42" width="140" height="84" rx="10"/>${[0,1,2,3,4].map(i=>`<rect class="sw-tline" style="--d:${(i*.45).toFixed(2)}s;--w:${[70,96,54,110,40][i]}px" x="84" y="${52+i*14}" width="${[70,96,54,110,40][i]}" height="5" rx="2.5"/>`).join('')}
  ${[0,1,2,3].map(i=>`<circle class="sw-chk" style="--d:${(i*.7).toFixed(1)}s" cx="230" cy="${52+i*20}" r="6"/><path class="sw-tick" style="--d:${(i*.7).toFixed(1)}s" pathLength="1" d="M227 ${52+i*20}l2 2 4-4"/><rect class="sw-line" x="242" y="${50+i*20}" width="${[46,38,50,30][i]}" height="4" rx="2"/>`).join('')}
  <rect class="a-track" x="74" y="136" width="220" height="8" rx="4"/><rect class="a-fill a-progress" x="74" y="136" width="220" height="8" rx="4"/><rect class="sw-line" x="74" y="150" width="60" height="4" rx="2"/>`,
 'sv-custom':`${SWIN(70,0)}
  <rect class="a-soft" x="74" y="42" width="112" height="44" rx="9"/><circle class="a-fill" cx="92" cy="64" r="10"/><path class="sw-white" stroke-width="1.8" d="M89 60.5l-3.5 3.5 3.5 3.5M95 60.5l3.5 3.5-3.5 3.5"/><rect class="a-fill" x="108" y="56" width="58" height="6" rx="3" opacity=".8"/><rect class="a-track" x="108" y="68" width="40" height="5" rx="2.5"/>
  <rect class="sw-panel" x="192" y="42" width="102" height="44" rx="9"/><rect class="a-fill sw-bar" style="--d:-0.0s;opacity:0.35" x="202" y="66" width="9" height="12" rx="3"/><rect class="a-fill sw-bar" style="--d:-0.3s;opacity:0.48" x="217" y="58" width="9" height="20" rx="3"/><rect class="a-fill sw-bar" style="--d:-0.6s;opacity:0.61" x="232" y="62" width="9" height="16" rx="3"/><rect class="a-fill sw-bar" style="--d:-0.9s;opacity:0.74" x="247" y="52" width="9" height="26" rx="3"/><rect class="a-fill sw-bar" style="--d:-1.2s;opacity:0.87" x="262" y="56" width="9" height="22" rx="3"/><rect class="a-fill sw-bar" style="--d:-1.5s;opacity:1.00" x="277" y="48" width="9" height="30" rx="3"/><path class="a-mute" d="M200 79h88"/>
  ${[0,1,2].map(i=>`<rect class="a-track" x="74" y="${94+i*22}" width="220" height="16" rx="6"/><rect class="a-fill" x="80" y="${99+i*22}" width="22" height="6" rx="3" opacity="${.9-i*.25}"/><rect class="sw-line" x="110" y="${100+i*22}" width="${[90,70,104][i]}" height="4" rx="2"/>`).join('')}
  <rect class="sw-scan" x="74" y="94" width="220" height="16" rx="6"/>`,
 'sv-web':`${SWIN(60,1)}
  <rect class="a-fill" x="74" y="42" width="104" height="54" rx="11"/><rect class="sw-white-f" x="84" y="52" width="34" height="5" rx="2.5" opacity=".7"/><rect class="sw-white-f sw-count" x="84" y="64" width="70" height="10" rx="4"/><rect class="sw-white-f" x="84" y="82" width="20" height="5" rx="2.5" opacity=".5"/><circle class="sw-white-f" cx="162" cy="84" r="5" opacity=".5"/><circle class="sw-white-f" cx="155" cy="84" r="5" opacity=".3"/>
  <rect class="sw-panel" x="186" y="42" width="108" height="54" rx="11"/><path class="a-soft sw-area" d="M194 88 212 74 228 80 246 62 262 68 286 50V88z"/><path class="a-stroke sw-draw" pathLength="1" d="M194 88 212 74 228 80 246 62 262 68 286 50"/><circle class="a-fill a-beat" cx="286" cy="50" r="3.5"/>
  ${[0,1,2].map(i=>`<g class="sw-row" style="--d:${(i*.35).toFixed(2)}s"><circle class="a-soft" cx="84" cy="${112+i*18}" r="6"/><rect class="sw-line" x="96" y="${110+i*18}" width="${[80,64,92][i]}" height="4" rx="2"/><rect class="${i===1?'a-track':'a-fill'}" x="262" y="${109+i*18}" width="30" height="6" rx="3"/></g>`).join('')}`,
 'sv-ecom':`${SWIN(64,0)}<circle class="a-fill sw-badge" cx="290" cy="23" r="6"/>
  ${[0,1,2].map(i=>`<rect class="sw-panel" x="${74+i*74}" y="42" width="66" height="84" rx="10"/><rect class="a-soft" x="${80+i*74}" y="48" width="54" height="38" rx="7"/><path class="a-stroke" d="M${99+i*74} 62h16l-2 12h-12z M${102+i*74} 62v-3a5 5 0 0 1 10 0v3" stroke-width="1.8"/><rect class="sw-line" x="${80+i*74}" y="92" width="40" height="4" rx="2"/><rect class="a-fill" x="${80+i*74}" y="101" width="18" height="5" rx="2.5" opacity=".75"/><rect class="${i===1?'a-fill sw-buy':'a-track'}" x="${80+i*74}" y="111" width="54" height="9" rx="4.5"/>`).join('')}
  <path class="sw-cursor" d="M0 0l0 13 3.6-3.6 2.9 6.4 2.8-1.3-2.9-6.2 5.1 0z"/>
  <g class="sw-toast"><rect class="a-fill" x="74" y="134" width="220" height="24" rx="8"/><circle class="sw-white-f" cx="88" cy="146" r="5"/><rect class="sw-white-f" x="100" y="143" width="90" height="5" rx="2.5" opacity=".85"/><rect class="sw-white-f" x="254" y="143" width="30" height="5" rx="2.5" opacity=".6"/></g>`,
});
const art=(key,vb='0 0 320 180')=>`<div class="art art-${key}"><svg viewBox="${vb}" aria-hidden="true" focusable="false">${ART[key]||''}</svg></div>`;
const INSIGHT_ART=['ai','mvp','legacy','cx','api','growth'];
function industriesSection(){
  // Home: what Ryvont builds. Software only — each tile is a tiny live app screen.
  const items=[['web-application-development','sv-web','Web App Development'],['mobile-app-development','sv-mobile','Mobile App Development'],['generative-ai-solutions','sv-ai-llm','AI & LLM Solutions'],['custom-software-development','sv-custom','Custom Software'],['cloud-solutions','sv-cloud','Cloud & DevOps'],['ecommerce-development','sv-ecom','E-Commerce Development']];
  return `<section class="section ind-home"><div class="wrap">
    <div class="sec-head-row"><div class="sec-head">${pill('What We Build')}<h2>Software We <em>Build Every Day</em></h2></div>${button('/services/','All Services','btn btn-light')}</div>
    <div class="ind-grid">
      ${items.map(([slug,key,name])=>`<a class="ind-tile" href="/services/${slug}/">${art(key)}<div class="it-foot"><h3>${esc(name)}</h3><span class="it-go">${arw}</span></div></a>`).join('')}
    </div>
  </div></section>`;
}
function insightsSection(){
  return `<section class="section ins-home"><div class="wrap">
    <div class="sec-head-row"><div class="sec-head">${pill('Insights')}<h2>Notes On Building <em>Better Software</em></h2></div>
      <div class="slider-nav"><button class="slider-btn" data-slide="prev" aria-label="Previous articles">${ul}</button><button class="slider-btn" data-slide="next" aria-label="Next articles">${ur}</button></div>
    </div>
    <div data-slider-wrap><div class="slider" data-slider>
      ${blogs.map((b,i)=>`<article class="post ins-card"><a href="/blog/${b[1]}/" aria-label="${esc(b[0])}">${art(INSIGHT_ART[i%INSIGHT_ART.length],'0 0 320 200')}<div class="ic-body"><span class="post-tag">${esc(b[4])}</span><h3>${esc(b[0])}</h3><span class="it-go">${arw}</span></div></a></article>`).join('')}
    </div></div>
  </div></section>`;
}
function faqSection(){
  return `<section class="section faq-home"><div class="wrap">
    <div class="sec-head">${pill('FAQ')}<h2>Questions We Hear <em>Often</em></h2><p>Quick answers about how we work. Open any question to read more.</p></div>
    <div class="faq">${faqHome.map((q,i)=>`<div class="faq-item"><button class="faq-q" aria-expanded="false"><span class="fq-num">${String(i+1).padStart(2,'0')}</span><span class="fq-text">${esc(q[0])}</span><span class="fq-ico">${plus}</span></button><div class="faq-a"><div><p>${esc(q[1])}</p></div></div></div>`).join('')}</div>
    <p class="faq-more">Still have a question? <a href="mailto:info@ryvont.com">Email info@ryvont.com ${arw}</a></p>
  </div></section>`;
}
function contactSection(){
  return `<section class="section curve-zone" id="contact">${curveEdge()}${footBlobs}<div class="wrap"><div class="contact-grid">
    <div class="contact-info">${pill('Contact')}<h2>Let’s Talk About What You Are Building</h2><p>Share a little context and we will reply with a practical next step — usually within one business day.</p>
      <div class="c-lines">
        <div class="c-line">${ico('mail')}<div><b>Email</b><span><a href="mailto:info@ryvont.com">info@ryvont.com</a></span></div></div>
        <div class="c-line">${ico('clock')}<div><b>Response Time</b><span>Within one business day</span></div></div>
        <div class="c-line">${ico('pin')}<div><b>Collaboration</b><span>Working across time zones</span></div></div>
      </div>
    </div>
    <form class="contact-form" id="contactForm">
      <div class="form-grid">
        <div class="field"><label for="cf-name">Name</label><input id="cf-name" name="name" type="text" placeholder="Your name" required></div>
        <div class="field"><label for="cf-email">Work Email</label><input id="cf-email" name="email" type="email" placeholder="you@company.com" required></div>
        <div class="field"><label for="cf-company">Company</label><input id="cf-company" name="company" type="text" placeholder="Company name"></div>
        <div class="field"><label for="cf-service">Service</label><select id="cf-service" name="service"><option>Custom Software</option><option>Web Application</option><option>Mobile App</option><option>AI & Machine Learning</option><option>Cloud & DevOps</option><option>Dedicated Team</option><option>Not Sure Yet</option></select></div>
        <div class="field full"><label for="cf-message">What Are You Building?</label><textarea id="cf-message" name="message" placeholder="A short description of the project, the problem, or the timeline." required></textarea></div>
      </div>
      <div class="form-status" id="formStatus" role="status"></div>
      <p class="form-note">Prefer email? Write to <a href="mailto:info@ryvont.com" style="color:var(--accent)">info@ryvont.com</a>.</p>
      <button class="btn btn-dark" type="submit" style="margin-top:14px">Send Message ${arw}</button>
    </form>
  </div></div></section>`;
}
function home(){
  return `<main>${heroHome()}${partnerBand()}${homeProducts()}${techsSection()}${whySection()}${ctaSection()}${industriesSection()}${insightsSection()}${faqSection()}${contactSection()}</main>`;
}

/* ---------------- shared page parts ---------------- */
/* ---------- shared v2 building blocks (iOS style, live art instead of photos) ---------- */
const TICK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const svgIco=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]||ICON.code}</svg>`;
function artForSlug(slug){const k=serviceIcon(slug);return {ai:'sv-ai-llm',mobile:'sv-mobile',cloud:'sv-cloud',design:'cx',chart:'sv-web',shield:'sv-cloud',team:'sv-custom',gear:'api'}[k]||(/commerce|crm|erp/.test(slug)?'sv-ecom':/web|website|saas|mvp|product/.test(slug)?'sv-web':'sv-custom');}
const CASE_FB={'music-recommendation-system':'sv-mobile','natural-language-processing-toolkit':'ai','hololens-facilitation-tool':'cx','cvparser-documents':'legacy','optical-character-recognition-document':'p-secure-pdf-viewer','product-recognition':'sv-ecom','semantic-search-for-travel-place-document':'sv-ai-llm'};
const caseArt=p=>ART['pr-'+p[1]]?art('pr-'+p[1],'0 0 360 200'):art(CASE_FB[p[1]]||'sv-custom');
const kicker=t=>`<span class="ab-kick"><em></em>${t}</span>`;
const frameVis=(artHtml,badges='')=>`<div class="cs-show ph-vis" aria-hidden="true"><div class="ab-orb"></div><div class="ph-frame cs-frame">${artHtml}</div>${badges}</div>`;
const badge=(txt,cls,ok=true)=>`<span class="ab-badge ${cls}">${ok?`<i>${TICK}</i>`:''}${txt}</span>`;
function hero2(o){
  const crumbs=[['Home','/'],...(o.crumbs||[])];
  return `<section class="pr-hero ph2${o.vis?'':' single'}"><div class="wrap pr-hero-in">
    <div class="pr-hero-copy">
      <div class="crumbs">${crumbs.map((c,i)=>i<crumbs.length-1&&c[1]?`<a href="${c[1]}">${esc(c[0])}</a><span>/</span>`:`<span>${esc(c[0])}</span>`).join('')}</div>
      ${o.kick?kicker(o.kick):''}
      <h1><span>${o.l1}</span>${o.l2?`<span class="ab-acc">${o.l2}</span>`:''}</h1>
      ${o.desc?`<p>${o.desc}</p>`:''}
      ${o.extra||''}
      ${o.btns===''?'':`<div class="hero-btns">${o.btns||`${link('/contact/','Start A Project '+arw,'btn btn-dark')}${link('/case-studies/','See Our Work','btn btn-light')}`}</div>`}
    </div>
    ${o.vis||''}
  </div></section>`;
}
function pageHero(o){
  // Legacy signature kept so every caller upgrades at once. Title "A <em>B</em>" becomes two lines.
  const m=String(o.title).match(/^(.*?)\s*<em>(.*)<\/em>\s*$/);
  const imgMap={'studio/services-hero.jpg':'sv-web','studio/technologies-hero.jpg':'api','studio/industries-hero.jpg':'sv-custom','studio/contact-hero.jpg':'sv-ai-llm'};
  const key=o.artKey||imgMap[o.imgName];
  return hero2({crumbs:[[o.crumb]],kick:o.pill||'Ryvont',l1:m?m[1]:o.title,l2:m?m[2]:'',desc:o.desc,btns:o.btns,vis:o.noVis||!key?'':frameVis(art(key,o.vb),badge('Weekly demos','ph-b1')+badge('<b>Senior</b> teams','ph-b2',false))});
}
function capCard(c,i=0){
  return `<a class="pr-card" href="/services/${c[1]}/" style="--i:${i}"><div class="pr-card-art">${art(artForSlug(c[1]))}</div><div class="pr-card-body"><div class="pr-meta"><span class="cs-tag">Service</span></div><h3>${esc(c[0])}</h3><p>${esc(c[2])}</p><div class="pr-card-foot"><span class="cs-more">Explore service</span><span class="it-go">${arw}</span></div></div></a>`;
}
function caseCard(p,i=0){
  return `<a class="pr-card" data-cat="${esc(p[4])}" href="/case-studies/${p[1]}/" style="--i:${i}"><div class="pr-card-art">${caseArt(p)}</div><div class="pr-card-body"><div class="pr-meta"><span class="cs-tag">${esc(p[4])}</span></div><h3>${esc(p[0])}</h3><p>${esc(p[2])}</p><div class="pr-card-foot"><span class="cs-more">View concept</span><span class="it-go">${arw}</span></div></div></a>`;
}
function postCard(b,i=0){
  return `<a class="bl-card" href="/blog/${b[1]}/" style="--i:${i}"><div class="bl-card-art">${art(INSIGHT_ART[blogs.indexOf(b)%INSIGHT_ART.length],'0 0 320 200')}</div><div class="bl-card-body"><span class="bl-topic tp-${b[4].toLowerCase().replace(/[^a-z]+/g,'')}">${esc(b[4])}</span><h3>${esc(b[0])}</h3><p>${esc(b[2])}</p><span class="bl-read">Read article <b>${arw}</b></span></div></a>`;
}
const relSec=(kick,l1,em,btn,cards,cls='pr-grid')=>`<section class="section"><div class="wrap"><div class="v2-head-row"><div>${kicker(kick)}<h2>${l1} <em>${em}</em></h2></div>${btn||''}</div><div class="${cls}">${cards}</div></div></section>`;
function notFound(){
  return `<main class="prod2">${hero2({crumbs:[['Page Not Found']],kick:'Error 404',l1:'This Page',l2:'Wandered Off',desc:'It has moved or never existed. Start again from one of these.',btns:`${link('/','Back To Home '+arw,'btn btn-dark')}${link('/services/','Our Services','btn btn-light')}`,vis:`<div class="nf-vis" aria-hidden="true"><div class="ab-orb"></div><b class="nf-num">4<span class="nf-o">${svgIco('ai')}</span>4</b><span class="ab-badge nf-b"><i>${TICK}</i>Searching…</span></div>`})}</main>`;
}

/* ---------------- inner pages ---------------- */
function serviceIcon(slug){
  if(/ai|machine|face|recommend|generative|chatbot/.test(slug)) return 'ai';
  if(/mobile|ios|android|cross-platform/.test(slug)) return 'mobile';
  if(/cloud|devops/.test(slug)) return 'cloud';
  if(/design|ui-ux/.test(slug)) return 'design';
  if(/data|analytics/.test(slug)) return 'chart';
  if(/security|cyber|qa|quality/.test(slug)) return 'shield';
  if(/team|staff|hire|onshore|outsourc|consult/.test(slug)) return 'team';
  if(/api|erp|crm|backend/.test(slug)) return 'gear';
  return 'code';
}
function servicesIndex(){
  const groups=[
    ['Build','code','Software you can ship and keep.','custom-software-development','web-application-development','mobile-app-development','back-end-development','ios-app-development','android-app-development','cross-platform-development','corporate-website-development'],
    ['Product','design','From a narrow first release to a product the team can run.','saas-development','mvp-development','product-engineering','proof-of-concept-development','ui-ux-design'],
    ['Data And AI','ai','Models and reporting tied to a decision, not a demo.','ai-machine-learning','machine-learning-development','generative-ai-solutions','generative-ai-consulting','ai-chatbot-development','chatbot-development','face-recognition-ai','ai-recommendation-systems','data-engineering-analytics'],
    ['Platforms','cloud','Systems that connect the business without a rewrite.','cloud-solutions','cloud-migration','devops-automation','api-development-integration','enterprise-software','software-modernization','ecommerce-development','crm-development','erp-development'],
    ['Teams','team','People and practice around the build.','dedicated-development-teams','it-staff-augmentation','onshore-development-teams','hire-software-developers','software-consulting','software-development-outsourcing','quality-assurance-testing','cybersecurity-engineering']
  ];
  const vis=`<div class="ab-stack" aria-hidden="true"><div class="ab-orb"></div><div class="ab-card c1">${art('sv-web')}</div><div class="ab-card c2">${art('sv-mobile')}</div><div class="ab-card c3">${art('sv-ai-llm')}</div>${badge(capabilities.length+' services','b1')}${badge('<b>5</b> service groups','b2',false)}</div>`;
  return `<main class="prod2 v2">${hero2({crumbs:[['Services']],kick:'What We Do',l1:'Software Services For',l2:'Real Business Needs',desc:'From the first product plan to a mature platform, we cover the full software lifecycle.',vis})}
  <section class="section"><div class="wrap">
    <div class="sv-jump">${groups.map((g,i)=>`<a href="#grp-${i}" style="--i:${i}"><span>${svgIco(g[1])}</span><b>${esc(g[0])}</b><small>${g.slice(3).filter(sl=>capBySlug[sl]).length}</small></a>`).join('')}</div>
    ${groups.map((g,gi)=>`<section class="sv-group" id="grp-${gi}">
      <header class="sv-ghead"><span class="sv-gic">${svgIco(g[1])}</span><div><h2>${esc(g[0])}</h2><p>${esc(g[2])}</p></div></header>
      <div class="sv-list">${g.slice(3).map((sl,i)=>{const c=capBySlug[sl]; if(!c) return ''; return `<a class="sv-row" href="/services/${c[1]}/" style="--i:${i}"><span class="sv-ric">${svgIco(serviceIcon(c[1]))}</span><span class="sv-rtx"><b>${esc(c[0])}</b><small>${esc(c[2])}</small></span><span class="it-go">${arw}</span></a>`;}).join('')}</div>
    </section>`).join('')}
  </div></section>
  ${ctaSection()}</main>`;
}
const techCat={
 Backend:{tag:'Server-side engineering for products that must stay reliable under real load.',focus:'APIs, services, and data layers',best:'Business-critical platforms',uses:[['code','Service And API Builds','Clean interfaces and services that other teams and products can build on.'],['gear','Legacy Modernization','Phased replacement of aging systems without a big-bang rewrite.'],['shield','Reliability And Testing','Tests, monitoring, and failure paths designed in from the first release.']],choose:'We reach for it when the product needs predictable behavior under load, a hiring pool we can staff from, and a maintenance cost the team can carry for years.',avoid:'We pass when a simpler tool already covers the need, or when the ecosystem would lock the product into a rewrite later.'},
 Frontend:{tag:'Interface engineering that keeps complex products fast and understandable.',focus:'Web interfaces and design systems',best:'Customer-facing products',uses:[['design','Product Interfaces','Screens and flows that make complex work feel simple.'],['code','Component Systems','Reusable, documented components that keep large products consistent.'],['chart','Performance Work','Loading, rendering, and interaction budgets treated as features.']],choose:'We choose it when the interface carries real business logic and needs a component model the whole team can extend safely.',avoid:'We pass when the product is mostly content, where a lighter approach ships faster and costs less to maintain.'},
 Mobile:{tag:'Mobile products built for the conditions people actually use them in.',focus:'iOS and Android applications',best:'Field and consumer apps',uses:[['mobile','Field-Ready Apps','Offline-tolerant flows for teams working outside perfect connectivity.'],['design','Consumer Experiences','Onboarding and daily use designed around real attention spans.'],['gear','Release Pipelines','Store releases, beta tracks, and crash monitoring handled as routine.']],choose:'We pick it when one codebase must serve both platforms well, or when native depth is worth the extra discipline.',avoid:'We pass when a responsive web app already meets the need, avoiding store overhead the product does not benefit from.'},
 AI:{tag:'Practical machine learning tied to measurable product value.',focus:'Models, pipelines, and evaluation',best:'Data-rich products',uses:[['ai','Applied Models','Prediction, vision, and language features grounded in your own data.'],['chart','Evaluation First','Accuracy, drift, and failure cases measured before and after launch.'],['gear','ML Pipelines','Training, versioning, and deployment that a normal engineering team can run.']],choose:'We use it when the data exists, the decision matters, and a measured baseline can prove the model earns its place.',avoid:'We pass when rules or simpler statistics solve the problem honestly — AI is not a demo layer here.'},
 Cloud:{tag:'Infrastructure that stays boring in the best way: predictable and observable.',focus:'Hosting, automation, and reliability',best:'Scaling and regulated platforms',uses:[['cloud','Cloud Architecture','Environments sized for today with a clear path to tomorrow.'],['gear','Delivery Automation','Build, test, and deploy pipelines that remove manual risk.'],['shield','Cost And Security','Spending, access, and backups reviewed as part of the design.']],choose:'We choose it when the product needs repeatable environments, controlled access, and a cost model the business can forecast.',avoid:'We pass when the workload is small and stable enough that managed simplicity beats custom infrastructure.'},
 Data:{tag:'Data systems that turn operational records into decisions.',focus:'Pipelines, warehouses, and reporting',best:'Reporting-heavy operations',uses:[['chart','Decision Reporting','Dashboards built around the questions operators actually ask.'],['code','Data Pipelines','Ingestion and transformation with lineage and quality checks.'],['gear','Warehouse Design','Models that stay understandable as sources and volume grow.']],choose:'We reach for it when volume or complexity outgrows spreadsheets and the business needs one trustworthy picture.',avoid:'We pass when a single database and honest reporting already answer the question without extra machinery.'},
 Delivery:{tag:'Engineering discipline that keeps releases calm and reversible.',focus:'Quality, automation, and operations',best:'Teams shipping continuously',uses:[['shield','Quality Engineering','Test strategy and automation matched to the risk of each change.'],['gear','DevOps Practice','Pipelines, environments, and observability that make releases routine.'],['clock','Release Cadence','Small, reversible changes instead of rare, risky launches.']],choose:'We apply it when the cost of a bad release is high, or when the team wants to ship weekly without fear.',avoid:'We pass when process would outweigh the product — discipline scales to the team, not the other way around.'}
};
const indCopy={
 'healthcare':{pull:'Clinical teams need software that respects how care actually happens.',challenge:'Healthcare products carry real constraints: patient privacy, audit trails, and workflows that cannot stop while a system changes. Off-the-shelf tools rarely fit the way a specific care team operates.',approach:'We design around the daily workflow first — intake, records, review, and reporting — then build in phases so care continues while the software improves.',checks:['Patient intake and record workflows','Role-based access and audit trails','Reporting for clinical and ops teams','Integrations with existing systems'],builds:[['shield','Privacy-First Records','Access control and auditability designed in from the first release.'],['clock','Scheduling And Intake','Booking, triage, and follow-up flows that match how the team works.'],['chart','Clinical Reporting','Clear dashboards for outcomes, load, and operational follow-up.']]},
 'financial-services':{pull:'Finance software earns trust through accuracy, auditability, and calm operations.',challenge:'Financial products live under reconciliation, compliance, and uptime pressure. A wrong number or a missing audit trail costs more than a delayed feature.',approach:'We build ledgers, reporting, and controls as first-class features, with tests around every calculation and a phased path off legacy systems.',checks:['Transaction and reconciliation flows','Audit trails and role-based controls','Reporting and data exports','Secure integrations with providers'],builds:[['chart','Reporting You Can Trust','Numbers that reconcile, with the trail to prove it.'],['shield','Controls And Access','Permissions and approvals shaped around real finance operations.'],['gear','Provider Integrations','Connections to payment, banking, and data providers with retry and monitoring.']]},
 'retail-ecommerce':{pull:'Commerce software should keep selling while it improves.',challenge:'Retail teams juggle inventory, orders, and customers across channels. Peak traffic and catalog changes punish fragile systems.',approach:'We build storefronts and operations tools that stay fast under load and keep stock, orders, and reporting in one coherent picture.',checks:['Catalog, stock, and order workflows','Checkout and payment integrations','Customer accounts and support tools','Sales and inventory reporting'],builds:[['code','Storefronts That Convert','Fast, accessible shopping experiences built for peak days.'],['gear','Order Operations','One place for orders, stock, and fulfillment status.'],['chart','Commerce Reporting','Sales, margin, and inventory visibility without spreadsheet glue.']]},
 'education':{pull:'Learning platforms work when they respect the time of teachers.',challenge:'Education products serve students, teachers, and administrators at once, each with a different view of the same data.',approach:'We design role-specific flows — enrollment, delivery, grading, and reporting — so each group gets a tool that feels made for them.',checks:['Enrollment and course workflows','Content delivery and assessment','Teacher and admin dashboards','Parent and student communication'],builds:[['design','Course Experiences','Learning flows that keep students oriented and engaged.'],['team','Role-Based Dashboards','Separate, clear views for teachers, students, and admins.'],['chart','Progress Reporting','Assessment and completion data turned into usable insight.']]},
 'logistics':{pull:'Logistics software is judged on the road, not in the demo.',challenge:'Fleet and delivery operations depend on timing, visibility, and exception handling. Dispatchers need truth in real time, not the report from yesterday.',approach:'We build tracking, dispatch, and exception workflows around the actual route plan, with offline-tolerant mobile tools for the field.',checks:['Dispatch and route planning','Fleet and driver visibility','Delivery proof and exceptions','Customer and partner tracking'],builds:[['pin','Live Operations View','Dispatch, status, and exceptions in one operational picture.'],['mobile','Field Mobile Tools','Driver and agent apps that work through poor connectivity.'],['chart','Delivery Analytics','On-time, cost, and exception trends that operators can act on.']]},
 'real-estate':{pull:'Property software should make complex transactions feel simple.',challenge:'Real estate moves through listings, visits, offers, and paperwork with many parties and long timelines. Lost context costs deals.',approach:'We build pipeline, document, and communication tools that keep the history of every deal in one place, from first inquiry to close.',checks:['Listing and pipeline management','Visit, offer, and document flows','Client communication history','Portfolio and performance reporting'],builds:[['code','Deal Pipelines','Every inquiry, visit, and offer tracked with its full history.'],['shield','Document Workflows','Contracts and approvals organized, versioned, and findable.'],['chart','Portfolio Insight','Occupancy, pipeline, and performance reporting for operators.']]}
};
function serviceDetail(slug){
  const c=capBySlug[slug]; if(!c) return notFound();
  const related=capabilities.filter(x=>x[1]!==slug&&serviceIcon(x[1])===serviceIcon(slug)).concat(capabilities.filter(x=>x[1]!==slug)).filter((x,i,a)=>a.indexOf(x)===i).slice(0,3);
  const helps=[['doc','A clear scope and delivery plan'],['team','Senior engineers with direct access'],['clock','Short increments and weekly demos'],['check','Testing and launch support'],['book','Documentation and handover'],['shield','An ongoing support option']];
  const outcomes=[['code','A Scoped First Release','The first release is scoped around the workflow that matters most, so value lands early.'],['gear','A Maintainable System','Architecture, tests, and docs are part of the build. The next engineer can pick it up.'],['chart','A Visible Delivery','Weekly demos and written decisions keep scope and trade-offs in the open.']];
  const steps=[['Discover','Users, constraints, and success measures aligned.','eye'],['Design','Flows and architecture reviewed before the build.','design'],['Build','Working software at every weekly demo.','code'],['Launch','Testing, rollout, docs, and support.','shield']];
  const vis=frameVis(art(artForSlug(slug)),badge('Working software every week','ph-b1')+`<span class="ab-badge ph-b2"><i class="ph-ic">${svgIco(serviceIcon(slug))}</i>${esc(c[0])}</span>`);
  return `<main class="prod2 about2 v2">${hero2({crumbs:[['Services','/services/'],[c[0]]],kick:'Service',l1:esc(c[0]),desc:esc(c[2]),btns:`${link('/contact/','Start A Project '+arw,'btn btn-dark')}${link('/case-studies/','See Our Work','btn btn-light')}`,extra:`<div class="v2-facts">${[['team','Small senior team'],['clock','Weekly demos'],['doc','Written decisions']].map(f=>`<span>${svgIco(f[0])}${f[1]}</span>`).join('')}</div>`,vis})}
  <section class="section ab-values-sec"><div class="wrap">
    <div class="ab-head">${kicker('What You Get')}<h2>What This Engagement <em>Delivers</em></h2></div>
    <div class="ab-values">${outcomes.map((o,i)=>`<article class="ab-val" style="--i:${i}"><span class="ab-val-ic">${svgIco(o[0])}</span><h3>${o[1]}</h3><p>${o[2]}</p><span class="ab-val-n">0${i+1}</span></article>`).join('')}</div>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="ab-head">${kicker('How It Runs')}<h2>From First Call To <em>Release</em></h2></div>
    <div class="ab-steps"><div class="ab-rail" aria-hidden="true"><span></span></div>${steps.map((st,i)=>`<div class="ab-step" style="--i:${i}"><span class="ab-step-ic">${markKey(st[2])}</span><small>Step 0${i+1}</small><h3>${st[0]}</h3><p>${st[1]}</p></div>`).join('')}</div>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="ab-head">${kicker('No Surprises')}<h2>What You Can <em>Expect</em></h2></div>
    <div class="cr-habits">${helps.map((h,i)=>`<div class="cr-habit" style="--i:${i}"><span>${markKey(h[0])}</span><b>${h[1]}</b></div>`).join('')}</div>
  </div></section>
  ${relSec('Pairs Well','Related','Services',link('/services/','All Services','btn btn-light'),related.map(capCard).join(''))}
  ${ctaSection({lead:'Let’s Plan Your',words:[c[0].replace(/ Development$/,''),'First Release','Next Feature','Roadmap']})}</main>`;
}
function techsIndex(){
  const cats=[...new Set(tools.map(t=>t[2]))];
  const orbit=tools.slice(0,10);
  const vis=`<div class="tp-orbit-wrap" aria-hidden="true"><div class="ab-orb"></div><div class="tp-ring r1"></div><div class="tp-ring r2"></div>
    <div class="tp-core"><img src="/assets/images/ryvont-rv-logo.png" class="logo-light" alt=""><img src="/assets/images/ryvont-rv-logo-dark.png" class="logo-dark" alt=""></div>
    <div class="tp-orb o1">${orbit.slice(0,5).map((t,i)=>`<span class="tp-sat" style="--a:${i*72}deg"><i>${techIcon(t[0])}</i></span>`).join('')}</div>
    <div class="tp-orb o2">${orbit.slice(5,10).map((t,i)=>`<span class="tp-sat" style="--a:${i*72+36}deg"><i>${techIcon(t[0])}</i></span>`).join('')}</div>
    ${badge(tools.length+' technologies','b1')}</div>`;
  return `<main class="prod2 v2">${hero2({crumbs:[['Technologies']],kick:'Our Toolkit',l1:'Technology Chosen For',l2:'The Long Run',desc:'We pick tools that fit the product, the team, and the maintenance plan, not whatever is trending.',vis})}
  <section class="section"><div class="wrap">
    <div class="cs-bar"><div class="chips" data-filter-group="#techGroups">${['All',...cats].map((c,i)=>`<button class="chip ${i===0?'active':''}" data-filter="${i===0?'all':esc(c)}">${esc(c)}</button>`).join('')}</div><span class="cs-note">${tools.length} tools</span></div>
    <div class="tech-groups v2-tech" id="techGroups">
      ${cats.map(cat=>`<div class="tech-group" data-cat="${esc(cat)}"><h3>${esc(cat)}<small>${tools.filter(t=>t[2]===cat).length}</small></h3><div class="tech-grid">${tools.filter(t=>t[2]===cat).map((t,i)=>`<a class="tech-tile" href="/technologies/${t[1]}/" style="--i:${i}"><span class="tech-ico">${techIcon(t[0])}</span><span><b>${esc(t[0])}</b><small>${esc(t[2])}</small></span><span class="it-go">${arw}</span></a>`).join('')}</div></div>`).join('')}
    </div>
  </div></section>${ctaSection()}</main>`;
}
function techDetail(slug){
  const t=toolBySlug[slug]; if(!t) return notFound();
  const cat=techCat[t[2]]||techCat.Backend;
  const pairs=[...tools.filter(x=>x[1]!==slug&&x[2]===t[2]).slice(0,4),...tools.filter(x=>x[2]!==t[2]).slice(0,2)];
  const ti=tools.indexOf(t);
  const proof=[projects[ti%projects.length],projects[(ti+2)%projects.length]];
  const vis=`<div class="tp-orbit-wrap" aria-hidden="true"><div class="ab-orb"></div><div class="tp-ring r1"></div><div class="tp-ring r2"></div>
    <div class="tp-core big">${techIcon(t[0])}</div>
    <div class="tp-orb o1">${pairs.slice(0,6).map((x,i)=>`<span class="tp-sat" style="--a:${i*60}deg"><i>${techIcon(x[0])}</i></span>`).join('')}</div>
    ${badge(esc(t[2]),'b1')}</div>`;
  const spec=[['Category',t[2],'layers'],['Focus',cat.focus,'eye'],['Best For',cat.best,'spark'],['Engagement','Project or dedicated team','team'],['Support','Post-launch support available','shield']];
  return `<main class="prod2 about2 v2">${hero2({crumbs:[['Technologies','/technologies/'],[t[0]]],kick:'Technology',l1:esc(t[0]),desc:esc(cat.tag),btns:`${link('/contact/','Talk To An Engineer '+arw,'btn btn-dark')}${link('/technologies/','All Technologies','btn btn-light')}`,vis})}
  <section class="section"><div class="wrap v2-split">
    <div class="v2-sticky">${kicker('At A Glance')}<h2>${esc(t[0])} <em>In Short</em></h2><p class="v2-muted">How we use it, and what kind of work it suits best.</p></div>
    <div class="ios-list">${spec.map(r=>`<div class="ios-row"><span class="ios-ic">${svgIco(r[2])}</span><span class="ios-k">${r[0]}</span><span class="ios-v">${esc(r[1])}</span></div>`).join('')}</div>
  </div></section>
  <section class="section ab-values-sec"><div class="wrap">
    <div class="ab-head">${kicker('Where It Fits')}<h2>Where ${esc(t[0])} <em>Shines</em></h2></div>
    <div class="ab-values">${cat.uses.map((u,i)=>`<article class="ab-val" style="--i:${i}"><span class="ab-val-ic">${svgIco(u[0])}</span><h3>${esc(u[1])}</h3><p>${esc(u[2])}</p><span class="ab-val-n">0${i+1}</span></article>`).join('')}</div>
  </div></section>
  <section class="section-tight"><div class="wrap v2-yesno">
    <div class="v2-yes"><span class="v2-yn">${TICK}</span><h3>When We Choose It</h3><p>${esc(cat.choose)}</p></div>
    <div class="v2-no"><span class="v2-yn"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg></span><h3>When We Don’t</h3><p>${esc(cat.avoid)}</p></div>
  </div></section>
  ${relSec('Stack','Pairs Well','With',link('/technologies/','All Technologies','btn btn-light'),pairs.map((p,i)=>`<a class="tech-tile" href="/technologies/${p[1]}/" style="--i:${i}"><span class="tech-ico">${techIcon(p[0])}</span><span><b>${esc(p[0])}</b><small>${esc(p[2])}</small></span><span class="it-go">${arw}</span></a>`).join(''),'tech-grid v2-tech')}
  ${relSec('Illustrative','Project','Directions',link('/case-studies/','All Project Concepts','btn btn-light'),proof.map(caseCard).join(''),'pr-grid two')}
  ${ctaSection({lead:'Build With '+esc(t[0])+' On Your',words:['Next Product','MVP','Platform','Rebuild']})}</main>`;
}
function industriesIndex(){
  return `<main class="prod2 v2">${pageHero({crumb:'Industries',pill:'Industries',title:'Software For The <em>Work You Do</em>',desc:'The same delivery discipline, adapted to the constraints of each kind of operation.',artKey:'sv-custom'})}
  <section class="section"><div class="wrap"><div class="pr-grid">
    ${industries.map((i,k)=>`<a class="pr-card" href="/industries/${i[1]}/" style="--i:${k}"><div class="pr-card-art">${art(i[1])}</div><div class="pr-card-body"><div class="pr-meta"><span class="cs-tag">0${k+1}</span></div><h3>${esc(i[0])}</h3><p>${esc(i[2])}</p><div class="pr-card-foot"><span class="cs-more">Explore</span><span class="it-go">${arw}</span></div></div></a>`).join('')}
  </div></div></section>${ctaSection()}</main>`;
}
function industryDetail(slug){
  const i=indBySlug[slug]; if(!i) return notFound();
  const copy=indCopy[slug]||{pull:i[2],challenge:i[2],approach:'Ryvont works with the people who use the system every day, then designs around the real workflow instead of an idealized one.',checks:['Customer and operations workflows','Data capture, reporting, and integrations','Internal tools and role-based access','Modernizing legacy systems in phases'],builds:[['code','Workflow Software','Tools shaped around the way the team works.'],['chart','Reporting','Dashboards built around real questions.'],['gear','Integrations','Systems connected without a rewrite.']]};
  const catMap={'healthcare':'Healthcare','financial-services':'Finance','logistics':'Logistics'};
  const matched=projects.filter(p=>p[4]===catMap[slug]);
  const related=(matched.length?matched:projects).slice(0,3);
  return `<main class="prod2 about2 v2">${hero2({crumbs:[['Industries','/industries/'],[i[0]]],kick:'Industry',l1:esc(i[0]),desc:esc(i[2]),btns:`${link('/contact/','Discuss Your Project '+arw,'btn btn-dark')}${link('/industries/','All Industries','btn btn-light')}`,vis:frameVis(art(slug),badge('Built around the real workflow','ph-b1'))})}
  <section class="section"><div class="wrap v2-split">
    <div class="v2-sticky">${kicker('The Reality')}<h2>On The <em>Ground</em></h2><p class="v2-pull">${esc(copy.pull)}</p></div>
    <div class="v2-prose-card"><p>${esc(copy.challenge)}</p><p>${esc(copy.approach)}</p><div class="v2-checks">${copy.checks.map(c=>`<span><i>${TICK}</i>${esc(c)}</span>`).join('')}</div></div>
  </div></section>
  <section class="section ab-values-sec"><div class="wrap">
    <div class="ab-head">${kicker('What We Build')}<h2>Software For <em>${esc(i[0])}</em></h2></div>
    <div class="ab-values">${copy.builds.map((b,k)=>`<article class="ab-val" style="--i:${k}"><span class="ab-val-ic">${svgIco(b[0])}</span><h3>${esc(b[1])}</h3><p>${esc(b[2])}</p><span class="ab-val-n">0${k+1}</span></article>`).join('')}</div>
  </div></section>
  ${relSec('Illustrative','Related','Concepts',link('/case-studies/','All Project Concepts','btn btn-light'),related.map(caseCard).join(''))}
  ${ctaSection()}</main>`;
}
function casesIndex(){
  // Project concepts, home-style: auto-playing showcase hero + filterable live-art cards.
  const cats=[...new Set(projects.map(p=>p[4]))];
  const fb={'music-recommendation-system':'sv-mobile','natural-language-processing-toolkit':'ai','hololens-facilitation-tool':'cx','cvparser-documents':'legacy','optical-character-recognition-document':'p-secure-pdf-viewer','product-recognition':'sv-ecom','semantic-search-for-travel-place-document':'sv-ai-llm'};
  const cArt=p=>ART['pr-'+p[1]]?art('pr-'+p[1],'0 0 360 200'):art(fb[p[1]]||'sv-custom');
  const show=projects.filter(p=>ART['pr-'+p[1]]).slice(0,4);
  return `<main class="prod2 cases2">
    <section class="pr-hero"><div class="wrap pr-hero-in">
      <div class="pr-hero-copy">
        <div class="crumbs"><a href="/">Home</a><span>/</span><span>Project Concepts</span></div>
        <span class="ab-kick"><em></em>Project Concepts</span>
        <h1><span>Projects That</span><span class="ab-acc">Show How We Think</span></h1>
        <p>Illustrative software concepts across AI, computer vision, finance, and data. Each one starts from a real workflow.</p>
        <div class="hero-btns">${link('#concepts','Browse Concepts '+arw,'btn btn-dark')}${link('/contact/','Start A Similar Project','btn btn-light')}</div>
      </div>
      <div class="cs-show" aria-hidden="true">
        <div class="ab-orb"></div>
        ${show.map((p,i)=>`<div class="cs-slide" style="--i:${i}"><div class="cs-frame">${cArt(p)}</div><div class="cs-label"><span class="pr-cat">${esc(p[4])}</span><b>${esc(p[0])}</b></div></div>`).join('')}
        <div class="cs-dots">${show.map((_,i)=>`<i style="--i:${i}"></i>`).join('')}</div>
      </div>
    </div></section>
    <section class="section" id="concepts"><div class="wrap">
      <div class="cs-bar"><div class="chips" data-filter-group="#caseList">${['All',...cats].map((c,i)=>`<button class="chip ${i===0?'active':''}" data-filter="${i===0?'all':esc(c)}">${esc(c)}</button>`).join('')}</div><span class="cs-note">${projects.length} concepts · illustrative</span></div>
      <div class="pr-grid cs-grid" id="caseList">
        ${projects.map((p,i)=>`<a class="pr-card" data-cat="${esc(p[4])}" href="/case-studies/${p[1]}/" style="--i:${i%6}">
          <div class="pr-card-art">${cArt(p)}</div>
          <div class="pr-card-body"><div class="pr-meta"><span class="cs-tag">${esc(p[4])}</span></div><h3>${esc(p[0])}</h3><p>${esc(p[2])}</p><div class="pr-card-foot"><span class="cs-more">View concept</span><span class="it-go">${arw}</span></div></div>
        </a>`).join('')}
      </div>
    </div></section>${ctaSection()}</main>`;
}
function caseDetail(slug){
  const p=caseBySlug[slug]; if(!p) return notFound();
  const related=projects.filter(x=>x[1]!==slug&&x[4]===p[4]).concat(projects.filter(x=>x[1]!==slug)).filter((x,i,a)=>a.indexOf(x)===i).slice(0,3);
  const focus=[['eye','Understanding the daily workflow before designing screens'],['spark','Making the core task fast and unambiguous'],['gear','Keeping the architecture maintainable'],['doc','Leaving useful documentation behind']];
  const vis=frameVis(caseArt(p),badge('Illustrative concept','ph-b1')+`<span class="ab-badge ph-b2"><b>${esc(p[4])}</b></span>`);
  return `<main class="prod2 about2 v2">${hero2({crumbs:[['Project Concepts','/case-studies/'],[p[0]]],kick:'Project Concept · '+esc(p[4]),l1:esc(p[0]),desc:esc(p[2]),btns:`${link('/contact/','Start A Similar Project '+arw,'btn btn-dark')}${link('/case-studies/','All Concepts','btn btn-light')}`,vis})}
  <section class="section"><div class="wrap cd-flow">
    <article class="cd-card"><span class="cd-num">01</span>${kicker('The Brief')}<h2>What It <em>Needed To Do</em></h2><p>${esc(p[2])} The goal was a clearer workflow for the people using the system, with a technical foundation that could evolve after the first release.</p></article>
    <article class="cd-card"><span class="cd-num">02</span>${kicker('Our Focus')}<h2>What We <em>Focused On</em></h2><div class="cd-focus">${focus.map((f,i)=>`<div style="--i:${i}"><span>${markKey(f[0])}</span><b>${f[1]}</b></div>`).join('')}</div></article>
    <article class="cd-card cd-out"><span class="cd-num">03</span>${kicker('The Outcome')}<h2>Where It <em>Landed</em></h2><p>A working product concept with a clear path from first use to broader rollout. As with any early-stage build, the next step would be measured with real users before expanding scope.</p></article>
  </div></section>
  ${relSec('Keep Exploring','Related','Concepts',link('/case-studies/','All Project Concepts','btn btn-light'),related.map(caseCard).join(''))}
  ${ctaSection({lead:'Let’s Build Something Like',words:[p[0].length>22?'This Concept':p[0],'Your Idea','A Better Workflow','Your MVP']})}</main>`;
}
function blogIndex(){
  // Insights, magazine-style: featured story hero, topic filters, bento grid with live art.
  const [lead,...rest]=blogs;
  const bArt=i=>art(INSIGHT_ART[i%INSIGHT_ART.length],'0 0 320 200');
  const topics=[...new Set(blogs.map(b=>b[4]))];
  const tcls=t=>'tp-'+t.toLowerCase().replace(/[^a-z]+/g,'');
  return `<main class="prod2 blog2">
    <section class="bl-hero"><div class="wrap">
      <div class="bl-top">
        <div class="pr-hero-copy">
          <div class="crumbs"><a href="/">Home</a><span>/</span><span>Insights</span></div>
          <span class="ab-kick"><em></em>Ryvont Insights</span>
          <h1 class="bl-h1"><span>Notes On Building</span><span class="ab-acc">Better Software</span></h1>
        </div>
        <p class="bl-sub">Short, practical notes from the work: product, engineering, design, and AI. No fluff.</p>
      </div>
      <a class="bl-feature" href="/blog/${lead[1]}/">
        <div class="bl-feature-art">${bArt(0)}<span class="bl-flag">Featured</span></div>
        <div class="bl-feature-copy">
          <span class="bl-topic ${tcls(lead[4])}">${esc(lead[4])}</span>
          <h2>${esc(lead[0])}</h2>
          <p>${esc(lead[2])}</p>
          <span class="pr-go">Read Article <b>${arw}</b></span>
        </div>
      </a>
    </div></section>
    <section class="section bl-list"><div class="wrap">
      <div class="cs-bar"><div class="chips" data-filter-group="#blogGrid">${['All',...topics].map((c,i)=>`<button class="chip ${i===0?'active':''}" data-filter="${i===0?'all':esc(c)}">${esc(c)}</button>`).join('')}</div><span class="cs-note">${blogs.length} articles</span></div>
      <div class="bl-grid" id="blogGrid">
        ${rest.map((b,i)=>`<a class="bl-card${i===0?' wide':''}" data-cat="${esc(b[4])}" href="/blog/${b[1]}/" style="--i:${i}">
          <div class="bl-card-art">${bArt(i+1)}</div>
          <div class="bl-card-body"><span class="bl-topic ${tcls(b[4])}">${esc(b[4])}</span><h3>${esc(b[0])}</h3><p>${esc(b[2])}</p><span class="bl-read">Read article <b>${arw}</b></span></div>
        </a>`).join('')}
      </div>
    </div></section>
    <section class="section-tight"><div class="wrap"><div class="bl-topics">
      <div><span class="ab-kick"><em></em>Browse By Topic</span><h2>What We <em>Write About</em></h2></div>
      <div class="bl-topic-grid">${topics.map((t,i)=>`<button type="button" class="bl-tt ${tcls(t)}" data-jump="${esc(t)}" style="--i:${i}"><span>${markKey(t==='AI'?'ai':t==='Design'?'design':t==='Product'?'layers':'code')}</span><b>${esc(t)}</b><small>${blogs.filter(b=>b[4]===t).length} article${blogs.filter(b=>b[4]===t).length>1?'s':''}</small></button>`).join('')}</div>
    </div></div></section>
    ${ctaSection({kicker:'Got a question?',lead:'Let’s Talk About Your',words:['Product Idea','Legacy System','AI Feature','Next Release'],text:'Read something useful? Tell us what you are working on and we will share a practical next step.'})}
  </main>`;
}
function blogDetail(slug){
  const b=postBySlug[slug]; if(!b) return notFound();
  const bi=blogs.indexOf(b);
  const related=blogs.filter(x=>x[1]!==slug).slice(0,3);
  const tcls='tp-'+b[4].toLowerCase().replace(/[^a-z]+/g,'');
  const toc=['Why It Matters','What We Look At','A Practical Starting Point'];
  const id=t=>t.toLowerCase().replace(/[^a-z]+/g,'-');
  return `<main class="prod2 v2 blogpost">
  <section class="bp-hero"><div class="wrap">
    <div class="crumbs"><a href="/">Home</a><span>/</span><a href="/blog/">Insights</a><span>/</span><span>${esc(b[4])}</span></div>
    <span class="bl-topic ${tcls}">${esc(b[4])}</span>
    <h1>${esc(b[0])}</h1>
    <p class="bp-lead">${esc(b[2])}</p>
    <div class="bp-by"><span class="bp-av"><img src="/assets/images/ryvont-rv-logo.png" class="logo-light" alt=""><img src="/assets/images/ryvont-rv-logo-dark.png" class="logo-dark" alt=""></span><span><b>Ryvont Team</b><small>Insights</small></span></div>
    <div class="bp-art">${art(INSIGHT_ART[bi%INSIGHT_ART.length],'0 0 320 200')}</div>
  </div></section>
  <section class="section bp-body"><div class="wrap bp-layout">
    <aside class="bp-toc"><small>On this page</small>${toc.map(t=>`<a href="#${id(t)}">${t}</a>`).join('')}<div class="bp-share">${link('/contact/','Discuss This '+arw,'pr-go')}</div></aside>
    <article class="bp-article">
      <p class="bp-drop">${esc(b[2])} In practice, the answer usually comes from a short, focused piece of work rather than a large plan written in isolation.</p>
      <h2 id="${id(toc[0])}">${toc[0]}</h2>
      <p>Software decisions compound. A small choice about data shape, access, or scope can either make the next six months easier or quietly slow every future change. Keeping the first release narrow is usually the fastest way to learn what the product actually needs.</p>
      <blockquote>Keeping the first release narrow is usually the fastest way to learn what the product actually needs.</blockquote>
      <h2 id="${id(toc[1])}">${toc[1]}</h2>
      <ul class="bp-list">${['The people using the system and the task they repeat most.','The constraints that will not change: compliance, integrations, or existing systems.','The smallest release that produces useful evidence.','What the team will need to maintain the product after launch.'].map(x=>`<li><span>${TICK}</span>${x}</li>`).join('')}</ul>
      <h2 id="${id(toc[2])}">${toc[2]}</h2>
      <p>Write down the decision you are unsure about, then design the smallest test that would change your mind. That is usually a better use of an early sprint than polishing a feature nobody has used yet.</p>
      <div class="bp-note"><span>${svgIco('mail')}</span><p>Want to talk through a specific product or engineering decision? Email <a href="mailto:info@ryvont.com">info@ryvont.com</a>.</p></div>
    </article>
  </div></section>
  ${relSec('Keep Reading','More','Insights',link('/blog/','All Insights','btn btn-light'),related.map(postCard).join(''),'bl-grid')}
  </main>`;
}
function aboutPage(){
  // About, rebuilt to match home: iOS cards, live software visuals (no stock photos), looping motion.
  const tick='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const kick=t=>`<span class="ab-kick"><em></em>${t}</span>`;
  const caps=['Web Apps','Mobile Apps','AI & LLM','Custom Software','Cloud & DevOps','UI / UX Design','APIs & Integrations','E-Commerce','Data & Analytics','QA & Testing'];
  const capRow=(list,rev)=>`<div class="ab-marq${rev?' rev':''}"><div>${list.concat(list).map(c=>`<span>${markKey(c.includes('AI')?'ai':c.includes('Mobile')?'mobile':c.includes('Cloud')?'cloud':c.includes('Design')?'design':c.includes('Data')?'chart':c.includes('QA')?'check':c.includes('Commerce')?'bag':c.includes('API')?'layers':'code')}${c}</span>`).join('')}</div></div>`;
  const values=[
    ['Clarity Over Volume','Fewer, better-scoped features beat a long list nobody asked for.','<path d="M4 5h16l-6 7.5V19l-4 1.5v-8z"/><circle class="abv-drop" cx="12" cy="2" r="1.4"/>'],
    ['Direct Collaboration','You talk to the people doing the work. No layers in between.','<path class="abv-b1" d="M3 5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H8l-4 3v-3H3"/><path class="abv-b2" d="M18 9h1a2 2 0 0 1 2 2v5h-1v3l-3-3h-4"/>'],
    ['Built To Be Maintained','Readable code, written decisions, and a clean handover.','<path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z"/><path class="abv-chk" pathLength="1" d="M8.5 12l2.5 2.5 4.5-5"/>']
  ];
  const steps=[['Discover','We map the task people repeat most.','eye'],['Design','Flows and screens you can click through.','design'],['Build','Working software, demoed every week.','code'],['Support','Handover, docs, and help after launch.','shield']];
  const stats=[[siteMetrics.services,'+','Software Services'],[siteMetrics.technologies,'+','Technologies'],[siteMetrics.projects,'','Project Concepts']];
  const story=[['Foundation','Start With Delivery Discipline','Software goes better when the plan, the demos, and the decisions stay visible.','shield'],['Expansion','From Apps To Platforms','From custom applications into cloud platforms, data work, and dedicated teams.','layers'],['Today','Practical AI, Real Products','AI and LLM features added where they create real product value.','spark']];
  return `<main class="about2">
  <section class="ab-hero"><div class="wrap ab-hero-in">
    <div class="ab-hero-copy">
      <div class="crumbs"><a href="/">Home</a><span>/</span><span>About Us</span></div>
      ${kick('About Ryvont')}
      <h1><span>We Build Software</span><span class="ab-acc">Teams Keep Using</span></h1>
      <p>A software company that plans, designs, and builds web, mobile, and AI products with the people who will use them.</p>
      <div class="hero-btns">${button('/contact/','Start A Project')}${link('/services/','Our Services','btn btn-light')}</div>
    </div>
    <div class="ab-stack" aria-hidden="true">
      <div class="ab-orb"></div>
      <div class="ab-card c1">${art('sv-web')}</div>
      <div class="ab-card c2">${art('sv-ai-llm')}</div>
      <div class="ab-card c3">${art('sv-cloud')}</div>
      <span class="ab-badge b1"><i>${tick}</i>Demo shipped</span>
      <span class="ab-badge b2"><b>${siteMetrics.technologies}+</b> technologies</span>
    </div>
  </div></section>

  <section class="ab-marquee" aria-label="What we build">${capRow(caps.slice(0,5).concat(caps.slice(5)),false)}${capRow(caps.slice().reverse(),true)}</section>

  <section class="section"><div class="wrap ab-story">
    <div class="ab-term" aria-hidden="true">
      <div class="ab-term-bar"><i></i><i></i><i></i><span>ryvont/how-we-work.md</span></div>
      <div class="ab-term-body">
        ${[['plan','small, senior teams'],['design','around the real task'],['demo','working software every week'],['write','every decision down'],['handover','clean, documented code']].map((l,i)=>`<div class="ab-line" style="--i:${i}"><span class="ab-pr">$</span><b>${l[0]}</b><span class="ab-txt">${l[1]}</span><span class="ab-ok">${tick}</span></div>`).join('')}
        <div class="ab-line ab-last" style="--i:5"><span class="ab-pr">$</span><span class="ab-cur"></span></div>
      </div>
    </div>
    <div class="ab-story-copy">
      ${kick('Our Story')}
      <h2>Built Around <em>Useful Software</em></h2>
      <p>Ryvont exists to make software projects calmer. Short feedback loops, senior people, and documentation treated as part of the product.</p>
      <ul class="ab-list">${['Custom software, web and mobile apps','Cloud platforms and DevOps','Practical AI and LLM features'].map(t=>`<li><span>${tick}</span>${t}</li>`).join('')}</ul>
    </div>
  </div></section>

  <section class="section ab-values-sec"><div class="wrap">
    <div class="ab-head">${kick('What We Value')}<h2>Principles We <em>Actually Use</em></h2></div>
    <div class="ab-values">${values.map((v,i)=>`<article class="ab-val" style="--i:${i}"><span class="ab-val-ic"><svg viewBox="0 0 24 24" aria-hidden="true">${v[2]}</svg></span><h3>${v[0]}</h3><p>${v[1]}</p><span class="ab-val-n">0${i+1}</span></article>`).join('')}</div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="ab-head">${kick('How We Work')}<h2>From Idea To <em>Shipped</em></h2></div>
    <div class="ab-steps"><div class="ab-rail" aria-hidden="true"><span></span></div>
      ${steps.map((st,i)=>`<div class="ab-step" style="--i:${i}"><span class="ab-step-ic">${markKey(st[2])}</span><small>Step 0${i+1}</small><h3>${st[0]}</h3><p>${st[1]}</p></div>`).join('')}
    </div>
  </div></section>

  <section class="section-tight"><div class="wrap"><div class="ab-stats">
    <div class="ab-stats-copy">${kick('By The Numbers')}<h2>Breadth You Can <em>Use</em></h2>${button('/services/','Explore Services','btn btn-white')}</div>
    ${stats.map((st,i)=>`<div class="ab-stat" style="--i:${i}"><svg class="ab-ring" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27"/><circle class="on" cx="32" cy="32" r="27" pathLength="1"/></svg><strong><span data-count="${st[0]}" data-suffix="${st[1]}">${st[0]}${st[1]}</span></strong><small>${st[2]}</small></div>`).join('')}
  </div></div></section>

  <section class="section"><div class="wrap">
    <div class="ab-head">${kick('How We Got Here')}<h2>A Steady <em>Build</em></h2></div>
    <div class="ab-tl"><div class="ab-tl-line" aria-hidden="true"><span></span></div>
      ${story.map((t,i)=>`<div class="ab-tl-item" style="--i:${i}"><span class="ab-tl-dot">${markKey(t[3])}</span><div class="ab-tl-card"><small>${t[0]}</small><h3>${t[1]}</h3><p>${t[2]}</p></div></div>`).join('')}
    </div>
  </div></section>
  ${ctaSection()}</main>`;
}
function contactPage(){
  return `<main class="prod2 v2">${pageHero({crumb:'Contact',pill:'Contact',title:'Tell Us What You Are <em>Building</em>',desc:'A short note is enough to start. We will reply with a practical next step, usually within one business day.',artKey:'sv-ai-llm',btns:`${link('mailto:info@ryvont.com','Email info@ryvont.com '+arw,'btn btn-dark')}`})}${contactSection()}</main>`;
}
function careersPage(){
  const principles=[
    ['design','Clarity Over Volume','Fewer, better-scoped features beat a long list nobody asked for. We help teams choose.'],
    ['team','Direct Collaboration','You work with the people doing the work — no layers of account management.'],
    ['shield','Built To Be Maintained','Readable code, documented decisions, and a handover that leaves your team in control.']
  ];
  const habits=[
    'Senior engineers in every engagement',
    'Clear scope and weekly demos',
    'Documentation you can keep',
    'Support after launch',
    'Decisions documented as the work moves',
    'Work with teams across time zones'
  ];
  const roles=[
    {title:'Junior Developer',area:'Engineering',icon:'code',summary:'Ship well-scoped parts of a web or application product beside a senior engineer, and learn the work by building it.',responsibilities:['Implement features from a written plan, with review from a senior engineer','Add tests for the paths you change and fix defects found in that review','Join the weekly working demo and explain what you shipped','Keep the notes and handover material current for the work you own'],requirements:['Working knowledge of a language the team already ships with, such as JavaScript, Python, Java, or C#','Comfort reading an existing codebase and using version control','Care for readable code, and for checking your own work before it goes to review','Willingness to learn the workflow people repeat before adding scope']},
    {title:'Senior Engineer',area:'Engineering',icon:'gear',summary:'Own a slice of a product from the written plan through implementation, review, and a handover another engineer can pick up.',responsibilities:['Turn a scoped problem into maintainable application code, APIs, and data models','Keep architecture, tests, and written decisions part of the build','Review junior developers’ work and stay present in the weekly demo','Leave documentation so the client team stays in control after launch'],requirements:['A record of building and maintaining production web or application software','Judgment about APIs, data shape, and changes that can ship in small increments','Clear writing with the people who use the product and the people who will maintain it','A habit of keeping the first release narrow and the feedback loop short']},
    {title:'DevOps Engineer',area:'DevOps',icon:'cloud',summary:'Make build, test, and release boring in the useful way: repeatable, observable, and safe to hand over.',responsibilities:['Build and look after pipelines for build, test, and deploy','Keep environments repeatable so a weekly demo comes from a known build','Review access, backups, and release risk with the engineers on the product','Remove manual steps and write the runbook the next person will actually use'],requirements:['Hands-on work with CI/CD, containers, and cloud environments','Familiarity with Docker and delivery automation a normal engineering team can run','Comfort with monitoring, rollback, and least-privilege access','Ability to explain the pipeline in writing, not only to operate it']},
    {title:'Security Manager',area:'Security',icon:'shield',summary:'Bring security review into the way software is planned and built, for products that have to stay trustworthy after launch.',responsibilities:['Set expectations for access, audit, secrets, and handling of sensitive information','Review designs and changes with the engineers doing the work, not only at the end','Track findings to a fix or a written, accepted risk','Advise on practical controls for web, mobile, cloud, and AI features'],requirements:['Experience leading application or product security reviews','Working knowledge of authentication, authorization, and secure delivery','Ability to explain risk in language a delivery team can act on','Comfort pairing with engineers instead of leaving a report behind']},
    {title:'AI Engineer',area:'AI',icon:'ai',summary:'Add practical machine learning where it changes a real product task, and measure whether it earns its place.',responsibilities:['Build AI and machine learning features tied to a user task, not a separate demo','Evaluate accuracy, failure cases, and drift before and after a feature ships','Document model, prompt, and pipeline choices so the team can maintain them','Say when rules or simpler software are the better answer'],requirements:['Experience shipping machine learning or applied language features inside a product','Comfort with Python and with evaluation, not only with a prototype','Judgment about data, limits, and what the model should not do','Ability to explain those limits to the people who will rely on the feature']},
    {title:'Product Designer',area:'Design',icon:'design',summary:'Make complex software feel clear by designing around the task people repeat, then staying with the build.',responsibilities:['Study the daily workflow before drawing screens','Design web and mobile flows that stay understandable as the product grows','Review the work with the engineers who will build it and the people who will use it','Leave a design record the team can keep after handover'],requirements:['A portfolio of product interface work for tools people use to get something done','Experience explaining trade-offs, not only presenting finished screens','Comfort working in short increments beside engineers','Care for accessibility and for the task the user repeats most']},
    {title:'Quality Engineer',area:'Quality',icon:'check',summary:'Give the team a clear view of what was tested, matched to the risk of each change.',responsibilities:['Plan functional, performance, and usability checks around the change being shipped','Automate the paths that must not break between weekly demos','Write defects with the steps and the impact, then confirm the fix','Leave a short record of what was tested with the release'],requirements:['Experience testing web or application software, including automated checks','Skill at finding the workflow that fails, not only the happy path','Defect reports an engineer can reproduce without a meeting','Comfort pairing with developers through a release']}
  ];
  const mail=title=>'mailto:info@ryvont.com?subject='+encodeURIComponent('Role request: '+title);
  const tick='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const areas=[...new Set(roles.map(r=>r.area))];
  const habitIc=['team','clock','doc','shield','book','pin'];
  const roleCard=(r,i)=>`<details class="rl-card" data-cat="${esc(r.area)}" id="${r.title.toLowerCase().replace(/[^a-z0-9]+/g,'-')}" style="--i:${i}">
    <summary><span class="rl-ic">${markKey(r.icon)}</span><span class="rl-head"><span class="cs-tag">${esc(r.area)}</span><b>${esc(r.title)}</b><small>${esc(r.summary)}</small></span><span class="rl-plus" aria-hidden="true"></span></summary>
    <div class="rl-body">
      <div class="rl-cols">
        <div><h4>Responsibilities</h4><ul>${r.responsibilities.map(x=>`<li><span>${tick}</span>${esc(x)}</li>`).join('')}</ul></div>
        <div><h4>Requirements</h4><ul>${r.requirements.map(x=>`<li><span>${tick}</span>${esc(x)}</li>`).join('')}</ul></div>
      </div>
      <div class="rl-apply">${link(mail(r.title),`<span>Request This Role</span><b>${arw}</b>`,'pr-go')}${link('/contact/','Or use the contact page','tlink')}</div>
    </div>
  </details>`;
  const vals=[
    ['Clarity Over Volume','Fewer, better-scoped features beat a long list nobody asked for.','<path d="M4 5h16l-6 7.5V19l-4 1.5v-8z"/><circle class="abv-drop" cx="12" cy="2" r="1.4"/>'],
    ['Direct Collaboration','You talk to the people doing the work. No layers in between.','<path class="abv-b1" d="M3 5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H8l-4 3v-3H3"/><path class="abv-b2" d="M18 9h1a2 2 0 0 1 2 2v5h-1v3l-3-3h-4"/>'],
    ['Built To Be Maintained','Readable code, written decisions, and a clean handover.','<path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z"/><path class="abv-chk" pathLength="1" d="M8.5 12l2.5 2.5 4.5-5"/>']
  ];
  return `<main class="prod2 about2 careers2">
    <section class="pr-hero"><div class="wrap pr-hero-in">
      <div class="pr-hero-copy">
        <div class="crumbs"><a href="/">Home</a><span>/</span><span>Careers</span></div>
        <span class="ab-kick"><em></em>Careers At Ryvont</span>
        <h1><span>Build Useful Software</span><span class="ab-acc">With Us</span></h1>
        <p>Small senior teams, weekly demos, and work you can be proud of. Request a role anytime, no form needed.</p>
        <div class="hero-btns">${link('#roles','See Roles '+arw,'btn btn-dark')}${link('mailto:info@ryvont.com','Email Us','btn btn-light')}</div>
      </div>
      <div class="cr-stage" aria-hidden="true">
        <div class="ab-orb"></div>
        <div class="cr-id">
          <div class="cr-clip"></div>
          <div class="cr-id-top"><img src="/assets/images/ryvont-rv-logo.png" class="logo-light" alt=""><img src="/assets/images/ryvont-rv-logo-dark.png" class="logo-dark" alt=""><span>Team Member</span></div>
          <div class="cr-avatar"><svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg></div>
          <b class="cr-name">This Could Be You</b>
          <div class="cr-roles">${roles.concat(roles[0]).map(r=>`<span>${esc(r.title)}</span>`).join('')}</div>
          <div class="cr-chips"><span>Weekly demos</span><span>Senior teams</span></div>
          <div class="cr-barcode">${Array.from({length:26},(_,i)=>`<i style="--w:${[1,2,1,3,1,2][i%6]}px"></i>`).join('')}</div>
        </div>
        ${areas.map(a=>roles.find(r=>r.area===a)).slice(0,4).map((r,i)=>`<span class="cr-float f${i}"><i>${markKey(r.icon)}</i>${esc(r.area)}</span>`).join('')}
      </div>
    </div></section>

    <section class="section"><div class="wrap">
      <div class="ab-head"><span class="ab-kick"><em></em>How We Work</span><h2>What Working Here <em>Looks Like</em></h2></div>
      <div class="cr-habits">${habits.map((h,i)=>`<div class="cr-habit" style="--i:${i}"><span>${markKey(habitIc[i%habitIc.length])}</span><b>${esc(h)}</b></div>`).join('')}</div>
    </div></section>

    <section class="section ab-values-sec"><div class="wrap">
      <div class="ab-head"><span class="ab-kick"><em></em>What We Value</span><h2>Principles We <em>Actually Use</em></h2></div>
      <div class="ab-values">${vals.map((v,i)=>`<article class="ab-val" style="--i:${i}"><span class="ab-val-ic"><svg viewBox="0 0 24 24" aria-hidden="true">${v[2]}</svg></span><h3>${v[0]}</h3><p>${v[1]}</p><span class="ab-val-n">0${i+1}</span></article>`).join('')}</div>
    </div></section>

    <section class="section" id="roles"><div class="wrap">
      <div class="ab-head"><span class="ab-kick"><em></em>Open To Requests</span><h2>Roles You Can <em>Request</em></h2><p class="cr-sub">Tap a role to see what it involves. Email <a href="mailto:info@ryvont.com">info@ryvont.com</a> anytime.</p></div>
      <div class="cs-bar cr-bar"><div class="chips" data-filter-group="#roleList">${['All',...areas].map((c,i)=>`<button class="chip ${i===0?'active':''}" data-filter="${i===0?'all':esc(c)}">${esc(c)}</button>`).join('')}</div></div>
      <div class="rl-list" id="roleList">${roles.map(roleCard).join('')}</div>
    </div></section>
    ${ctaSection({kicker:'Request a role anytime',lead:'Come Build With Us As',words:roles.slice(0,4).map(r=>r.title),text:'There is no separate application form. Write to info@ryvont.com or send the same note through the contact page.',href:'mailto:info@ryvont.com',btn:'Email Us',msg:'Hi! Which role fits you?'})}
  </main>`;
}
function legalPage(kind){
  const isPrivacy=kind==='privacy';
  return `<main class="prod2 v2 legal2">${pageHero({noVis:true,btns:'',crumb:isPrivacy?'Privacy Policy':'Terms Of Use',pill:'Legal',title:isPrivacy?'Privacy <em>Policy</em>':'Terms Of <em>Use</em>',desc:isPrivacy?'How Ryvont handles information shared through this website.':'The terms that apply when you use the Ryvont website.',btns:`${link('/contact/','Contact Us','btn btn-light')}`})}
  <section class="section"><div class="wrap"><div class="prose v2-legal">
    <p class="v2-updated">Last updated: November 2026.</p>
    ${isPrivacy?`
      <h2>Information We Receive</h2><p>When you email us or submit the contact form, we receive the details you choose to share — such as your name, email address, company, and project description.</p>
      <h2>How We Use It</h2><p>We use that information to respond to your enquiry and, if we work together, to deliver the engagement. We do not sell personal information.</p>
      <h2>Third-Party Services</h2><p>This site may load fonts and other assets from third-party providers. Those providers may receive standard technical information such as your IP address.</p>
      <h2>Contact</h2><p>Questions about this policy can be sent to <a href="mailto:info@ryvont.com" style="color:var(--accent)">info@ryvont.com</a>.</p>
    `:`
      <h2>Using This Website</h2><p>This website is provided for information about Ryvont and its services. You may browse it and contact us about work, but you may not misuse the site or attempt to disrupt it.</p>
      <h2>Content</h2><p>The text, design, and graphics on this site belong to Ryvont unless otherwise noted. Please do not republish them without permission.</p>
      <h2>Project Information</h2><p>Descriptions of projects and services are illustrative. Any engagement is governed by a separate written agreement.</p>
      <h2>Contact</h2><p>Questions about these terms can be sent to <a href="mailto:info@ryvont.com" style="color:var(--accent)">info@ryvont.com</a>.</p>
    `}
  </div></div></section></main>`;
}

/* ---------------- products ---------------- */
const PLATFORMS=[
  {id:'windows-x64',os:'Windows',arch:'x64',format:'.exe'},
  {id:'linux-x64',os:'Linux',arch:'x86_64',format:'.deb'},
  {id:'linux-arm64',os:'Linux',arch:'ARM64',format:'.deb'},
  {id:'linux-appimage',os:'Linux',arch:'x86_64',format:'AppImage'},
  {id:'macos-intel',os:'macOS',arch:'Intel',format:'.dmg'},
  {id:'macos-arm',os:'macOS',arch:'Apple Silicon',format:'.dmg'},
  {id:'android',os:'Android',arch:'APK',format:'.apk'}
];
const platformById=Object.fromEntries(PLATFORMS.map(p=>[p.id,p]));
const ALL_PLATFORM_IDS=PLATFORMS.map(p=>p.id);
/* builds: platform id -> a real public file path. Leave unset until that file is in the site. */
const products=[
  {
    slug:'secure-pdf-viewer',
    name:'Secure PDF Viewer',
    rating:4.7,
    kind:'viewer',
    category:'Document utility',
    status:'In Development',
    image:'secure-pdf/secure-viewer-hero.jpeg',
    summary:'A focused workspace for sensitive PDFs, designed to keep reading, review, and document protection in one place.',
    audience:'Legal, finance, and operations teams who review PDFs they already hold.',
    capabilities:['Page navigation','Zoom and full-screen reading','Annotation-ready workspace','Protected-save workflow preview'],
    platforms:ALL_PLATFORM_IDS,
    builds:{},
    buildNote:'Under Maintenance',
    downloadIntro:'No installer is published. Each row is a platform the product is being prepared for. A download link is added only when the file exists.',
    metaTitle:'Secure PDF Viewer | Ryvont',
    metaDesc:'Ryvont’s Secure PDF Viewer is a document reader still being built. The page explains the intended reading tools and states that no installer exists yet.',
    overview:'Secure PDF Viewer is being designed as a focused workspace for reviewing sensitive documents. It brings reading, navigation, annotation, and protected-save flows into one clear, private-by-design experience.',
    problem:'Sensitive contracts and reports are too often reviewed in busy browser tabs or tools that treat the document as something to upload, share, or send elsewhere.',
    how:'The application is still in development. You can explore the proposed experience through the walkthroughs and screens below; this website does not open PDFs, encrypt files, manage access, or store documents.',
    planned:[
      ['Open from disk','Choose a PDF on the computer and read it in the application window.'],
      ['Move through pages','Go forward and back without leaving the document.'],
      ['Change zoom','Scale the page for a close read or a wider view.'],
      ['Read full screen','Set the document as the only thing on screen.'],
      ['Protect a saved copy','Preview a password-protected save flow before it is implemented in a released app.']
    ],
    shipped:[
      ['This page','A description of the product, including what is not built.'],
      ['Product artwork','A visual concept for the Secure PDF Viewer. It does not open or process a file.']
    ],
    uses:[
      ['Contract review','Stay with one agreement instead of hunting through browser downloads.'],
      ['Shared reports','Give a team a single reading surface for a PDF they already have.'],
      ['Quiet handoff','Read a document without turning it into a link.']
    ],
    requirements:[
      ['Windows','x64 desktop. The installer is not published.'],
      ['Linux','x86_64 and ARM64 packages are planned, including a .deb and an AppImage. None are published.'],
      ['macOS','Intel and Apple Silicon disk images are planned. None are published.'],
      ['Android','An APK is on the platform list. It is not published.'],
      ['This website','The preview needs a current browser. It does not need an account.']
    ]
  },
  {
    slug:'khathatune',
    name:'KhathaTune',
    rating:4.6,
    kind:'records',
    category:'Business records',
    status:'In Development',
    image:'khathatune/khathatune_team_review.jpeg',
    summary:'A calmer place for everyday business entries that currently live across sheets, chats, and notebooks.',
    audience:'Operators who need routine records to be findable without building a finance suite.',
    capabilities:['Dated entries','Short notes','Amounts in one list','A review pass before anything is treated as final'],
    platforms:ALL_PLATFORM_IDS,
    builds:{},
    buildNote:'Under Maintenance',
    downloadIntro:'KhathaTune has no public build. Desktop, mobile, and package formats below stay unavailable until a real file is added to the site.',
    metaTitle:'KhathaTune | Ryvont',
    metaDesc:'KhathaTune is Ryvont’s records product for everyday business entries. It is in development and has no public download.',
    overview:'KhathaTune is a Ryvont product concept for making ordinary record-keeping easier to follow. This page describes the product direction being shaped from that work.',
    problem:'Day-to-day entries end up in files that are hard to review together, so a simple question about last month takes a search.',
    how:'There is no released application. The ledger on this page is a static sample written for the layout. It is not connected to a database and it does not store what you type.',
    steps:[
      ['Capture','Write the date, a short note, and an amount in one row.'],
      ['Review','Read recent entries as a list instead of opening several files.'],
      ['Keep','Leave a record the next person can understand without a walkthrough.']
    ],
    uses:[
      ['Workshop fees','Keep a week of charges in one list.'],
      ['Shared books','Let a second person read the same entries without a forwarded spreadsheet.'],
      ['Month-end','Scan what was recorded before it is copied into another system.']
    ]
  },
  {
    slug:'fleet-console',
    name:'Fleet Console',
    rating:4.5,
    kind:'operations',
    category:'Logistics operations',
    status:'In Development',
    image:'fleet-console/fleet_operations_hero_image.jpeg',
    detailImage:'fleet-console/fleet_coordinator_monitoring_daily_operations.jpeg',
    laneImages:[
      'fleet-console/planned_work_route_preparation.jpeg',
      'fleet-console/moving_vehicles_on_the_road.jpeg',
      'fleet-console/exception_delay_operational_problem.jpeg'
    ],
    contextImage:'fleet-console/delivery_stop_last_mile_operations.jpeg',
    summary:'A dispatch view for what is planned, what is moving, and what needs a person to decide.',
    audience:'Coordinators who currently rebuild the day’s picture from calls and chat messages.',
    capabilities:['Planned work','Movement status','Exceptions','A board a coordinator can scan'],
    platforms:ALL_PLATFORM_IDS,
    builds:{},
    buildNote:'Under Maintenance',
    downloadIntro:'Fleet Console is not connected to vehicles, and no package is available to install.',
    metaTitle:'Fleet Console | Ryvont',
    metaDesc:'Fleet Console is Ryvont’s dispatch view for planned work, movement, and exceptions. It is in development and is not a live tracking service.',
    overview:'Fleet Console is a Ryvont fleet-management product concept. It is the product direction for a coordinator’s board, not a released tracking platform.',
    problem:'When status lives in separate conversations, the plan on the desk and the vehicles on the road stop matching.',
    how:'The columns on this page are a sample layout. They do not receive locations, and they do not dispatch anything.',
    lanes:[
      ['Planned','Work that has a route and has not started.','North loop · sample stops'],
      ['Moving','Work a coordinator would mark as on the road.','Depot departure · sample'],
      ['Exception','A delay or a missed stop that needs a decision.','Late window · sample']
    ],
    uses:[
      ['Morning dispatch','See the day’s planned work before the first call.'],
      ['Midday check','Separate what is moving from what is still at the depot.'],
      ['Exception handling','Give a late stop a visible place, instead of a message that scrolls away.']
    ]
  },
  {
    slug:'handoff-desk',
    name:'Handoff Desk',
    rating:3.9,
    kind:'queue',
    category:'Work queue',
    status:'In Development',
    image:'handoff-desk/handoff_desk_hero.jpeg',
    detailImage:'handoff-desk/handoff_desk_work_handoff.jpeg',
    queueHeroImage:'handoff-desk/handoff_desk_waiting_items.jpeg',
    queueStages:[
      ['Waiting items','Keep incoming work visible until someone is ready to take it.','handoff-desk/handoff_desk_waiting_items.jpeg'],
      ['A named owner','Make the next person clear before a handoff gets lost.','handoff-desk/handoff_desk_named_owner.jpeg'],
      ['A short reason','Leave just enough context for a quick, useful decision.','handoff-desk/handoff_desk_short_reason.jpeg']
    ],
    contextImage:'handoff-desk/handoff_desk_due_today.jpeg',
    summary:'A single queue for documents, records, and exceptions that are waiting on a person.',
    audience:'Teams who already use a reader, a ledger, or a dispatch board and still lose the handoff between them.',
    capabilities:['Waiting items','A named owner','A short reason','A sample list, not a live inbox'],
    platforms:ALL_PLATFORM_IDS,
    builds:{},
    buildNote:'Under Maintenance',
    downloadIntro:'Handoff Desk has no installer. The queue on this page is a sample and does not receive work from the other products.',
    metaTitle:'Handoff Desk | Ryvont',
    metaDesc:'Handoff Desk is Ryvont’s queue for work waiting on a person. It is in development, and the list on the page is a sample, not a live inbox.',
    overview:'Handoff Desk is the related product for work that leaves Secure PDF Viewer, KhathaTune, or Fleet Console and still needs a person. It is a queue, not another copy of those tools.',
    problem:'A file can be read, an entry can be written, and a route can be planned, while the next person still hears about it in a separate message.',
    how:'Nothing is connected. The rows below are written into the page. They do not arrive from the other products, and they are not saved.',
    items:[
      ['Contract draft','Secure PDF Viewer','Waiting on review'],
      ['Week of workshop fees','KhathaTune','Waiting on a second read'],
      ['Late window','Fleet Console','Waiting on a decision']
    ],
    uses:[
      ['After a document','See that a PDF was read and still needs a reply.'],
      ['After an entry','Hold a record until someone confirms it.'],
      ['After an exception','Keep a delayed stop visible until a person decides.']
    ]
  },
  {
    slug:'routine',
    name:'Routine',
    rating:4.8,
    kind:'automation',
    presentation:'structured',
    category:'Automation',
    status:'In Development',
    image:'routine/routine_hero.jpeg',
    detailImage:'routine/routine_repeated_workflow.jpeg',
    stepImages:['routine/routine_collect.jpeg','routine/routine_check.jpeg','routine/routine_leave_a_note.jpeg'],
    workflowImage:'routine/routine_repeated_workflow.jpeg',
    contextImage:'routine/routine_human_check_safe_stop.jpeg',
    structuredTitle:'How the routine is meant to work',
    structuredSteps:[
      ['Collect','Start with the file or entry that begins the repeated work.','routine/routine_collect.jpeg'],
      ['Check','Pause whenever a required detail needs a person to decide.','routine/routine_check.jpeg'],
      ['Leave a note','Make the next step clear for the person who follows.','routine/routine_leave_a_note.jpeg']
    ],
    contextCaption:'Keep a clear human check inside the routine.',
    summary:'A place to describe a repeated step so a team can see what would run, and what still needs a person.',
    audience:'Operators who repeat the same export, reminder, or file move and want that repetition written down before it is automated.',
    capabilities:['A named routine','Ordered steps','A sample result','A stop when a person is required'],
    platforms:ALL_PLATFORM_IDS,
    builds:{},
    buildNote:'Under Maintenance',
    downloadIntro:'Routine does not run jobs. No package is published, and the sample below is not connected to a scheduler or another system.',
    metaTitle:'Routine | Ryvont',
    metaDesc:'Routine is Ryvont’s automation product for repeated steps. It is in development, does not run jobs, and has no installer.',
    overview:'Routine is the automation product beside the other Ryvont tools. The aim is a written sequence for work a team already repeats, with a clear stop where a person still has to decide.',
    problem:'Repeated work stays in someone’s memory, so the same export or reminder depends on who is at the desk.',
    how:'This page does not start a job, watch a folder, or call another system. The run shown here is a sample layout.',
    steps:[
      ['Collect','Take the file or the entry the routine is meant to start from.','Sample'],
      ['Check','Stop if a required field is missing, instead of guessing.','Needs a person'],
      ['Leave a note','Write what would have happened, in a place the next person can read.','Sample']
    ],
    uses:[
      ['Repeated exports','Write the weekly file move so it does not depend on one person remembering it.'],
      ['Reminders','Describe a nudge that should follow an entry, without sending one from this page.'],
      ['Safe stops','Mark the step that should wait for a person instead of continuing on its own.']
    ]
  },
  {
    slug:'signal-board',
    name:'Signal Board',
    rating:4.4,
    kind:'operations',
    presentation:'structured',
    category:'Decision workspace',
    status:'In Development',
    image:'signal-board/signal_board_hero.jpeg',
    detailImage:'signal-board/signal_board_team_alignment.jpeg',
    laneImages:[
      'signal-board/signal_board_collected_signals.jpeg',
      'signal-board/signal_board_priority_signals.jpeg',
      'signal-board/signal_board_named_decision.jpeg'
    ],
    contextImage:'signal-board/signal_board_review.jpeg',
    contextCaption:'Bring the right people into the review.',
    structuredTitle:'How signals become decisions',
    structuredSteps:[
      ['Collected','Bring scattered updates into one calm view.','signal-board/signal_board_collected_signals.jpeg'],
      ['Review','Focus attention on the signals that need a closer look.','signal-board/signal_board_priority_signals.jpeg'],
      ['Decision','Give the next useful decision a named owner.','signal-board/signal_board_named_decision.jpeg']
    ],
    summary:'A clear place to collect updates, surface risks, and turn scattered signals into the next useful decision.',
    audience:'Leads and operators who need a shared view of what changed, what matters, and what should happen next.',
    capabilities:['Collected updates','Priority signals','Named decisions','A focused review board'],
    platforms:ALL_PLATFORM_IDS,
    builds:{},
    buildNote:'Under Maintenance',
    downloadIntro:'Signal Board is in development. A desktop or mobile build will be listed here only after a real package is ready.',
    metaTitle:'Signal Board | Ryvont',
    metaDesc:'Signal Board is Ryvont’s decision workspace for collecting updates, prioritizing signals, and giving the next action a clear owner. It is in development.',
    overview:'Signal Board is a decision workspace for teams that receive updates from many places but need one calm view before they act.',
    problem:'Important signals disappear when updates live across chats, documents, and meetings, leaving the next decision dependent on who happened to see them first.',
    how:'This page shows a static product concept. It does not connect to a live feed, collect messages, or assign work.',
    lanes:[
      ['Collected','Updates that have arrived and need a first read.','Customer feedback · sample'],
      ['Review','Signals the team is comparing before a decision.','Release risk · sample'],
      ['Decision','Items with a clear next step and owner.','Schedule check · sample']
    ],
    uses:[
      ['Weekly review','Bring product, delivery, and customer signals into one short conversation.'],
      ['Release readiness','Make risks visible before a launch decision is made.'],
      ['Team alignment','Give the next action a place that does not disappear in chat.']
    ]
  }
];
const productBySlug=Object.fromEntries(products.map(p=>[p.slug,p]));
/* Illustrative demo figures only. Replace PRODUCT_STATS with analytics before production. */
const PRODUCT_STATS={
  'secure-pdf-viewer':{views:24800,downloads:6400},
  khathatune:{views:21300,downloads:4200},
  'fleet-console':{views:27600,downloads:8900},
  'handoff-desk':{views:19200,downloads:3500},
  routine:{views:26100,downloads:7300},
  'signal-board':{views:22800,downloads:5100}
};
const pdfGlyph=k=>{
  const paths={
    prev:'<path d="M15 6 9 12l6 6"/>',
    next:'<path d="m9 6 6 6-6 6"/>',
    out:'<circle cx="11" cy="11" r="6"/><path d="m20 20-3.5-3.5M8.5 11h5"/>',
    inn:'<circle cx="11" cy="11" r="6"/><path d="m20 20-3.5-3.5M11 8.5v5M8.5 11h5"/>',
    full:'<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>'
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[k]||''}</svg>`;
};
function statusMark(s){return `<span class="status-pill">${esc(s)}</span>`;}
function platformLine(p){
  const os=[...new Set((p.platforms||[]).map(id=>platformById[id]&&platformById[id].os).filter(Boolean))];
  return os.length?os.join(' · '):'Platforms not listed';
}
function downloadMatrix(p){
  const rows=(p.platforms||[]).map(id=>{
    const t=platformById[id];
    if(!t) return '';
    const file=p.builds&&typeof p.builds[id]==='string'&&p.builds[id].trim();
    const action=file?`<a class="dl-file" href="${esc(file)}" download>Download ${esc(t.format)}</a>`:`<span class="dl-status">${esc(p.buildNote||'Under Maintenance')}</span>`;
    return `<div class="dl-row"><span class="dl-os">${ico('monitor')}<span><b>${esc(t.os)}</b><small>${esc(t.arch)} · ${esc(t.format)}</small></span></span>${action}</div>`;
  }).join('');
  return `<section class="dl-board" id="downloads"><div class="dl-head"><h2>Downloads</h2><p>${esc(p.downloadIntro)}</p></div><div class="dl-rows">${rows}</div></section>`;
}
function relatedProducts(current){
  const rest=products.filter(p=>p.slug!==current.slug);
  if(!rest.length) return '';
  return `<section class="section"><div class="wrap"><h2 class="rel-title">Other Products</h2><div class="insight-list">${rest.map(p=>`<a class="insight-row" href="/products/${p.slug}/"><span class="post-tag">${esc(p.category)}</span><span><b>${esc(p.name)}</b><small>${esc(p.summary)}</small>${productStats(p)}</span><span class="case-arrow">${arw}</span></a>`).join('')}</div></div></section>`;
}
function useBlock(items){
  return `<section class="section"><div class="wrap"><h2>Where it helps</h2><div class="use-grid">${items.map(u=>`<article><h3>${esc(u[0])}</h3><p>${esc(u[1])}</p></article>`).join('')}</div></div></section>`;
}
function pdfPreview(p){
  return productArt(p,`<div class="pdf-hero-art"><img src="${src('secure-pdf/secure-pdf-users.jpeg')}" alt="Team reviewing a PDF document on a laptop" fetchpriority="high" decoding="async"></div>`);
}
function viewerFeature(){
  const base=src('secure-pdf/');
  return `<section class="viewer-feature"><div class="wrap"><div class="viewer-spotlight"><img src="${base}secure-viewer-hero.jpeg" alt="Secure PDF Viewer product artwork" loading="lazy" decoding="async"><div><span class="viewer-eyebrow">Secure PDF Viewer</span><h2>Built for documents that deserve your full attention.</h2><p>A dedicated reading space, familiar controls, and a considered protected-save direction.</p></div></div></div></section>`;
}
function viewerStory(kind){
  const base=src('secure-pdf/');
  const stories={
    read:{title:'Read and navigate with focus',copy:'A clear reader layout keeps page movement and zoom controls close to the document.',video:'01_Secure_PDF_Viewer_App_Preview_Read_and_Navigate.mp4',poster:'screen-reader.png',reverse:''},
    annotate:{title:'Keep review work in context',copy:'The proposed annotation workflow keeps notes and document review in the same focused window.',video:'02_Secure_PDF_Viewer_App_Preview_Annotate_and_Edit.mp4',poster:'screen-protected-save.png',reverse:'reverse'},
    protect:{title:'A considered protected-save flow',copy:'The product direction includes a clear step for protecting a saved copy when the document needs it.',video:'03_Secure_PDF_Viewer_App_Preview_Protect_Your_Documents.mp4',poster:'screen-protect.png',reverse:''}
  };
  const s=stories[kind];
  return `<section class="viewer-story-section ${kind==='annotate'?'pale':''}"><div class="wrap viewer-story ${s.reverse}"><div class="viewer-story-media"><video controls preload="metadata" poster="${base+s.poster}"><source src="${base+s.video}" type="video/mp4">Your browser does not support this video.</video></div><div class="viewer-story-copy"><span class="viewer-eyebrow">Product walkthrough</span><h2>${esc(s.title)}</h2><p>${esc(s.copy)}</p><small>Preview material only — this website does not open, edit, or store documents.</small></div></div></section>`;
}
function productCrumbs(name){
  return `<div class="crumbs"><a href="/">Home</a><span>/</span><a href="/products/">Products</a><span>/</span><span>${esc(name)}</span></div>`;
}
function formatStatCount(n){return (Math.round(n/100)/10).toFixed(1)+'K';}
function productStats(p){
  const s=PRODUCT_STATS[p.slug];
  if(!s) return '';
  const views=formatStatCount(s.views), downloads=formatStatCount(s.downloads);
  return `<div class="prod-stats" title="Illustrative demo figures. Replace with analytics before production." aria-label="Illustrative demo statistics, not live analytics: ${views} views and ${downloads} downloads"><span>${mark(ICON.eye)}<b>${views}</b> Views</span><span>${mark(ICON.download)}<b>${downloads}</b> Downloads</span></div>`;
}
function productStars(p){
  const r=Number(p.rating)||4.5;
  const full=Math.floor(r), partial=Math.round((r-full)*100);
  let stars='';
  for(let i=0;i<5;i++){
    if(i<full) stars+='<span class="star full" style="--d:'+(i*0.08)+'s">★</span>';
    else if(i===full&&partial>0) stars+='<span class="star partial" style="--d:'+(i*0.08)+'s;--p:'+partial+'%">★</span>';
    else stars+='<span class="star" style="--d:'+(i*0.08)+'s">★</span>';
  }
  return `<div class="prod-rating" aria-label="${r} out of 5 stars"><span class="prod-stars">${stars}</span><b>${r.toFixed(1)}</b></div>`;
}
function productArt(p,imageHtml){
  return `<div class="prod-art-wrap">${productStars(p)}${imageHtml}</div>`;
}
function productActions(p){
  return `<div class="hero-btns">${link('/contact/','Discuss '+esc(p.name)+' '+arw,'btn btn-dark')}${link('#downloads','View Planned Availability','btn btn-light')}</div>`;
}
function productQuick(p){
  const icon=productIconKey(p);
  return `<div class="product-quick" aria-label="Product capabilities">${p.capabilities.slice(0,3).map(c=>`<span>${ico(icon)}<b>${esc(c)}</b></span>`).join('')}</div>`;
}
function productPulse(p){
  const data={
    records:[['12','Sample entries','A week at a glance','book'],['02','Review items','Waiting for a second look','check'],['1','Shared ledger','One readable source','layers']],
    operations:[['08','Planned routes','Example day board','layers'],['01','Exception','Needs a decision','clock'],['03','Team checks','Sample handoff points','team']],
    queue:[['03','Waiting items','A small, focused queue','grid'],['02','Named owners','Clear next-person context','team'],['01','Due today','A visible priority','clock']],
    automation:[['03','Defined steps','A repeatable sequence','spark'],['01','Human check','A deliberate stop','team'],['0','Jobs run','No automation starts here','gear']]
  };
  const cards=data[p.kind]||data.operations;
  return `<aside class="product-pulse"><div class="pulse-head"><span>Workspace preview</span><small>Static product concept</small></div><div class="pulse-grid">${cards.map(c=>`<div class="pulse-card">${ico(c[3])}<span><b>${esc(c[0])}</b><small>${esc(c[1])}</small></span><em>${esc(c[2])}</em></div>`).join('')}</div></aside>`;
}
function khathaGallery(){
  const base=src('khathatune/');
  const shots=[
    ['khathatune_notebook_to_digital.jpeg','From notebook to a searchable record','feature'],
    ['khathatune_consultant_review.jpeg','Review monthly records with confidence',''],
    ['khathatune_mobile_entry.jpeg','Capture an entry while away from the desk',''],
    ['khathatune_home_desk.jpeg','Keep a clear daily view from home',''],
    ['khathatune_shop_counter.jpeg','Track the day from the counter','']
  ];
  return `<section class="section khatha-gallery"><div class="wrap"><div class="sec-head"><span class="viewer-eyebrow">Everyday records</span><h2>Made for the way work <em>actually happens</em></h2><p>From a notebook or shop counter to a shared review, KhathaTune is being shaped around ordinary record-keeping moments.</p></div><div class="khatha-gallery-grid">${shots.map(s=>`<figure class="${s[2]}"><img src="${base+s[0]}" alt="${esc(s[1])}" loading="lazy" decoding="async"><figcaption>${esc(s[1])}</figcaption></figure>`).join('')}</div></div></section>`;
}
function viewerPage(p){
  return `<main>
    <section class="viewer-top"><div class="wrap viewer-grid">
      <div>
        ${productCrumbs(p.name)}
        <div class="prod-kicker">${statusMark(p.status)}<span class="post-tag">${esc(p.category)}</span></div>
        <h1>${esc(p.name)}</h1>${productStats(p)}
        <p class="prod-lead">${esc(p.overview)}</p>
        <p>${esc(p.problem)}</p>
        <aside class="honest"><b>What You Can Explore Today</b><p>${esc(p.how)}</p></aside>
        ${productActions(p)}
      </div>
      ${pdfPreview(p)}
    </div></section>
    ${viewerFeature()}
    <section class="section"><div class="wrap plan-grid">
      <div><h2>Planned in the application</h2><p class="plan-note">These are design goals. They are not features you can use yet.</p><ul class="plan-list">${p.planned.map(x=>`<li>${ico('doc')}<span><b>${esc(x[0])}</b><small>${esc(x[1])}</small></span></li>`).join('')}</ul></div>
      <div><h2>On this website</h2><p class="plan-note">This is the part that actually runs.</p><ul class="plan-list">${p.shipped.map(x=>`<li>${ico('check')}<span><b>${esc(x[0])}</b><small>${esc(x[1])}</small></span></li>`).join('')}</ul></div>
    </div></section>
    ${viewerStory('read')}
    ${useBlock(p.uses)}
    ${viewerStory('annotate')}
    <section class="section pale"><div class="wrap"><h2>System notes</h2><div class="req-list">${p.requirements.map(r=>`<div><b>${esc(r[0])}</b><span>${esc(r[1])}</span></div>`).join('')}</div>
    ${downloadMatrix(p)}</div></section>
    ${viewerStory('protect')}
    ${relatedProducts(p)}
  </main>`;
}
function recordsPage(p){
  const rows=[['12 Mar','Workshop fee','1,200'],['13 Mar','Materials','640'],['14 Mar','Site visit','—']];
  const stepImages=['khathatune_mobile_entry.jpeg','khathatune_home_desk.jpeg','khathatune_shop_counter.jpeg'];
  const khatha=src('khathatune/');
  return `<main>
    <section class="rec-top"><div class="wrap rec-grid">
      <div>
        ${productCrumbs(p.name)}
        <div class="prod-kicker">${statusMark(p.status)}<span class="post-tag">${esc(p.category)}</span></div>
        <h1>${esc(p.name)}</h1>${productStats(p)}
        <p class="prod-lead">${esc(p.overview)}</p>
        ${productActions(p)}
        ${productQuick(p)}
      </div>
      ${productArt(p,`<figure class="rec-hero-photo"><img src="${khatha}khathatune_notebook_to_digital.jpeg" alt="KhathaTune records workspace on a laptop beside a notebook" fetchpriority="high" decoding="async"></figure>`)}
    </div></section>
    <section class="section pale"><div class="wrap"><h2>How the records are meant to work</h2><div class="rec-steps">${p.steps.map((s,i)=>`<article class="rec-step"><img src="${khatha+stepImages[i]}" alt="${esc(s[0])} with KhathaTune" loading="lazy" decoding="async"><div><span>0${i+1}</span>${ico('book')}<h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div></article>`).join('')}</div></div></section>
    <section class="section"><div class="wrap rec-photo">${img(p.image,p.name)}<div><h2>Who it is for</h2><p>${esc(p.audience)}</p><ul class="plan-list">${p.capabilities.map(c=>`<li>${ico('check')}<span><b>${esc(c)}</b></span></li>`).join('')}</ul>${productPulse(p)}<figure class="rec-review-photo"><img src="${khatha}khathatune_consultant_review.jpeg" alt="Professional reviewing KhathaTune records on a laptop" loading="lazy" decoding="async"><figcaption>Review monthly records with confidence.</figcaption></figure></div></div></section>
    ${useBlock(p.uses)}
    <section class="section"><div class="wrap">${downloadMatrix(p)}</div></section>
    ${relatedProducts(p)}
  </main>`;
}
function structuredProductPage(p){
  const steps=Array.isArray(p.structuredSteps)?p.structuredSteps:[];
  return `<main>
    <section class="rec-top"><div class="wrap rec-grid">
      <div>
        ${productCrumbs(p.name)}
        <div class="prod-kicker">${statusMark(p.status)}<span class="post-tag">${esc(p.category)}</span></div>
        <h1>${esc(p.name)}</h1>${productStats(p)}
        <p class="prod-lead">${esc(p.overview)}</p>
        ${productActions(p)}
        ${productQuick(p)}
      </div>
      ${productArt(p,`<figure class="rec-hero-photo">${img(p.image,p.name)}</figure>`)}
    </div></section>
    <section class="section pale"><div class="wrap"><h2>${esc(p.structuredTitle||'How it is meant to work')}</h2><div class="rec-steps">${steps.map((s,i)=>`<article class="rec-step"><img src="${src(s[2])}" alt="${esc(s[0])} with ${esc(p.name)}" loading="lazy" decoding="async"><div><span>0${i+1}</span>${ico('layers')}<h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div></article>`).join('')}</div></div></section>
    <section class="section"><div class="wrap rec-photo">${img(p.detailImage||p.image,p.name)}<div><h2>Who it is for</h2><p>${esc(p.audience)}</p><ul class="plan-list">${p.capabilities.map(c=>`<li>${ico('check')}<span><b>${esc(c)}</b></span></li>`).join('')}</ul>${productPulse(p)}${p.contextImage?`<figure class="rec-review-photo"><img src="${src(p.contextImage)}" alt="${esc(p.name)} team review" loading="lazy" decoding="async"><figcaption>${esc(p.contextCaption||'Review the work with confidence.')}</figcaption></figure>`:''}</div></div></section>
    ${useBlock(p.uses)}
    <section class="section"><div class="wrap">${downloadMatrix(p)}</div></section>
    ${relatedProducts(p)}
  </main>`;
}
function operationsPage(p){
  const laneImages=Array.isArray(p.laneImages)?p.laneImages:[];
  return `<main>
    <section class="ops-top"><div class="wrap ops-hero-grid">
      <div>
        ${productCrumbs(p.name)}
        <div class="prod-kicker">${statusMark(p.status)}<span class="post-tag">${esc(p.category)}</span></div>
        <div class="ops-intro"><h1>${esc(p.name)}</h1>${productStats(p)}<p>${esc(p.overview)}</p></div>
        ${productActions(p)}
        ${productQuick(p)}
      </div>
      ${productArt(p,`<figure class="ops-hero-photo">${img(p.image,p.name)}</figure>`)}
    </div></section>
    <section class="section"><div class="wrap">
      <div class="ops-board">${p.lanes.map((l,i)=>`<article class="ops-col">${laneImages[i]?`<img class="ops-lane-photo" src="${src(laneImages[i])}" alt="${esc(l[0])} in ${esc(p.name)}" loading="lazy" decoding="async">`:''}<header><h2>${esc(l[0])}</h2><p>${esc(l[1])}</p></header><div class="ops-card"><b>${esc(l[2])}</b><small>Sample card</small></div></article>`).join('')}</div>
      <p class="sample-note">Sample layout. Not connected to a live feed or external data sources.</p>
    </div></section>
    <section class="section pale"><div class="wrap ops-side">${img(p.detailImage||p.image,p.name)}<div><h2>Who it is for</h2><p>${esc(p.audience)}</p><ul class="plan-list">${p.capabilities.map(c=>`<li>${ico('layers')}<span><b>${esc(c)}</b></span></li>`).join('')}</ul>${productPulse(p)}${p.contextImage?`<figure class="ops-context-photo"><img src="${src(p.contextImage)}" alt="${esc(p.name)} team review" loading="lazy" decoding="async"><figcaption>${esc(p.contextCaption||'Bring the right people into the review.')}</figcaption></figure>`:''}</div></div></section>
    ${useBlock(p.uses)}
    <section class="section"><div class="wrap">${downloadMatrix(p)}</div></section>
    ${relatedProducts(p)}
  </main>`;
}
function queuePage(p){
  const stages=Array.isArray(p.queueStages)?p.queueStages:[];
  return `<main>
    <section class="rec-top"><div class="wrap rec-grid">
      <div>
        ${productCrumbs(p.name)}
        <div class="prod-kicker">${statusMark(p.status)}<span class="post-tag">${esc(p.category)}</span></div>
        <h1>${esc(p.name)}</h1>${productStats(p)}
        <p class="prod-lead">${esc(p.overview)}</p>
        ${productActions(p)}
        ${productQuick(p)}
      </div>
      ${p.queueHeroImage?productArt(p,`<figure class="queue-hero-photo">${img(p.queueHeroImage,p.name)}</figure>`):`<div class="queue-list">
        <header><span>Sample queue</span><span>Not live</span></header>
        ${p.items.map(item=>`<div class="queue-row"><span><b>${esc(item[0])}</b><small>${esc(item[1])}</small></span><span>${esc(item[2])}</span></div>`).join('')}
        <p>Static sample. These rows are not received from the other products, and nothing is saved.</p>
      </div>`}
    </div></section>
    ${stages.length?`<section class="section pale"><div class="wrap"><div class="sec-head"><span class="viewer-eyebrow">A clear handoff</span><h2>Give the next person the <em>right context</em></h2><p>Each part of a handoff is designed to be clear at a glance.</p></div><div class="handoff-stages">${stages.map((s,i)=>`<article><img src="${src(s[2])}" alt="${esc(s[0])}" loading="lazy" decoding="async"><div><span>0${i+1}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div></article>`).join('')}</div></div></section>`:''}
    <section class="section"><div class="wrap ops-side">${img(p.detailImage||p.image,p.name)}<div><h2>Who it is for</h2><p>${esc(p.audience)}</p><ul class="plan-list">${p.capabilities.map(c=>`<li>${ico('grid')}<span><b>${esc(c)}</b></span></li>`).join('')}</ul>${productPulse(p)}${p.contextImage?`<figure class="ops-context-photo"><img src="${src(p.contextImage)}" alt="Due today task planning" loading="lazy" decoding="async"><figcaption>Keep due-today work visible.</figcaption></figure>`:''}</div></div></section>
    ${useBlock(p.uses)}
    <section class="section"><div class="wrap">${downloadMatrix(p)}</div></section>
    ${relatedProducts(p)}
  </main>`;
}
function automationPage(p){
  const stepImages=Array.isArray(p.stepImages)?p.stepImages:[];
  return `<main>
    <section class="ops-top"><div class="wrap">
      ${productCrumbs(p.name)}
      <div class="prod-kicker">${statusMark(p.status)}<span class="post-tag">${esc(p.category)}</span></div>
      <div class="ops-intro"><h1>${esc(p.name)}</h1>${productStats(p)}<p>${esc(p.overview)}</p></div>
      ${productActions(p)}
      ${productQuick(p)}
    </div></section>
    <section class="section"><div class="wrap run-layout">
      <div class="run-list">
        <header><span>Sample run</span><span>Does not execute</span></header>
        ${p.steps.map((s,i)=>`<div class="run-row">${stepImages[i]?`<img src="${src(stepImages[i])}" alt="${esc(s[0])} workflow step" loading="lazy" decoding="async">`:''}<b>0${i+1}</b><span><b>${esc(s[0])}</b><small>${esc(s[1])}</small></span><span>${esc(s[2])}</span></div>`).join('')}
        <p>Sample layout. No job starts, no folder is watched, and no other system is called.</p>
      </div>
      <div>${img(p.image,p.name)}</div>
    </div></section>
    ${p.workflowImage?`<section class="section pale"><div class="wrap automation-workflow"><img src="${src(p.workflowImage)}" alt="Team reviewing a repeated workflow" loading="lazy" decoding="async"><div><span class="viewer-eyebrow">Repeatable work</span><h2>Make the routine visible before you automate it.</h2><p>A shared sequence gives the team a clear starting point and makes the right human check easy to find.</p></div></div></section>`:''}
    <section class="section"><div class="wrap automation-audience"><div><h2>Who it is for</h2><p>${esc(p.audience)}</p><ul class="plan-list">${p.capabilities.map(c=>`<li>${ico('spark')}<span><b>${esc(c)}</b></span></li>`).join('')}</ul></div><div>${productPulse(p)}${p.contextImage?`<figure class="automation-context-photo"><img src="${src(p.contextImage)}" alt="Person making a human check before a workflow continues" loading="lazy" decoding="async"><figcaption>A human check remains part of the routine.</figcaption></figure>`:''}</div></div></section>
    ${useBlock(p.uses)}
    <section class="section"><div class="wrap">${downloadMatrix(p)}</div></section>
    ${relatedProducts(p)}
  </main>`;
}
function productDetail(p){
  if(p.presentation==='structured') return structuredProductPage(p);
  if(p.kind==='viewer') return viewerPage(p);
  if(p.kind==='records') return recordsPage(p);
  if(p.kind==='queue') return queuePage(p);
  if(p.kind==='automation') return automationPage(p);
  return operationsPage(p);
}
function productsIndex(){
  // Products index, home-style: iOS app-icon hero, live product art (no screenshots), honest status.
  const [lead,...rest]=products;
  const pArt=p=>ART['p-'+p.slug]?art('p-'+p.slug):img(p.image,p.name);
  const plats=p=>platformLine(p).split(/\s*·\s*/).filter(Boolean).map(x=>`<span>${esc(x)}</span>`).join('');
  const live=st=>`<span class="pr-status"><em></em>${esc(st)}</span>`;
  const stages=['Concept','Prototype','In Development','Beta','Release'];
  return `<main class="prod2">
    <section class="pr-hero"><div class="wrap pr-hero-in">
      <div class="pr-hero-copy">
        <div class="crumbs"><a href="/">Home</a><span>/</span><span>Products</span></div>
        <span class="ab-kick"><em></em>Ryvont Products</span>
        <h1><span>Software We Are</span><span class="ab-acc">Building Next</span></h1>
        <p>Our own products, built the same way as client work. Downloads appear only when a real build exists.</p>
        <div class="hero-btns">${link('#all-products','See All Products '+arw,'btn btn-dark')}${link('/contact/','Request Early Access','btn btn-light')}</div>
      </div>
      <div class="pr-dock" aria-hidden="true">
        <div class="pr-dock-glow"></div>
        <div class="pr-phone">
          <div class="pr-notch"></div>
          <div class="pr-apps">${products.map((x,i)=>`<span class="pr-app" style="--i:${i}"><i>${markKey(productIconKey(x))}</i><b>${esc(x.name)}</b></span>`).join('')}</div>
          <div class="pr-bar"><span></span><span></span><span></span><span></span></div>
        </div>
        <span class="ab-badge pr-b1"><i><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i>${products.length} products in progress</span>
        <span class="ab-badge pr-b2"><b>${new Set(products.flatMap(x=>platformLine(x).split(/\s*·\s*/))).size}</b> platforms planned</span>
      </div>
    </div></section>

    <section class="section" id="all-products"><div class="wrap">
      <a class="pr-lead" href="/products/${lead.slug}/">
        <div class="pr-lead-art">${pArt(lead)}</div>
        <div class="pr-lead-copy">
          <div class="pr-meta">${live(lead.status)}<span class="pr-cat">${esc(lead.category)}</span></div>
          <h2>${esc(lead.name)}</h2>
          <p>${esc(lead.summary)}</p>
          <div class="pr-chips">${lead.capabilities.map(c=>`<span>${esc(c)}</span>`).join('')}</div>
          <div class="pr-plats">${plats(lead)}</div>
          <span class="pr-go">Explore Product <b>${arw}</b></span>
        </div>
      </a>
      <div class="pr-grid">
        ${rest.map((x,i)=>`<a class="pr-card" href="/products/${x.slug}/" style="--i:${i}">
          <div class="pr-card-art">${pArt(x)}</div>
          <div class="pr-card-body">
            <div class="pr-meta">${live(x.status)}<span class="pr-cat">${esc(x.category)}</span></div>
            <h3>${esc(x.name)}</h3>
            <p>${esc(x.summary)}</p>
            <div class="pr-card-foot"><div class="pr-plats">${plats(x)}</div><span class="it-go">${arw}</span></div>
          </div>
        </a>`).join('')}
      </div>
    </div></section>

    <section class="section-tight"><div class="wrap"><div class="pr-path">
      <div class="pr-path-head"><span class="ab-kick"><em></em>Where They Stand</span><h2>Every Product Is <em>In Development</em></h2><p>No installers are published yet. Each product moves through these stages before a download appears.</p></div>
      <div class="pr-stages">${stages.map((st,i)=>`<div class="pr-stage${i<2?' done':i===2?' now':''}" style="--i:${i}"><span class="pr-stage-dot">${i<2?'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':i+1}</span><b>${st}</b></div>`).join('')}<div class="pr-stage-line"><span></span></div></div>
    </div></div></section>
    ${ctaSection()}
  </main>`;
}
function bindPdfPreview(){
  document.querySelectorAll('[data-pdf-preview]').forEach(box=>{
    const faces=[...box.querySelectorAll('[data-pdf-face]')];
    const sheet=box.querySelector('[data-pdf-sheet]');
    const count=box.querySelector('[data-pdf-count]');
    const zoomLabel=box.querySelector('[data-pdf-zoom]');
    let page=0, zoom=100;
    const paint=()=>{
      faces.forEach((face,i)=>{face.hidden=i!==page;});
      if(count) count.textContent=(page+1)+' / '+faces.length;
      if(zoomLabel) zoomLabel.textContent=zoom+'%';
      if(sheet) sheet.style.transform='scale('+(zoom/100)+')';
    };
    const go=d=>{page=(page+d+faces.length)%faces.length;paint();};
    box.querySelector('[data-pdf-prev]')?.addEventListener('click',()=>go(-1));
    box.querySelector('[data-pdf-next]')?.addEventListener('click',()=>go(1));
    box.querySelector('[data-pdf-out]')?.addEventListener('click',()=>{zoom=Math.max(80,zoom-10);paint();});
    box.querySelector('[data-pdf-in]')?.addEventListener('click',()=>{zoom=Math.min(140,zoom+10);paint();});
    box.querySelector('[data-pdf-full]')?.addEventListener('click',()=>{
      const on=box.classList.toggle('is-stage-full');
      document.body.style.overflow=on?'hidden':'';
    });
    paint();
  });
}

/* ---------------- routing ---------------- */
function routeState(){
  const p=decodeURI(location.pathname).replace(/\/+$/,'')||'/';
  const s=p.split('/').filter(Boolean), k=s[0]||'';
  if(!k) return {page:home(),title:'Ryvont | Software Solutions Company'};
  if(k==='about'||k==='about-us') return {page:aboutPage(),title:'About Ryvont',desc:'The story, working principles, and delivery approach behind Ryvont, a software solutions company.'};
  if(k==='services') return s[1]?{page:serviceDetail(s[1]),title:(capBySlug[s[1]]?capBySlug[s[1]][0]:'Page Not Found')+' | Ryvont',desc:capBySlug[s[1]]?capBySlug[s[1]][2]:'That Ryvont page could not be found.'}:{page:servicesIndex(),title:'Services | Ryvont',desc:'Ryvont services grouped by build, product, data, platforms, and teams — from custom software to cybersecurity engineering.'};
  if(k==='technologies') return s[1]?{page:techDetail(s[1]),title:(toolBySlug[s[1]]?toolBySlug[s[1]][0]:'Page Not Found')+' | Ryvont'}:{page:techsIndex(),title:'Technologies | Ryvont',desc:'The languages, frameworks, and delivery tools Ryvont uses across frontend, backend, data, and AI work.'};
  if(k==='industries') return s[1]?{page:industryDetail(s[1]),title:(indBySlug[s[1]]?indBySlug[s[1]][0]:'Page Not Found')+' | Ryvont',desc:indBySlug[s[1]]?indBySlug[s[1]][2]:'That Ryvont page could not be found.'}:{page:industriesIndex(),title:'Industries | Ryvont',desc:'How Ryvont approaches software for healthcare, financial services, retail, education, logistics, and real estate.'};
  if(k==='case-studies') return s[1]?{page:caseDetail(s[1]),title:(caseBySlug[s[1]]?caseBySlug[s[1]][0]:'Page Not Found')+' | Ryvont',desc:caseBySlug[s[1]]?caseBySlug[s[1]][2]:'That Ryvont page could not be found.'}:{page:casesIndex(),title:'Project Concepts | Ryvont',desc:'Illustrative Ryvont project concepts across finance, healthcare, logistics, media, and document workflows.'};
  if(k==='blog') return s[1]?{page:blogDetail(s[1]),title:(postBySlug[s[1]]?postBySlug[s[1]][0]:'Page Not Found')+' | Ryvont',desc:postBySlug[s[1]]?postBySlug[s[1]][2]:'That Ryvont page could not be found.'}:{page:blogIndex(),title:'Insights | Ryvont',desc:'Notes from Ryvont on AI in products, SaaS MVPs, legacy modernization, APIs, and software built for growth.'};
  if(k==='products'){
    if(!s[1]) return {page:productsIndex(),title:'Products | Ryvont',desc:'Software Ryvont is building: Secure PDF Viewer, KhathaTune, Fleet Console, Handoff Desk, and Routine. A download is listed only when a real build exists.'};
    const pr=productBySlug[s[1]];
    if(!pr) return {page:notFound(),title:'Page Not Found | Ryvont'};
    return {page:productDetail(pr),title:pr.metaTitle,desc:pr.metaDesc};
  }
  if(k==='contact') return {page:contactPage(),title:'Contact | Ryvont',desc:'Contact Ryvont about a software project, a product in development, or a question for the team.'};
  if(k==='careers') return {page:careersPage(),title:'Careers | Ryvont',desc:'Roles at Ryvont and how to request one. Email info@ryvont.com or use the contact page anytime.'};
  if(k==='privacy-policy') return {page:legalPage('privacy'),title:'Privacy Policy | Ryvont'};
  if(k==='terms-of-use') return {page:legalPage('terms'),title:'Terms Of Use | Ryvont'};
  if(k==='software') return {page:servicesIndex(),title:'Services | Ryvont',desc:'Ryvont services grouped by build, product, data, platforms, and teams — from custom software to cybersecurity engineering.'};
  return {page:notFound(),title:'Page Not Found | Ryvont'};
}
function navigate(url){
  history.pushState({},'',url);
  render();
  closeMobile();
  const hash=url.indexOf('#');
  if(hash>-1){
    const el=document.getElementById(url.slice(hash+1));
    if(el){el.scrollIntoView({behavior:'smooth'});return;}
  }
  window.scrollTo({top:0,behavior:'auto'});
}
function render(){
  const r=routeState();
  document.getElementById('app').innerHTML=header()+r.page+footer()+`<button class="back-top" id="backTop" aria-label="Back to top">${up}</button>`;
  document.body.style.overflow='';
  document.title=r.title;
  const meta=document.querySelector('meta[name="description"]');
  if(meta && r.desc) meta.setAttribute('content', r.desc);
  if(window.ryvApplyMeta) window.ryvApplyMeta();
  bind();
}
function closeMobile(){
  const p=document.getElementById('mobilePanel'), b=document.getElementById('burger');
  if(p) p.classList.remove('open');
  if(b){b.classList.remove('open');b.setAttribute('aria-expanded','false');}
}

/* ---------------- interactions ---------------- */
let globalsBound=false;
function animateCount(el){
  const end=Number(el.dataset.count)||0;
  const suffix=el.dataset.suffix||'';
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){el.textContent=end+suffix;return;}
  const t0=performance.now(), dur=1500;
  const tick=t=>{
    const p=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-p,3);
    el.textContent=Math.round(end*e)+suffix;
    if(p<1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* Hero: floating 3D app screens with live content; the scene tilts with the mouse. */
function heroStage(){
  const card=(cls,z,inner)=>`<div class="hs-card ${cls}" style="--z:${z}px"><div class="hs-in">${inner}</div></div>`;
  const bar='<div class="hs-bar"><i></i><i></i><i></i></div>';
  const code=[['k',34],['f',58],['s',40],['f',72],['k',26],['s',52],['f',44]].map(([c,w],i)=>`<span class="hs-ln" style="--d:${(i*0.32).toFixed(2)}s;--w:${w}%"><b class="c-${c}"></b><b class="c-m"></b></span>`).join('');
  return `<div class="hero-stage"><div class="hs-scene">
    ${card('hs-dash',40,`${bar}<div class="hs-dash-head"><span class="hs-kpi"><small>Revenue</small><strong>+24%</strong></span><span class="hs-pill">Live</span></div><svg viewBox="0 0 320 200" class="hs-chart">${ART.growth}</svg>`)}
    ${card('hs-code',90,`<div class="hs-bar dark"><i></i><i></i><i></i><em>app.ts</em></div><div class="hs-code-body">${code}<span class="hs-caret"></span></div>`)}
    ${card('hs-chat',120,`${bar}<div class="hs-chat-body"><span class="hs-msg in" style="--d:0s"></span><span class="hs-msg out" style="--d:1.2s"></span><span class="hs-msg in short" style="--d:2.4s"></span><span class="hs-typing"><i></i><i></i><i></i></span></div>`)}
    ${card('hs-tasks',70,`${bar}<div class="hs-task-body">${[0,1,2].map(i=>`<span class="hs-task" style="--d:${(i*0.7).toFixed(1)}s"><span class="hs-check"><svg viewBox="0 0 16 16"><path d="M4 8.5l2.5 2.5L12 5.5"/></svg></span><b style="width:${[70,54,62][i]}%"></b></span>`).join('')}<span class="hs-progress"><b></b></span></div>`)}
    ${card('hs-toast',150,`<span class="hs-toast-ico"><svg viewBox="0 0 16 16"><path d="M4 8.5l2.5 2.5L12 5.5"/></svg></span><span><strong>Deployed</strong><small>v2.4 is live</small></span>`)}
    ${card('hs-ring',110,`<svg viewBox="0 0 64 64"><circle class="hs-ring-bg" cx="32" cy="32" r="24"/><circle class="hs-ring-fg" cx="32" cy="32" r="24" pathLength="1"/></svg><span><strong>98%</strong><small>Uptime</small></span>`)}
  </div></div>`;
}
function heroTilt(){
  const hero=document.querySelector('.hero'), scene=document.querySelector('.hs-scene');
  if(!hero||!scene||scene.dataset.on) return;
  scene.dataset.on='1';
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!window.matchMedia('(hover:hover)').matches) return;
  let tx=0,ty=0,cx=0,cy=0,raf=0;
  const tick=()=>{cx+=(tx-cx)*0.07;cy+=(ty-cy)*0.07;scene.style.setProperty('--mx',cx.toFixed(3));scene.style.setProperty('--my',cy.toFixed(3));raf=Math.abs(tx-cx)+Math.abs(ty-cy)>0.001?requestAnimationFrame(tick):0;};
  hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-0.5;ty=(e.clientY-r.top)/r.height-0.5;if(!raf) raf=requestAnimationFrame(tick);});
  hero.addEventListener('pointerleave',()=>{tx=0;ty=0;if(!raf) raf=requestAnimationFrame(tick);});
}
/* Hero background: flowing liquid gradient rendered with a small WebGL shader (no video file). */
function heroWave(){
  const cv=document.getElementById('heroWave');
  if(!cv||cv.dataset.on) return;
  cv.dataset.on='1';
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gl=cv.getContext('webgl',{antialias:false,premultipliedAlpha:false,alpha:false,powerPreference:'low-power'});
  if(!gl){cv.parentElement.classList.add('hero-bg-static');return;}
  const vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs=`precision highp float;
uniform vec2 r;uniform float t;uniform vec3 c0,c1,c2,c3;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int k=0;k<3;k++){v+=a*n(p);p=m*p;a*=.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/r;vec2 p=uv;p.x*=r.x/r.y;
 vec2 q=vec2(fbm(p*.55+vec2(0.,t*.05)),fbm(p*.55+vec2(5.2,1.3)-t*.045));
 vec2 w=vec2(fbm(p*.5+1.8*q+vec2(1.7,9.2)+t*.035),fbm(p*.5+1.8*q+vec2(8.3,2.8)-t*.03));
 float f=fbm(p*.6+1.6*w);
 vec3 col=mix(c0,c1,smoothstep(.15,.75,f));
 col=mix(col,c2,smoothstep(.42,.78,w.x));
 col=mix(col,c3,smoothstep(.62,.95,length(q))*.8);
 float sheen=smoothstep(.62,.7,f)-smoothstep(.7,.8,f);
 col+=sheen*.05;
 col+=(h(gl_FragCoord.xy)-.5)*.012;
 gl_FragColor=vec4(col,1.);
}`;
  const sh=(type,src)=>{const o=gl.createShader(type);gl.shaderSource(o,src);gl.compileShader(o);return o;};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){cv.parentElement.classList.add('hero-bg-static');return;}
  gl.useProgram(pr);
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const U=k=>gl.getUniformLocation(pr,k);const uR=U('r'),uT=U('t'),uC=['c0','c1','c2','c3'].map(U);
  const hex=x=>{const v=parseInt(x.slice(1),16);return[(v>>16&255)/255,(v>>8&255)/255,(v&255)/255];};
  const setTheme=()=>{
    const light=document.documentElement.dataset.theme==='light';
    const pal=light?['#f4f8ff','#bcd7ff','#2f6bff','#5fd3f5']:['#000000','#0a1636','#1f4fd6','#5b3fd9'];
    pal.forEach((c,i)=>gl.uniform3fv(uC[i],hex(c)));
  };
  let w=0,h=0,raf=0,visible=true;const t0=performance.now(),seed=Math.random()*40;
  const resize=()=>{
    const rc=cv.parentElement.getBoundingClientRect();
    const scale=Math.min(window.devicePixelRatio||1,1.5)*0.55;   // soft gradient: render below native res
    w=Math.max(1,Math.round(rc.width*scale));h=Math.max(1,Math.round(rc.height*scale));
    cv.width=w;cv.height=h;gl.viewport(0,0,w,h);gl.uniform2f(uR,w,h);
  };
  const draw=now=>{gl.uniform1f(uT,seed+(now-t0)/1000);gl.drawArrays(gl.TRIANGLES,0,6);};
  const loop=now=>{draw(now);raf=visible&&!document.hidden?requestAnimationFrame(loop):0;};
  const start=()=>{if(!raf&&!reduce) raf=requestAnimationFrame(loop);};
  setTheme();resize();draw(performance.now());start();
  window.addEventListener('resize',()=>{resize();draw(performance.now());},{passive:true});
  new MutationObserver(()=>{setTheme();draw(performance.now());}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  if('IntersectionObserver' in window) new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible) start();}).observe(cv);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden) start();});
}
function bind(){
  const burger=document.getElementById('burger');
  const panel=document.getElementById('mobilePanel');
  if(burger&&panel){
    burger.addEventListener('click',()=>{
      const open=panel.classList.toggle('open');
      burger.classList.toggle('open',open);
      burger.setAttribute('aria-expanded',String(open));
    });
  }
  const back=document.getElementById('backTop');
  if(back) back.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

  const toggle=document.getElementById('themeToggle');
  if(toggle) toggle.addEventListener('click',()=>setTheme(currentTheme()==='light'?'dark':'light'));
  syncThemeToggle();

  document.querySelectorAll('.acc-head,.faq-q').forEach(h=>{
    h.addEventListener('click',()=>{
      const item=h.parentElement;
      const open=item.classList.toggle('open');
      h.setAttribute('aria-expanded',String(open));
      if(open){
        [...item.parentElement.children].forEach(sib=>{
          if(sib!==item&&sib.classList.contains('open')){
            sib.classList.remove('open');
            const sh=sib.querySelector('.acc-head,.faq-q');
            if(sh) sh.setAttribute('aria-expanded','false');
          }
        });
      }
    });
  });

  document.querySelectorAll('[data-slider-wrap]').forEach(w=>{
    const track=w.querySelector('[data-slider]');
    if(!track) return;
    w.querySelectorAll('[data-slide]').forEach(b=>{
      b.addEventListener('click',()=>{
        const card=track.firstElementChild;
        const gap=parseFloat(getComputedStyle(track).columnGap||getComputedStyle(track).gap)||20;
        const step=(card?card.getBoundingClientRect().width:320)+gap;
        track.scrollBy({left:b.dataset.slide==='next'?step:-step,behavior:'smooth'});
      });
    });
    let startX=0,startLeft=0,dragging=false,didDrag=false,skipClick=false;
    const startDrag=e=>{
      if(e.button!==0) return;
      e.preventDefault();
      startX=e.clientX;
      startLeft=track.scrollLeft;
      dragging=true;
      didDrag=false;
      document.body.classList.add('is-product-dragging');
    };
    track.querySelectorAll('.hp-art').forEach(art=>art.addEventListener('mousedown',startDrag));
    const moveDrag=e=>{
      if(!dragging) return;
      const distance=e.clientX-startX;
      if(Math.abs(distance)>10){
        didDrag=true;
        track.classList.add('is-dragging');
      }
      if(didDrag){
        track.scrollLeft=startLeft-distance;
        e.preventDefault();
      }
    };
    const finishDrag=()=>{
      if(!dragging) return;
      dragging=false;
      track.classList.remove('is-dragging');
      document.body.classList.remove('is-product-dragging');
      skipClick=didDrag;
      window.setTimeout(()=>{skipClick=false;},350);
    };
    document.addEventListener('mousemove',moveDrag);
    document.addEventListener('mouseup',finishDrag);
    track.addEventListener('click',e=>{
      if(skipClick){
        e.preventDefault();
        e.stopPropagation();
        skipClick=false;
      }
    },true);
    track.querySelectorAll('img').forEach(image=>image.setAttribute('draggable','false'));
    track.addEventListener('dragstart',e=>e.preventDefault());
  });

  // Blog topic tiles jump to the list and apply that topic filter.
  document.querySelectorAll('[data-jump]').forEach(t=>t.addEventListener('click',()=>{const c=document.querySelector(`#blogGrid`)&&[...document.querySelectorAll('[data-filter-group="#blogGrid"] [data-filter]')].find(b=>b.dataset.filter===t.dataset.jump);if(c){c.click();document.querySelector('.bl-list').scrollIntoView({behavior:'smooth',block:'start'});}}));
  document.querySelectorAll('[data-filter-group]').forEach(group=>{
    const target=document.querySelector(group.dataset.filterGroup);
    if(!target) return;
    const btns=[...group.querySelectorAll('[data-filter]')];
    btns.forEach(b=>b.addEventListener('click',()=>{
      btns.forEach(x=>x.classList.toggle('active',x===b));
      const f=b.dataset.filter;
      [...target.children].forEach(c=>{
        c.style.display=(f==='all'||c.dataset.cat===f)?'':'none';
      });
    }));
  });

  document.querySelectorAll('[data-quote-dot]').forEach(d=>{
    d.addEventListener('click',()=>{
      setQuote(Number(d.dataset.quoteDot));
      restartQuote();
    });
  });
  document.querySelectorAll('[data-quote]').forEach(b=>{
    b.addEventListener('click',()=>{
      const i=currentQuote();
      const total=document.querySelectorAll('.quote-slide').length;
      setQuote((i+(b.dataset.quote==='next'?1:-1)+total)%total);
      restartQuote();
    });
  });
  const band=document.querySelector('.band');
  if(band&&document.querySelector('.quote-slide')){
    band.addEventListener('mouseenter',stopQuote);
    band.addEventListener('mouseleave',startQuote);
  }
  startQuote();
  bindPdfPreview();

  heroWave();heroTilt();
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll('.art svg').forEach(sv=>sv.pauseAnimations&&sv.pauseAnimations());
  const vis=document.getElementById('caseVisual');
  if(vis){
    const name=document.getElementById('caseVisualName'), cat=document.getElementById('caseVisualCat');
    let swapToken=0;
    document.querySelectorAll('.case-row').forEach(row=>{
      const swap=()=>{
        if(!row.dataset.img||vis.getAttribute('src')===row.dataset.img||vis.dataset.pending===row.dataset.img) return;
        const token=++swapToken;
        const next=row.dataset.img;
        vis.dataset.pending=next;
        vis.classList.add('is-out');
        window.setTimeout(()=>{
          if(token!==swapToken) return;
          vis.setAttribute('src',next);
          if(name) name.textContent=row.dataset.name||'';
          if(cat) cat.textContent=row.dataset.cat||'';
          vis.classList.remove('is-out');
          delete vis.dataset.pending;
        },280);
      };
      row.addEventListener('mouseenter',swap);
      row.addEventListener('focus',swap);
    });
  }

  const form=document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const status=document.getElementById('formStatus');
      if(status) status.textContent='Thanks — your message is ready. We will reply within one business day.';
      form.reset();
    });
  }

  if(!globalsBound){
    globalsBound=true;
    document.addEventListener('click',e=>{
      const a=e.target.closest('a[href]');
      if(a&&!a.target&&!a.hasAttribute('download')){
        const href=a.getAttribute('href');
        if(href&&href.startsWith('#')){
          const el=document.querySelector(href);
          if(el){e.preventDefault();el.scrollIntoView({behavior:'smooth'});return;}
        }
        if(href&&href.startsWith('/')&&!href.startsWith('//')&&!/\.(exe|msi|dmg|deb|apk|appimage|zip)(\?|$)/i.test(href)){
          e.preventDefault();
          navigate(href);
          return;
        }
      }
    });
    window.addEventListener('popstate',render);
    const onScroll=()=>{
      const h=document.getElementById('siteHead');
      if(h) h.classList.toggle('scrolled',window.scrollY>8);
      const b=document.getElementById('backTop');
      if(b) b.classList.toggle('show',window.scrollY>650);
      const bar=document.getElementById('scrollBar');
      if(bar){
        const max=document.documentElement.scrollHeight-window.innerHeight;
        bar.style.width=(max>0?Math.min(100,window.scrollY/max*100):0)+'%';
      }
    };
    window.addEventListener('scroll',onScroll,{passive:true});
    window.__ryvOnScroll=onScroll;
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape'){
        closeMobile();
        document.querySelectorAll('.pdf-stage.is-stage-full').forEach(el=>el.classList.remove('is-stage-full'));
        document.body.style.overflow='';
      }
    });
  }
  if(window.__ryvOnScroll) window.__ryvOnScroll();

  const revealGroups=['.sec-head','.proof','.ind','.value','.post','.tech-tile','.faq-item','.case-card','.acc-item','.case-row','.pc-card','.ind-tile','.tl','.chips','.tech-group','.story>*','.contact-grid>*','.detail-grid>.prose','.grid-3>*','.grid-2>*','.article-layout>article','.why .sec-head','.why-stat','.why2-rhythm','.why2-tile','.sv-row','.sv-ghead','.cd-card','.ios-list','.v2-yes','.v2-no','.tech-tile','.v2-prose-card','.bl-card','.bl-feature','.bl-tt','.cr-habit','.rl-card','.pr-card','.pr-lead','.pr-path','.ab-val','.ab-step','.ab-stat','.ab-tl-item','.ab-term','.ab-story-copy','.w3p','.wv-stage','.curve-wrap','.foot-top>*','.foot-bottom','.band','.cta','.svc-family','.insight-row','.prod-band','.prod-feature','.plan-grid','.ops-col','.rec-step','.dl-board','.use-grid','.hp-card','.role-card'];
  revealGroups.forEach(sel=>{
    document.querySelectorAll(sel).forEach(el=>{
      if(el.closest('.hero')) return;
      const bandEl=el.closest('.band,.cta');
      if(bandEl&&bandEl!==el) return;
      if(!el.classList.contains('reveal')) el.classList.add('reveal');
      const sibs=[...el.parentElement.children];
      el.style.setProperty('--i',String(Math.min(Math.max(sibs.indexOf(el),0),8)));
    });
  });
  const revealEls=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(entries=>{
      entries.forEach(en=>{
        if(en.isIntersecting){en.target.classList.add('is-visible');io.unobserve(en.target);}
      });
    },{threshold:.1,rootMargin:'0px 0px -40px'});
    revealEls.forEach(el=>io.observe(el));
  }else{
    revealEls.forEach(el=>el.classList.add('is-visible'));
  }
  const counters=document.querySelectorAll('[data-count]');
  if('IntersectionObserver' in window){
    const co=new IntersectionObserver(entries=>{
      entries.forEach(en=>{
        if(en.isIntersecting){animateCount(en.target);co.unobserve(en.target);}
      });
    },{threshold:.4});
    counters.forEach(el=>co.observe(el));
  }
}

/* quote carousel */
let quoteTimer=null;
function currentQuote(){
  const slides=[...document.querySelectorAll('.quote-slide')];
  return Math.max(0,slides.findIndex(s=>s.classList.contains('active')));
}
function setQuote(i){
  const slides=[...document.querySelectorAll('.quote-slide')];
  const dots=[...document.querySelectorAll('[data-quote-dot]')];
  if(!slides.length) return;
  const n=(i+slides.length)%slides.length;
  slides.forEach((s,k)=>s.classList.toggle('active',k===n));
  dots.forEach((d,k)=>d.classList.toggle('active',k===n));
}
function startQuote(){
  stopQuote();
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if(!document.querySelector('.quote-slide')) return;
  quoteTimer=setInterval(()=>setQuote(currentQuote()+1),7000);
}
function stopQuote(){
  if(quoteTimer) clearInterval(quoteTimer);
  quoteTimer=null;
}
function restartQuote(){startQuote();}

if('scrollRestoration' in history) history.scrollRestoration='manual';
function boot(){
  render();
  window.scrollTo({top:0,behavior:'auto'});
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot);
else boot();
