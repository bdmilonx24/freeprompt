export interface ToolInput {
  id: string;
  label: string;
  type: 'number' | 'text' | 'select' | 'textarea' | 'checkbox' | 'range';
  placeholder?: string;
  defaultValue?: any;
  min?: number;
  max?: number;
  step?: number;
  options?: string[];
}

export interface Tool {
  id: string;
  category: string;
  name: string;
  description: string;
  badge: string;
  tags: string[];
  inputs: ToolInput[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export const categories: Category[] = [
  { id: 'calculator', name: 'Calculator Tools', description: 'Scientific formulas, health indexes, and financial math calculators.', icon: 'Calculator' },
  { id: 'converter', name: 'Converter Tools', description: 'Convert weights, lengths, currencies, text-to-speech, and numbers.', icon: 'RefreshCw' },
  { id: 'ai-image', name: 'AI Image Tools', description: 'Remove backgrounds, upscale, and design mockup prompts.', icon: 'Image' },
  { id: 'seo-tools', name: 'SEO & Writer Tools', description: 'Meta tags, plagiarism checks, readability, and grammars.', icon: 'Search' },
  { id: 'dev-tools', name: 'Dev & Webmaster Tools', description: 'JSON formatter, minifiers, base64, and passwords.', icon: 'Code' },
  { id: 'utility-tools', name: 'Utility & Daily Tools', description: 'QR codes, stopwatch timers, love calculations, and pickers.', icon: 'Sliders' },
  { id: 'ai-video', name: 'AI Video & Prompt Tools', description: 'Prompt builders, converters, and thumbnail ideas.', icon: 'Video' },
  { id: 'social-tools', name: 'Social Media & YouTube', description: 'YouTube tag generators, caption makers, and bios.', icon: 'Share2' }
];

export const toolsRegistry: Tool[] = [
  // 1. CALCULATOR TOOLS (10 Tools)
  {
    id: 'bmi',
    category: 'calculator',
    name: 'BMI Calculator',
    description: 'Calculate Body Mass Index (BMI) online instantly with WHO health standards.',
    badge: 'Updated',
    tags: ['health', 'bmi', 'weight', 'height'],
    inputs: [
      { id: 'weight', label: 'Weight (KG)', type: 'number', defaultValue: 70, min: 30, max: 200 },
      { id: 'height', label: 'Height (CM)', type: 'number', defaultValue: 170, min: 100, max: 250 }
    ]
  },
  {
    id: 'emi',
    category: 'calculator',
    name: 'EMI Calculator',
    description: 'Calculate loan EMI, interest, and total payable amount with monthly breakdowns.',
    badge: 'Popular',
    tags: ['loan', 'interest', 'money', 'finance'],
    inputs: [
      { id: 'principal', label: 'Loan Amount', type: 'number', defaultValue: 100000, min: 1000 },
      { id: 'rate', label: 'Interest Rate (% per year)', type: 'number', defaultValue: 9.5, step: 0.1 },
      { id: 'tenure', label: 'Tenure (Years)', type: 'number', defaultValue: 5, min: 1 }
    ]
  },
  {
    id: 'age',
    category: 'calculator',
    name: 'Age Calculator',
    description: 'Calculate your exact age in years, months, days, minutes, and seconds.',
    badge: 'Updated',
    tags: ['age', 'birthday', 'date', 'countdown'],
    inputs: [
      { id: 'dob', label: 'Date of Birth', type: 'text', defaultValue: '1995-06-15', placeholder: 'YYYY-MM-DD' }
    ]
  },
  {
    id: 'percentage',
    category: 'calculator',
    name: 'Percentage Calculator',
    description: 'Instantly calculate percentages, ratio increases, and percentage decreases.',
    badge: 'Essential',
    tags: ['math', 'percentage', 'discount', 'ratio'],
    inputs: [
      { id: 'valueA', label: 'What is', type: 'number', defaultValue: 20 },
      { id: 'valueB', label: '% of', type: 'number', defaultValue: 250 }
    ]
  },
  {
    id: 'discount',
    category: 'calculator',
    name: 'Discount Calculator',
    description: 'Find sale price, exact saved amount, and tax components on store items.',
    badge: 'Finance',
    tags: ['sale', 'discount', 'price', 'shopping'],
    inputs: [
      { id: 'originalPrice', label: 'Original Price', type: 'number', defaultValue: 1500 },
      { id: 'discountPercent', label: 'Discount (%)', type: 'number', defaultValue: 15, min: 0, max: 100 }
    ]
  },
  {
    id: 'tip',
    category: 'calculator',
    name: 'Tip Calculator',
    description: 'Split a restaurant bill among friends and calculate precise tip percentages.',
    badge: 'Daily',
    tags: ['bill', 'split', 'tip', 'restaurant'],
    inputs: [
      { id: 'billAmount', label: 'Total Bill Amount', type: 'number', defaultValue: 1200 },
      { id: 'tipPercent', label: 'Tip Percentage (%)', type: 'number', defaultValue: 10 },
      { id: 'people', label: 'Number of People', type: 'number', defaultValue: 3, min: 1 }
    ]
  },
  {
    id: 'grade',
    category: 'calculator',
    name: 'Grade Calculator',
    description: 'Determine required final exam scores or calculate your GPA grades.',
    badge: 'Education',
    tags: ['gpa', 'grades', 'exam', 'student'],
    inputs: [
      { id: 'currentGrade', label: 'Current Grade (%)', type: 'number', defaultValue: 85 },
      { id: 'targetGrade', label: 'Target Final Grade (%)', type: 'number', defaultValue: 90 },
      { id: 'examWeight', label: 'Final Exam Weight (%)', type: 'number', defaultValue: 25 }
    ]
  },
  {
    id: 'salary',
    category: 'calculator',
    name: 'Salary Calculator',
    description: 'Calculate gross to net salary adjustments, taxes, and monthly allowances.',
    badge: 'BD standard',
    tags: ['salary', 'income', 'tax', 'deductions'],
    inputs: [
      { id: 'grossSalary', label: 'Monthly Gross Salary (BDT)', type: 'number', defaultValue: 45000 },
      { id: 'allowance', label: 'Tax-Free Allowances (BDT)', type: 'number', defaultValue: 5000 },
      { id: 'deductions', label: 'Provident Fund / Deductions (BDT)', type: 'number', defaultValue: 2500 }
    ]
  },
  {
    id: 'date',
    category: 'calculator',
    name: 'Date Calculator',
    description: 'Add or subtract days, weeks, months, or find the days between two dates.',
    badge: 'Utilities',
    tags: ['date', 'days', 'calendar', 'duration'],
    inputs: [
      { id: 'startDate', label: 'Start Date', type: 'text', defaultValue: '2026-01-01', placeholder: 'YYYY-MM-DD' },
      { id: 'endDate', label: 'End Date', type: 'text', defaultValue: '2026-07-13', placeholder: 'YYYY-MM-DD' }
    ]
  },
  {
    id: 'scientific',
    category: 'calculator',
    name: 'Scientific Calculator',
    description: 'Run logarithmic, trigonometric, square root, power, and algebraic expressions.',
    badge: 'Advanced',
    tags: ['math', 'trig', 'log', 'scientific'],
    inputs: [
      { id: 'expression', label: 'Enter Mathematical Expression', type: 'text', defaultValue: 'sin(45) * sqrt(144)' }
    ]
  },

  // 2. CONVERTER TOOLS (10 Tools)
  {
    id: 'pdf-to-jpg',
    category: 'converter',
    name: 'PDF to JPG Converter',
    description: 'Simulate high-fidelity extraction of PDF pages and compile them into JPG images.',
    badge: 'Popular',
    tags: ['pdf', 'jpg', 'image', 'extract'],
    inputs: [
      { id: 'pdfName', label: 'Enter PDF Document Name', type: 'text', defaultValue: 'Tax_Statement_2026.pdf' },
      { id: 'quality', label: 'Output Resolution', type: 'select', options: ['Standard (150 DPI)', 'High-Res (300 DPI)', 'Ultra (600 DPI)'] }
    ]
  },
  {
    id: 'jpg-to-pdf',
    category: 'converter',
    name: 'JPG to PDF Converter',
    description: 'Merge multiple JPG/PNG images into a single clean printable PDF document.',
    badge: 'Popular',
    tags: ['jpg', 'pdf', 'compile', 'document'],
    inputs: [
      { id: 'imageNames', label: 'Image Files (separated by commas)', type: 'text', defaultValue: 'page1.jpg, page2.png, page3.jpg' },
      { id: 'pageSize', label: 'Page Layout', type: 'select', options: ['A4 (Standard)', 'Letter', 'Legal'] }
    ]
  },
  {
    id: 'image-resizer',
    category: 'converter',
    name: 'Image Resizer',
    description: 'Resize image dimensions in pixels, adjust aspect ratios, and target file KB sizes.',
    badge: 'Images',
    tags: ['image', 'resize', 'pixels', 'kb'],
    inputs: [
      { id: 'width', label: 'Target Width (Pixels)', type: 'number', defaultValue: 1200 },
      { id: 'height', label: 'Target Height (Pixels)', type: 'number', defaultValue: 630 },
      { id: 'format', label: 'Output Format', type: 'select', options: ['WebP (Compressed)', 'PNG (Lossless)', 'JPG (Standard)'] }
    ]
  },
  {
    id: 'unit',
    category: 'converter',
    name: 'Unit Converter',
    description: 'Convert kilograms to pounds, kilometers to miles, liters to gallons, and more.',
    badge: 'Updated',
    tags: ['units', 'metric', 'weight', 'length', 'volume'],
    inputs: [
      { id: 'value', label: 'Value to Convert', type: 'number', defaultValue: 100 },
      { id: 'type', label: 'Unit Category', type: 'select', options: ['Weight (KG to Lbs)', 'Length (KM to Miles)', 'Volume (Liters to Gallons)'] }
    ]
  },
  {
    id: 'currency',
    category: 'converter',
    name: 'Currency Converter',
    description: 'Convert USD, BDT, EUR, GBP, and INR instantly with responsive live rates.',
    badge: 'Finance',
    tags: ['currency', 'exchange', 'money', 'bdt', 'usd'],
    inputs: [
      { id: 'amount', label: 'Amount to Convert', type: 'number', defaultValue: 100 },
      { id: 'fromCurrency', label: 'From Currency', type: 'select', options: ['USD', 'BDT', 'EUR', 'GBP', 'INR'] },
      { id: 'toCurrency', label: 'To Currency', type: 'select', options: ['BDT', 'USD', 'EUR', 'GBP', 'INR'] }
    ]
  },
  {
    id: 'temperature',
    category: 'converter',
    name: 'Temperature Converter',
    description: 'Convert Celsius, Fahrenheit, and Kelvin scales instantly with formula proofing.',
    badge: 'Science',
    tags: ['temp', 'celsius', 'fahrenheit', 'kelvin'],
    inputs: [
      { id: 'tempVal', label: 'Temperature Value', type: 'number', defaultValue: 37 },
      { id: 'fromScale', label: 'From Scale', type: 'select', options: ['Celsius (°C)', 'Fahrenheit (°F)', 'Kelvin (K)'] }
    ]
  },
  {
    id: 'timezone',
    category: 'converter',
    name: 'Time Zone Converter',
    description: 'Translate Bangladesh Standard Time (BST) to USA Eastern, Pacific, GMT, or UTC.',
    badge: 'Global',
    tags: ['timezone', 'time', 'bst', 'gmt', 'est'],
    inputs: [
      { id: 'time', label: 'Time (24h Format)', type: 'text', defaultValue: '14:30', placeholder: 'HH:MM' },
      { id: 'fromZone', label: 'From Time Zone', type: 'select', options: ['Bangladesh (BST)', 'GMT/UTC', 'USA Eastern (EST)', 'USA Pacific (PST)'] }
    ]
  },
  {
    id: 'number-to-words',
    category: 'converter',
    name: 'Number to Words',
    description: 'Convert any numeric value into standard English text words (e.g., $1500 = One Thousand Five Hundred).',
    badge: 'Banking',
    tags: ['number', 'words', 'check', 'invoice'],
    inputs: [
      { id: 'numericAmount', label: 'Numeric Amount', type: 'number', defaultValue: 75450 }
    ]
  },
  {
    id: 'roman-to-number',
    category: 'converter',
    name: 'Roman to Number Converter',
    description: 'Convert classical Roman Numerals to modern integers or convert integers back.',
    badge: 'Educational',
    tags: ['roman', 'numbers', 'math', 'conversion'],
    inputs: [
      { id: 'romanInput', label: 'Roman Numeral or Integer', type: 'text', defaultValue: 'MCMLXXVIII' }
    ]
  },
  {
    id: 'text-to-speech',
    category: 'converter',
    name: 'Text to Speech (TTS)',
    description: 'Read raw text aloud instantly with custom pitch, voice speed, and dialect controls.',
    badge: 'Accessibility',
    tags: ['tts', 'speech', 'audio', 'voice'],
    inputs: [
      { id: 'ttsText', label: 'Enter Text to Speak', type: 'textarea', defaultValue: 'Welcome to FreePrompt! This is an advanced browser-based text-to-speech engine.' },
      { id: 'pitch', label: 'Voice Pitch', type: 'select', options: ['Normal', 'High Pitch', 'Deep Bass'] }
    ]
  },

  // 3. AI IMAGE TOOLS (10 Tools)
  {
    id: 'bg-remover',
    category: 'ai-image',
    name: 'Background Remover',
    description: 'Isolate subjects and crop out background scenery in portrait or product photos.',
    badge: 'AI Design',
    tags: ['bg', 'remove', 'design', 'png'],
    inputs: [
      { id: 'imgUrl', label: 'Upload or Image Name', type: 'text', defaultValue: 'portrait_headshot.png' },
      { id: 'feather', label: 'Edge Feathering', type: 'select', options: ['Sharp Edges', 'Smooth Soft', 'Ultra Blend'] }
    ]
  },
  {
    id: 'image-upscaler',
    category: 'ai-image',
    name: 'Image Upscaler',
    description: 'Intelligently increase low-res images into 4K quality using neural interpolation.',
    badge: 'High-Res',
    tags: ['upscale', 'hd', '4k', 'sharpen'],
    inputs: [
      { id: 'upscaleFactor', label: 'Upscale Ratio', type: 'select', options: ['2x (HD)', '4x (Ultra HD)', '8x (Extreme Print)'] }
    ]
  },
  {
    id: 'image-gen',
    category: 'ai-image',
    name: 'AI Image Generator',
    description: 'Generate high-entropy graphic art prompts and mockups from natural language text.',
    badge: 'Prompts',
    tags: ['prompt', 'ai', 'generate', 'midjourney'],
    inputs: [
      { id: 'artPrompt', label: 'Enter Concept Description', type: 'text', defaultValue: 'Futuristic library interior with neon books, isometric architectural render, 8k' }
    ]
  },
  {
    id: 'face-swap',
    category: 'ai-image',
    name: 'Face Swap Tool',
    description: 'Swap faces in headshots or portrait graphics for fun avatars and profile themes.',
    badge: 'Fun',
    tags: ['face', 'swap', 'avatar', 'identity'],
    inputs: [
      { id: 'sourceFace', label: 'Source Face Name', type: 'text', defaultValue: 'actor_profile.jpg' },
      { id: 'targetFace', label: 'Target Portrait Name', type: 'text', defaultValue: 'spaceman_suit.png' }
    ]
  },
  {
    id: 'cartoon-yourself',
    category: 'ai-image',
    name: 'Cartoon Yourself',
    description: 'Transform portraits into cell-shaded cartoons, comic sketches, or anime vectors.',
    badge: 'Aesthetic',
    tags: ['cartoon', 'sketch', 'anime', 'art'],
    inputs: [
      { id: 'artStyle', label: 'Cartoon Art style', type: 'select', options: ['Cell-Shaded Anime', 'Charcoal Comic Sketch', '3D Pixar-Style Render'] }
    ]
  },
  {
    id: 'restore-photo',
    category: 'ai-image',
    name: 'Old Photo Restore',
    description: 'De-scratch, colorize, and denoise vintage historical black & white photographs.',
    badge: 'Restore',
    tags: ['vintage', 'photos', 'scratch', 'color'],
    inputs: [
      { id: 'colorization', label: 'Colorization Depth', type: 'select', options: ['Vibrant Modern', 'Sepia Warmth', 'Authentic Colorization'] }
    ]
  },
  {
    id: 'avatar-gen',
    category: 'ai-image',
    name: 'AI Avatar Generator',
    description: 'Instantly design professional headshots or cartoon profile avatars.',
    badge: 'Updated',
    tags: ['avatar', 'profile', 'headshot', 'linkedIn'],
    inputs: [
      { id: 'role', label: 'Professional Vibe', type: 'select', options: ['Corporate LinkedIn Portrait', 'Cyberpunk Gamer Avatar', 'Tech Founder Minimalist'] }
    ]
  },
  {
    id: 'logo-gen',
    category: 'ai-image',
    name: 'Logo Generator',
    description: 'Generate modern vector logomark drafts for tech businesses and personal projects.',
    badge: 'Startup',
    tags: ['logo', 'branding', 'vector', 'svg'],
    inputs: [
      { id: 'brandName', label: 'Brand Name', type: 'text', defaultValue: 'NexusFlow' },
      { id: 'logoType', label: 'Style Theme', type: 'select', options: ['Minimal Geometric', 'Sleek Monogram', 'Vibrant Abstract Mascot'] }
    ]
  },
  {
    id: 'watermark-remover',
    category: 'ai-image',
    name: 'Watermark Remover',
    description: 'Mask over unwanted date markers or textual stamps in your personal screenshots.',
    badge: 'Clean',
    tags: ['mask', 'stamp', 'clean', 'screenshot'],
    inputs: [
      { id: 'watermarkText', label: 'Watermark Text to Mask', type: 'text', defaultValue: 'CONFIDENTIAL' }
    ]
  },
  {
    id: 'image-compressor',
    category: 'ai-image',
    name: 'Image Compressor',
    description: 'Compress image payload weight by optimizing JPEG quantizations and pixel chroma.',
    badge: 'Fast',
    tags: ['compress', 'bytes', 'jpg', 'webp'],
    inputs: [
      { id: 'qualitySetting', label: 'Compression Quality', type: 'select', options: ['High (85% Quality)', 'Medium (60% Optimized)', 'Maximum compression (30% Mobile)'] }
    ]
  },
  {
    id: 'logo-prompt',
    category: 'ai-image',
    name: 'Logo Prompt Generator',
    description: 'Generate high-quality AI prompts for professional, minimalist, or creative logos.',
    badge: 'New',
    tags: ['logo', 'ai', 'prompt', 'design', 'brand'],
    inputs: [
      { id: 'brandName', label: 'Brand Name', type: 'text', placeholder: 'e.g. FreePrompt', defaultValue: 'FreePrompt' },
      { id: 'style', label: 'Logo Style', type: 'select', options: ['Minimalist', 'Abstract', 'Tech', 'Vintage', 'Luxurious'], defaultValue: 'Minimalist' },
      { id: 'colors', label: 'Preferred Colors', type: 'text', placeholder: 'e.g. Indigo and White', defaultValue: 'Indigo and White' }
    ]
  },
  // 4. SEO & WRITER TOOLS (10 Tools)
  {
    id: 'meta-gen',
    category: 'seo-tools',
    name: 'Meta Tag Generator',
    description: 'Generate high-conversion, structured Google title tags and meta descriptions.',
    badge: 'Popular',
    tags: ['seo', 'meta', 'tags', 'rank'],
    inputs: [
      { id: 'metaTitle', label: 'Target Title', type: 'text', defaultValue: 'FreePrompt - Professional AI Prompt Library' },
      { id: 'metaDesc', label: 'Target Meta Description', type: 'textarea', defaultValue: 'Explore professional AI prompts, calculators, and developers utilities with absolute privacy.' }
    ]
  },
  {
    id: 'word-counter',
    category: 'seo-tools',
    name: 'Word Counter Suite',
    description: 'Count words, character metrics, average syllable pacing, and read-time durations.',
    badge: 'Analytics',
    tags: ['word count', 'pacing', 'blog', 'readability'],
    inputs: [
      { id: 'draftText', label: 'Enter Article Content', type: 'textarea', defaultValue: 'Next-generation web metrics suggest that visual clarity and negative layout spacing boost user duration. This single-page workspace delivers high-performance ratios.' }
    ]
  },
  {
    id: 'keyword-density',
    category: 'seo-tools',
    name: 'Keyword Density Checker',
    description: 'Detect over-optimized search terms and compute keyword frequency percentages.',
    badge: 'SEO',
    tags: ['seo', 'keywords', 'density', 'over-optimization'],
    inputs: [
      { id: 'densityText', label: 'Article Text', type: 'textarea', defaultValue: 'health health fitness health body mass index calculator and bmi wellness check is good health fitness body' },
      { id: 'targetTerm', label: 'Check Specific Keyword', type: 'text', defaultValue: 'health' }
    ]
  },
  {
    id: 'plagiarism',
    category: 'seo-tools',
    name: 'Plagiarism Checker',
    description: 'Check content drafts for copied passages and verify original textual structures.',
    badge: 'Updated',
    tags: ['writer', 'academic', 'originality', 'plagiarism'],
    inputs: [
      { id: 'plagText', label: 'Draft Text', type: 'textarea', defaultValue: 'Last month my doctor said Your BMI is high. I had no idea what BMI means. I searched Google and found 10 paid apps.' }
    ]
  },
  {
    id: 'grammar',
    category: 'seo-tools',
    name: 'Grammar Checker',
    description: 'Identify common syntax structural faults and verify punctuation guidelines.',
    badge: 'Proofing',
    tags: ['grammar', 'english', 'spell', 'writing'],
    inputs: [
      { id: 'grammarText', label: 'Enter Draft', type: 'textarea', defaultValue: 'He do not have no ideas what body mass index are.' }
    ]
  },
  {
    id: 'case-converter',
    category: 'seo-tools',
    name: 'Case Converter',
    description: 'Convert strings into UPPERCASE, lowercase, Title Case, or Sentence Case.',
    badge: 'Text',
    tags: ['case', 'title', 'sentence', 'upper'],
    inputs: [
      { id: 'caseText', label: 'Raw String', type: 'textarea', defaultValue: 'OMNIPORTAL IS THE BEST TOOLBOX.' }
    ]
  },
  {
    id: 'rewriter',
    category: 'seo-tools',
    name: 'Paragraph Rewriter',
    description: 'Paraphrase sentences with custom tones (e.g., Casual, Corporate, Creative).',
    badge: 'AI Writer',
    tags: ['rewrite', 'paraphrase', 'tone', 'copymaker'],
    inputs: [
      { id: 'rewriteText', label: 'Paragraph to Rewrite', type: 'textarea', defaultValue: 'Calculate BMI online for free. Check if you are underweight, normal or overweight. Mobile friendly.' },
      { id: 'toneSelect', label: 'Output Tone', type: 'select', options: ['Highly Corporate', 'Warm & Conversational', 'Witty & Creative'] }
    ]
  },
  {
    id: 'hashtag-gen',
    category: 'seo-tools',
    name: 'Hashtag Generator',
    description: 'Generate high-retention hashtag bundles for Instagram, YouTube, and TikTok.',
    badge: 'Social',
    tags: ['hashtags', 'tags', 'instagram', 'engagement'],
    inputs: [
      { id: 'nicheTopic', label: 'Enter Core Niche / Keyword', type: 'text', defaultValue: 'body health fitness' }
    ]
  },
  {
    id: 'backlink',
    category: 'seo-tools',
    name: 'Backlink Checker',
    description: 'Simulate auditing external hyperlinked structures pointing to your root domain.',
    badge: 'Audit',
    tags: ['backlinks', 'seo', 'domain', 'links'],
    inputs: [
      { id: 'targetDomain', label: 'Root Domain (e.g., mysite.com)', type: 'text', defaultValue: 'everytool.pro.bd' }
    ]
  },
  {
    id: 'domain-authority',
    category: 'seo-tools',
    name: 'Domain Authority Checker',
    description: 'Estimate search rank authorities and calculate spam scores.',
    badge: 'SEO',
    tags: ['da', 'pa', 'domain', 'authority', 'spam'],
    inputs: [
      { id: 'auditedDomain', label: 'Domain Name', type: 'text', defaultValue: 'everytool.pro.bd' }
    ]
  },

  // 5. DEV & WEBMASTER TOOLS (10 Tools)
  {
    id: 'json-formatter',
    category: 'dev-tools',
    name: 'JSON Formatter',
    description: 'Validate, format, and structure unreadable raw JSON into clean syntax blocks.',
    badge: 'Developer',
    tags: ['json', 'format', 'beautify', 'syntax'],
    inputs: [
      { id: 'rawJson', label: 'Paste Raw JSON String', type: 'textarea', defaultValue: '{"site":"everytool","details":{"tools":80,"active":true},"tags":["free","fast"]}' }
    ]
  },
  {
    id: 'html-minifier',
    category: 'dev-tools',
    name: 'HTML Minifier',
    description: 'Compress heavy HTML files by removing whitespace, comments, and line breaks.',
    badge: 'Webmaster',
    tags: ['html', 'minify', 'pagespeed', 'compress'],
    inputs: [
      { id: 'rawHtml', label: 'Raw HTML Content', type: 'textarea', defaultValue: '<!-- Comment -->\n<div class="tool-box">\n  <h1> BMI Tool </h1>\n</div>' }
    ]
  },
  {
    id: 'css-minifier',
    category: 'dev-tools',
    name: 'CSS Minifier',
    description: 'Minify CSS stylesheets to optimize layout download speed on mobile networks.',
    badge: 'Webmaster',
    tags: ['css', 'minify', 'styles', 'optimize'],
    inputs: [
      { id: 'rawCss', label: 'Raw CSS', type: 'textarea', defaultValue: '.tool-box {\n  background: #ffffff;\n  margin-bottom: 20px;\n}' }
    ]
  },
  {
    id: 'base64',
    category: 'dev-tools',
    name: 'Base64 Encoder Decoder',
    description: 'Encode strings or images into Base64 formats or decode data payloads.',
    badge: 'Coder',
    tags: ['base64', 'encode', 'decode', 'bytes'],
    inputs: [
      { id: 'inputString', label: 'Input String to Process', type: 'textarea', defaultValue: 'OmniPortal Free Tools 2026' },
      { id: 'actionType', label: 'Action', type: 'select', options: ['Encode String to Base64', 'Decode Base64 to Plaintext'] }
    ]
  },
  {
    id: 'color-picker',
    category: 'dev-tools',
    name: 'Color Picker & Palettes',
    description: 'Pick colors, convert HEX codes to RGB, and generate balanced palette templates.',
    badge: 'Design',
    tags: ['color', 'hex', 'rgb', 'palette'],
    inputs: [
      { id: 'selectedHex', label: 'Enter HEX Color Code', type: 'text', defaultValue: '#6366f1' }
    ]
  },
  {
    id: 'password-gen',
    category: 'dev-tools',
    name: 'Password Generator',
    description: 'Generate high-entropy cryptographically secure random security keys.',
    badge: 'Security',
    tags: ['password', 'generator', 'security', 'key'],
    inputs: [
      { id: 'passLength', label: 'Password Character Length', type: 'number', defaultValue: 16, min: 6, max: 64 },
      { id: 'includeSpecial', label: 'Include Special Characters (!@#$)', type: 'select', options: ['Yes (Secure)', 'No (Alphanumeric Only)'] }
    ]
  },
  {
    id: 'md5',
    category: 'dev-tools',
    name: 'MD5 Hash Generator',
    description: 'Compute md5 cryptographic hashes for secure checksum verifications.',
    badge: 'Security',
    tags: ['md5', 'hash', 'cryptography', 'security'],
    inputs: [
      { id: 'hashInput', label: 'Text to Hash', type: 'textarea', defaultValue: 'FreePromptSecureAccessKey' }
    ]
  },
  {
    id: 'url-encode-decode',
    category: 'dev-tools',
    name: 'URL Encoder Decoder',
    description: 'Safely encode URL queries (replace space with %20) or parse incoming structures.',
    badge: 'Webmaster',
    tags: ['url', 'encode', 'decode', 'slug'],
    inputs: [
      { id: 'urlText', label: 'URL / Query String', type: 'textarea', defaultValue: 'https://everytool.pro.bd/tools/bmi?category=calculator&weight=70 kg' },
      { id: 'urlAction', label: 'Choose Action', type: 'select', options: ['URL Encode', 'URL Decode'] }
    ]
  },
  {
    id: 'whois',
    category: 'dev-tools',
    name: 'Whois Domain Lookup',
    description: 'Simulate checking registrar names, registration dates, and records for domains.',
    badge: 'Network',
    tags: ['whois', 'domain', 'registrar', 'dns'],
    inputs: [
      { id: 'lookupDomain', label: 'Target Domain', type: 'text', defaultValue: 'everytool.pro.bd' }
    ]
  },
  {
    id: 'robots-txt',
    category: 'dev-tools',
    name: 'Robots.txt Generator',
    description: 'Generate standard compliant Robots.txt files to manage search bot crawls.',
    badge: 'SEO Dev',
    tags: ['robots', 'seo', 'sitemap', 'crawler'],
    inputs: [
      { id: 'sitemapUrl', label: 'Sitemap XML URL', type: 'text', defaultValue: 'https://everytool.pro.bd/sitemap.xml' },
      { id: 'allowAll', label: 'Allow All Crawlers', type: 'select', options: ['Allow (Recommended)', 'Disallow All'] }
    ]
  },

  // 6. UTILITY & DAILY TOOLS (10 Tools)
  {
    id: 'qr-generator',
    category: 'utility-tools',
    name: 'QR Code Generator',
    description: 'Generate customizable, high-resolution QR codes for websites and Wi-Fi credentials.',
    badge: 'Popular',
    tags: ['qr', 'code', 'marketing', 'wifi'],
    inputs: [
      { id: 'qrContent', label: 'QR Content (URL, Text, or Phone)', type: 'text', defaultValue: 'https://everytool.pro.bd' },
      { id: 'qrSize', label: 'QR Resolution Scale', type: 'select', options: ['Standard (250x250)', 'Large (500x500)', 'Print Quality (1000x1000)'] }
    ]
  },
  {
    id: 'random-picker',
    category: 'utility-tools',
    name: 'Random Name & Choice Picker',
    description: 'Pick raffle winners, select items randomly, or handle simple give-aways.',
    badge: 'Daily',
    tags: ['picker', 'raffle', 'random', 'contest'],
    inputs: [
      { id: 'namesList', label: 'Enter items (one per line)', type: 'textarea', defaultValue: 'Mahmud\nTasfia\nMilon\nRakib\nNafisa\nKarim' }
    ]
  },
  {
    id: 'tip-calculator-split',
    category: 'utility-tools',
    name: 'Restaurant Bill Splitter',
    description: 'Divide meal expenses across multiple friends, incorporating unique tip allocations.',
    badge: 'Social',
    tags: ['split', 'bill', 'dinner', 'restaurant'],
    inputs: [
      { id: 'billAmountTotal', label: 'Dinner Total (BDT)', type: 'number', defaultValue: 3500 },
      { id: 'taxPercent', label: 'Tax Portion (%)', type: 'number', defaultValue: 5 },
      { id: 'totalFriends', label: 'Friends Sharing', type: 'number', defaultValue: 4, min: 1 }
    ]
  },
  {
    id: 'grade-bd',
    category: 'utility-tools',
    name: 'SSC/HSC Grade Calculator',
    description: 'Calculate GPA scores based on the standard Bangladesh Board Education guidelines.',
    badge: 'BD standard',
    tags: ['ssc', 'hsc', 'gpa', 'education'],
    inputs: [
      { id: 'bangla', label: 'Bangla Score (0-100)', type: 'number', defaultValue: 82 },
      { id: 'english', label: 'English Score (0-100)', type: 'number', defaultValue: 78 },
      { id: 'mathScore', label: 'Mathematics Score (0-100)', type: 'number', defaultValue: 90 }
    ]
  },
  {
    id: 'stopwatch',
    category: 'utility-tools',
    name: 'Online Stopwatch & Lap Timer',
    description: 'Track sports splits or general workflow intervals with instant responsive lap triggers.',
    badge: 'Fitness',
    tags: ['stopwatch', 'laps', 'workout', 'sports'],
    inputs: [
      { id: 'watchAction', label: 'Initial Lap Goal', type: 'select', options: ['None (Standard)', '1 Minute Challenge', '5 Minute Interval'] }
    ]
  },
  {
    id: 'countdown',
    category: 'utility-tools',
    name: 'Event Countdown Timer',
    description: 'Build precise down-to-the-second timelines for upcoming life dates.',
    badge: 'Daily',
    tags: ['countdown', 'timer', 'wedding', 'exam'],
    inputs: [
      { id: 'targetEvent', label: 'Event Date & Time', type: 'text', defaultValue: '2026-12-31T23:59:59', placeholder: 'YYYY-MM-DDTHH:MM:SS' }
    ]
  },
  {
    id: 'bmi-chart',
    category: 'utility-tools',
    name: 'BMI Health Weight Chart',
    description: 'Review ideal height-to-weight categories aligned with gender specifications.',
    badge: 'Health',
    tags: ['bmi', 'chart', 'health', 'ideal-weight'],
    inputs: [
      { id: 'chartGender', label: 'Gender Category', type: 'select', options: ['General/WHO', 'Adult Male Reference', 'Adult Female Reference'] }
    ]
  },
  {
    id: 'dollar-to-taka',
    category: 'utility-tools',
    name: 'USD to BDT Money Converter',
    description: 'Convert US Dollars to Bangladesh Taka (BDT) and examine exchange rate indices.',
    badge: 'Finance',
    tags: ['dollar', 'taka', 'bdt', 'remittance'],
    inputs: [
      { id: 'usdAmount', label: 'US Dollars ($)', type: 'number', defaultValue: 250 }
    ]
  },
  {
    id: 'age-gap',
    category: 'utility-tools',
    name: 'Age Difference Calculator',
    description: 'Compare birth dates of two individuals and compute their absolute age gaps.',
    badge: 'Duo',
    tags: ['gap', 'age', 'compare', 'difference'],
    inputs: [
      { id: 'person1Dob', label: 'First Person DOB', type: 'text', defaultValue: '1992-04-10' },
      { id: 'person2Dob', label: 'Second Person DOB', type: 'text', defaultValue: '1997-08-25' }
    ]
  },
  {
    id: 'love-calc',
    category: 'utility-tools',
    name: 'Aesthetic Love Compatibility %',
    description: 'Calculate humorous name chemistry percentages based on standard numerology.',
    badge: 'Fun',
    tags: ['love', 'compatibility', 'marriage', 'horoscope'],
    inputs: [
      { id: 'name1', label: 'Your Full Name', type: 'text', defaultValue: 'Milon' },
      { id: 'name2', label: 'Partner Full Name', type: 'text', defaultValue: 'Tasfia' }
    ]
  },

  // 7. AI VIDEO & PROMPT TOOLS (10 Tools)
  {
    id: 'video-prompt',
    category: 'ai-video',
    name: 'AI Video Prompt Generator',
    description: 'Build prompt frameworks for Sora, Runway, or Kling with depth controls.',
    badge: 'Popular',
    tags: ['video', 'sora', 'prompt', 'runway'],
    inputs: [
      { id: 'sceneDesc', label: 'Core Scene Concept', type: 'text', defaultValue: 'Rainy street in Dhaka with rickshaws under glowing neon billboards' },
      { id: 'cameraMotion', label: 'Camera Movement', type: 'select', options: ['Dynamic Drone Flyover', 'Slick Cinematic Dolly Pan', 'Slow Majestic Zoom'] }
    ]
  },
  {
    id: 'kling-prompt',
    category: 'ai-video',
    name: 'Kling AI Cinematic Prompt Tool',
    description: 'Generate highly realistic prompt variables for the Kling AI video model.',
    badge: 'Kling',
    tags: ['kling', 'prompt', 'cinematic', 'hyperreal'],
    inputs: [
      { id: 'subjectAction', label: 'Subject & Detailed Action', type: 'text', defaultValue: 'A majestic golden eagle soaring through misty mountain valleys' },
      { id: 'lightingStyle', label: 'Visual Lighting Style', type: 'select', options: ['Golden Hour Volumetric Rays', 'Dramatic Moody Rim Lighting', 'Cyberpunk Neon Glow'] }
    ]
  },
  {
    id: 'runway-prompt',
    category: 'ai-video',
    name: 'Runway ML Gen-3 Prompt Maker',
    description: 'Design photorealistic and creative simulation prompts for Runway Gen-3.',
    badge: 'Runway',
    tags: ['runway', 'prompt', 'gen3', 'sci-fi'],
    inputs: [
      { id: 'conceptCore', label: 'Core Visual Concept', type: 'text', defaultValue: 'Microscopic view of neon bio-luminescent organisms floating in turquoise waters' },
      { id: 'frameSpeed', label: 'Simulated Frame Speed', type: 'select', options: ['Hyperlapse (Fast Motion)', 'Slo-Mo 120FPS Cinematic', 'Realtime Fluid Movement'] }
    ]
  },
  {
    id: 'pika-prompt',
    category: 'ai-video',
    name: 'Pika Labs Cartoon Video Prompt',
    description: 'Construct cartoon, 3D animated, or sketch-based text prompts for Pika Labs.',
    badge: 'Pika',
    tags: ['pika', 'animation', 'cartoon', 'pixar'],
    inputs: [
      { id: 'charDesc', label: 'Character & Mood', type: 'text', defaultValue: 'A mischievous baby dragon playing with bubbles inside a cozy kitchen' },
      { id: 'animStyle', label: 'Animation Style', type: 'select', options: ['Pixar 3D CGI', 'Hand-Drawn Ghibli Aesthetic', 'Retro 90s Cartoon'] }
    ]
  },
  {
    id: 'video-to-gif',
    category: 'ai-video',
    name: 'Video to GIF Converter',
    description: 'Extract timelines from video names and simulate encoding them into loopable GIFs.',
    badge: 'GIF Maker',
    tags: ['video', 'gif', 'loop', 'compress'],
    inputs: [
      { id: 'videoFile', label: 'Enter Video File name', type: 'text', defaultValue: 'Intro_Teaser_2026.mp4' },
      { id: 'fps', label: 'Frames Per Second (FPS)', type: 'select', options: ['10 FPS (Low weight)', '15 FPS (Standard)', '24 FPS (Ultra Smooth)'] }
    ]
  },
  {
    id: 'gif-to-video',
    category: 'ai-video',
    name: 'GIF to Video Converter',
    description: 'Transform looping GIF assets back into high-fidelity web-optimized MP4 outputs.',
    badge: 'Converter',
    tags: ['gif', 'mp4', 'converters', 'web-video'],
    inputs: [
      { id: 'gifName', label: 'GIF Filename', type: 'text', defaultValue: 'loader_animation.gif' }
    ]
  },
  {
    id: 'video-cutter',
    category: 'ai-video',
    name: 'Video Cutter & Trimmer',
    description: 'Examine and define custom timestamps to trim unwanted frames from assets.',
    badge: 'Editor',
    tags: ['trim', 'cut', 'timestamps', 'video-editor'],
    inputs: [
      { id: 'videoToCut', label: 'Video Name', type: 'text', defaultValue: 'Cinematic_Vlog.mp4' },
      { id: 'trimStart', label: 'Start Timestamp (Seconds)', type: 'number', defaultValue: 15 },
      { id: 'trimEnd', label: 'End Timestamp (Seconds)', type: 'number', defaultValue: 45 }
    ]
  },
  {
    id: 'video-merger',
    category: 'ai-video',
    name: 'Video Merger & Joiner',
    description: 'Combine multiple video files together in a specified sequence order.',
    badge: 'Editor',
    tags: ['merge', 'join', 'combine', 'clips'],
    inputs: [
      { id: 'videoClips', label: 'Clips (separated by commas)', type: 'text', defaultValue: 'intro.mp4, scene1.mp4, outro.mp4' }
    ]
  },
  {
    id: 'thumbnail-gen',
    category: 'ai-video',
    name: 'YouTube Thumbnail Idea Generator',
    description: 'Generate layout themes, contrasting element compositions, and title prompts.',
    badge: 'Marketing',
    tags: ['thumbnail', 'youtube', 'ctr', 'ideas'],
    inputs: [
      { id: 'videoConcept', label: 'YouTube Video Topic', type: 'text', defaultValue: 'I Coded 80 Tools in 1 Day with AI' }
    ]
  },
  {
    id: 'subtitle-gen',
    category: 'ai-video',
    name: 'AI Subtitle SRT Generator',
    description: 'Generate high-accuracy SRT and VTT subtitle formats for video uploads.',
    badge: 'SEO Video',
    tags: ['subtitle', 'srt', 'vtt', 'captions'],
    inputs: [
      { id: 'audioTranscript', label: 'Paste Transcript / Audio Notes', type: 'textarea', defaultValue: '[00:01] Hello friends. [00:04] Today we are exploring amazing professional AI prompts and utility tools.' }
    ]
  },

  // 8. SOCIAL MEDIA & YOUTUBE TOOLS (10 Tools)
  {
    id: 'yt-tags',
    category: 'social-tools',
    name: 'YouTube Tag Generator',
    description: 'Generate viral, high-ranking tag bundles to maximize YouTube reach.',
    badge: 'Viral',
    tags: ['youtube', 'tags', 'seo', 'seo-video'],
    inputs: [
      { id: 'ytTopic', label: 'Video Target Subject', type: 'text', defaultValue: 'how to calculate bmi body health' }
    ]
  },
  {
    id: 'yt-titles',
    category: 'social-tools',
    name: 'YouTube Title Optimizer',
    description: 'Generate magnetic, high-CTR clickbait style titles matching search trends.',
    badge: 'Popular',
    tags: ['titles', 'youtube', 'ctr', 'hooks'],
    inputs: [
      { id: 'titleTopic', label: 'Core Concept', type: 'text', defaultValue: 'health and metabolic fitness advice' }
    ]
  },
  {
    id: 'ig-captions',
    category: 'social-tools',
    name: 'Instagram Caption Generator',
    description: 'Generate high-engagement viral captions with emojis and spaced-out lines.',
    badge: 'Instagram',
    tags: ['instagram', 'caption', 'emojis', 'growth'],
    inputs: [
      { id: 'igPostDesc', label: 'Describe the Photo / Video Concept', type: 'textarea', defaultValue: 'Taking control of my fitness goals by routinely monitoring my BMI ratio!' }
    ]
  },
  {
    id: 'fb-posts',
    category: 'social-tools',
    name: 'Facebook Post Generator',
    description: 'Draft engaging, conversational Facebook posts designed to maximize comments.',
    badge: 'Facebook',
    tags: ['facebook', 'post', 'social-media', 'engagement'],
    inputs: [
      { id: 'fbTopic', label: 'Post Topic', type: 'textarea', defaultValue: 'Most people don\'t monitor their health index ratios. Let\'s change this.' }
    ]
  },
  {
    id: 'tiktok-hashtags',
    category: 'social-tools',
    name: 'TikTok Hashtag Generator',
    description: 'Generate trending hashtags to maximize your chances on the TikTok FYP page.',
    badge: 'TikTok',
    tags: ['tiktok', 'hashtags', 'fyp', 'viral'],
    inputs: [
      { id: 'tiktokTheme', label: 'TikTok Theme / Audio', type: 'text', defaultValue: 'health fitness glowup transformation' }
    ]
  },
  {
    id: 'ig-bios',
    category: 'social-tools',
    name: 'Instagram Bio Generator',
    description: 'Instantly design cool, aesthetic, or professional multi-line Instagram bios.',
    badge: 'Aesthetic',
    tags: ['instagram', 'bio', 'profile', 'aesthetic'],
    inputs: [
      { id: 'bioNiche', label: 'Niche / Persona description', type: 'text', defaultValue: 'Software Engineer who builds health tools and loves coffee' }
    ]
  },
  {
    id: 'hashtag-analyzer',
    category: 'social-tools',
    name: 'Hashtag Reach Analyzer',
    description: 'Simulate analyzing competition levels, reach caps, and volume metrics.',
    badge: 'Audit',
    tags: ['hashtags', 'analytics', 'reach', 'social'],
    inputs: [
      { id: 'auditedHashtag', label: 'Hashtag (e.g. #fitness)', type: 'text', defaultValue: '#HealthAndFitness' }
    ]
  },
  {
    id: 'ai-comments',
    category: 'social-tools',
    name: 'AI Social Comment Generator',
    description: 'Generate warm, interactive, or thoughtful comments for social media engagement.',
    badge: 'Grow',
    tags: ['comment', 'engagement', 'social', 'networking'],
    inputs: [
      { id: 'originalPost', label: 'Target Post Text to Comment On', type: 'textarea', defaultValue: 'Just launched my brand new webmaster catalog! Completely free and responsive.' }
    ]
  },
  {
    id: 'username-gen',
    category: 'social-tools',
    name: 'Username Generator',
    description: 'Generate cool, catchy, and available usernames based on your name or niche.',
    badge: 'Social',
    tags: ['username', 'social', 'branding', 'identity'],
    inputs: [
      { id: 'usernameSeed', label: 'Name or Niche Word', type: 'text', defaultValue: 'milondev' }
    ]
  },
  {
    id: 'best-post-time',
    category: 'social-tools',
    name: 'Best Time to Post Calculator',
    description: 'Calculate high-impact posting hours based on user timezone and target social channels.',
    badge: 'Strategic',
    tags: ['schedule', 'time-to-post', 'timezone', 'instagram'],
    inputs: [
      { id: 'targetSocialChannel', label: 'Social Platform', type: 'select', options: ['Instagram', 'YouTube Shorts', 'Facebook', 'TikTok', 'LinkedIn'] },
      { id: 'audienceZone', label: 'Primary Audience Timezone', type: 'select', options: ['Bangladesh Time (BST)', 'USA EST (New York)', 'USA PST (Los Angeles)', 'Europe GMT (London)'] }
    ]
  },
  {
    id: 'compound-interest',
    category: 'calculator',
    name: 'Compound Interest Calculator',
    description: 'Calculate final balances, compound interest gains, and growth over time schedules.',
    badge: 'Wealth',
    tags: ['savings', 'investment', 'finance', 'compound'],
    inputs: [
      { id: 'principal', label: 'Initial Starting Amount', type: 'number', defaultValue: 50000 },
      { id: 'rate', label: 'Annual Interest Rate (%)', type: 'number', defaultValue: 8 },
      { id: 'years', label: 'Investment Tenure (Years)', type: 'number', defaultValue: 10 },
      { id: 'frequency', label: 'Compounding Frequency', type: 'select', options: ['Monthly', 'Quarterly', 'Annually'] }
    ]
  },
  {
    id: 'bmr',
    category: 'calculator',
    name: 'BMR Calorie Calculator',
    description: 'Calculate Basal Metabolic Rate and daily maintenance calorie needs using the Mifflin-St Jeor formula.',
    badge: 'Fitness',
    tags: ['calories', 'bmr', 'health', 'diet'],
    inputs: [
      { id: 'weight', label: 'Body Weight (KG)', type: 'number', defaultValue: 75 },
      { id: 'height', label: 'Height (CM)', type: 'number', defaultValue: 175 },
      { id: 'age', label: 'Age in Years', type: 'number', defaultValue: 28 },
      { id: 'gender', label: 'Biological Gender', type: 'select', options: ['Male', 'Female'] }
    ]
  },
  {
    id: 'hex-to-decimal',
    category: 'converter',
    name: 'HEX to Decimal Converter',
    description: 'Convert hexadecimal numeric characters to base-10 decimal numbers, binary sequences, and octals.',
    badge: 'Math',
    tags: ['hex', 'binary', 'decimal', 'base16'],
    inputs: [
      { id: 'hexValue', label: 'Hexadecimal String', type: 'text', defaultValue: '1A3F' }
    ]
  },
  {
    id: 'markdown-to-html',
    category: 'converter',
    name: 'Markdown to HTML Converter',
    description: 'Instantly translate rich Markdown style text formats into fully compliant raw HTML code segments.',
    badge: 'Editing',
    tags: ['markdown', 'html', 'writer', 'converter'],
    inputs: [
      { id: 'markdownText', label: 'Enter Markdown Syntax', type: 'textarea', defaultValue: '# Hello World\nThis is **bold** and *italic* text.' }
    ]
  },
  {
    id: 'aspect-ratio',
    category: 'ai-image',
    name: 'Aspect Ratio Calculator',
    description: 'Determine pixel aspect width or height proportions for standard social and video resolutions.',
    badge: 'Sizing',
    tags: ['aspect', 'pixels', 'ratio', 'designer'],
    inputs: [
      { id: 'targetWidth', label: 'Target Pixel Width', type: 'number', defaultValue: 1920 },
      { id: 'targetRatio', label: 'Choose Aspect Ratio', type: 'select', options: ['16:9 (Widescreen)', '4:3 (Square-ish)', '1:1 (Square)', '9:16 (Vertical Story)'] }
    ]
  },
  {
    id: 'image-metadata',
    category: 'ai-image',
    name: 'Image EXIF Metadata Viewer',
    description: 'Simulate viewing deep image metadata details, camera shutters, capture lenses, and GPS coordinates.',
    badge: 'EXIF',
    tags: ['exif', 'metadata', 'camera', 'shutter'],
    inputs: [
      { id: 'mockFileName', label: 'Filename', type: 'text', defaultValue: 'IMG_3840_DHAKA.jpg' }
    ]
  },
  {
    id: 'sitemap-gen',
    category: 'seo-tools',
    name: 'Sitemap XML Builder',
    description: 'Generate dynamic, compliant XML sitemaps to optimize search bot crawls on Google and Bing.',
    badge: 'Webmaster',
    tags: ['sitemap', 'seo', 'crawl', 'xml'],
    inputs: [
      { id: 'domainUrl', label: 'Web Address URL', type: 'text', defaultValue: 'https://everytool.pro.bd' },
      { id: 'changeFreq', label: 'Search Crawl Frequency', type: 'select', options: ['Daily', 'Weekly', 'Monthly'] }
    ]
  },
  {
    id: 'headline-analyzer',
    category: 'seo-tools',
    name: 'Headline Sentiment Analyzer',
    description: 'Evaluate article headlines and titles for emotional trigger scores, SEO density, and CTR appeal.',
    badge: 'SEO Title',
    tags: ['headlines', 'writing', 'seo', 'ctr'],
    inputs: [
      { id: 'headlineText', label: 'Draft Headline', type: 'text', defaultValue: 'How to Calculate Your Ideal BMI in Less Than 5 Seconds!' }
    ]
  },
  {
    id: 'jwt-decoder',
    category: 'dev-tools',
    name: 'JWT Token Decoder',
    description: 'Parse JSON Web Tokens in real-time to inspect structural headers, payload data, and signatures.',
    badge: 'Security',
    tags: ['jwt', 'token', 'decoder', 'auth'],
    inputs: [
      { id: 'jwtString', label: 'Paste JWT Token String', type: 'textarea', defaultValue: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6Ik1pbG9uIiwiYWRtaW4iOnRydWV9.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c' }
    ]
  },
  {
    id: 'cron-editor',
    category: 'dev-tools',
    name: 'Cron Schedule Generator',
    description: 'Construct and translate Linux crontab expressions into plain human-readable time schedules.',
    badge: 'Sysadmin',
    tags: ['cron', 'schedule', 'linux', 'crontab'],
    inputs: [
      { id: 'cronExpr', label: 'Cron Expression', type: 'text', defaultValue: '*/15 9 * * 1-5' }
    ]
  },
  {
    id: 'water-intake',
    category: 'utility-tools',
    name: 'Daily Water Hydration Tracker',
    description: 'Calculate personalized daily water intake parameters based on body weights and environmental climates.',
    badge: 'Wellness',
    tags: ['water', 'hydration', 'health', 'tracker'],
    inputs: [
      { id: 'userWeight', label: 'Body Weight (KG)', type: 'number', defaultValue: 70 },
      { id: 'climateType', label: 'Climate Environment', type: 'select', options: ['Moderate', 'Hot / Tropical', 'Dry / Desert'] }
    ]
  },
  {
    id: 'work-hours',
    category: 'utility-tools',
    name: 'Work Hours & Payroll Calculator',
    description: 'Track net working hours and breaks over shifts and calculate gross daily payroll estimates.',
    badge: 'Shift Daily',
    tags: ['work', 'hours', 'payroll', 'shift'],
    inputs: [
      { id: 'hoursWorked', label: 'Total Hours Worked', type: 'number', defaultValue: 8.5 },
      { id: 'hourlyRatePay', label: 'Hourly Wage (BDT)', type: 'number', defaultValue: 450 }
    ]
  },
  {
    id: 'midjourney-v6',
    category: 'ai-video',
    name: 'Midjourney v6 Synthesizer',
    description: 'Synthesize highly descriptive Midjourney v6 photorealist prompt extensions with negative style controls.',
    badge: 'Prompts',
    tags: ['midjourney', 'prompts', 'ai', 'v6'],
    inputs: [
      { id: 'v6CoreIdea', label: 'Core Art Concept', type: 'text', defaultValue: 'Traditional tea stall in rural Bangladesh, cinematic fog' },
      { id: 'v6Aspect', label: 'Aspect Ratio Aspect', type: 'select', options: ['16:9 Cinematic', '9:16 Vertical', '1:1 Square'] }
    ]
  },
  {
    id: 'video-duration',
    category: 'ai-video',
    name: 'Social Media Video Splitter',
    description: 'Calculate exact clip breakdown parameters for TikTok, Instagram Reels, and YouTube Shorts.',
    badge: 'Editing',
    tags: ['splitter', 'tiktok', 'reels', 'duration'],
    inputs: [
      { id: 'totalVideoSecs', label: 'Total Video Duration (Seconds)', type: 'number', defaultValue: 245 }
    ]
  },
  {
    id: 'linkedin-hooks',
    category: 'social-tools',
    name: 'LinkedIn Scroll-Hook Maker',
    description: 'Generate scroll-stopping business and career hooks designed to drive maximum feed impressions.',
    badge: 'Impression',
    tags: ['linkedin', 'hooks', 'viral', 'career'],
    inputs: [
      { id: 'coreInsight', label: 'Core Career Lesson', type: 'text', defaultValue: 'How I grew my side project from 0 to 10k users in 30 days' },
      { id: 'hookFormat', label: 'Hook Structural Vibe', type: 'select', options: ['Controversial Challenge', 'Inspiring Storyteller', 'Bullet-Point Breakdown'] }
    ]
  },
  {
    id: 'thread-maker',
    category: 'social-tools',
    name: 'Twitter Thread Segmenter',
    description: 'Segment long-form essays and drafts into a series of perfectly character-counted Twitter posts.',
    badge: 'Threads',
    tags: ['twitter', 'threads', 'tweets', 'social'],
    inputs: [
      { id: 'longDraftText', label: 'Essay Text Draft', type: 'textarea', defaultValue: 'Building browser-based client-side tools represents the ultimate compromise of speed and security. No servers are involved. All computations are local.' }
    ]
  },
  {
    id: 'static-header-gen',
    category: 'dev-tools',
    name: 'Static Header Generator',
    description: 'Generate fully-responsive, theme-friendly HTML5, CSS3, and Vanilla JavaScript header and mega-menu components.',
    badge: 'New',
    tags: ['header', 'navbar', 'megamenu', 'responsive', 'static'],
    inputs: [
      { id: 'brandName', label: 'Brand / Logo Name', type: 'text', defaultValue: 'FreePrompt' },
      { id: 'accentColor', label: 'Color Accent Theme', type: 'select', options: ['Indigo (#4f46e5)', 'Emerald (#10b981)', 'Rose (#f43f5e)', 'Amber (#f59e0b)', 'Violet (#8b5cf6)'] },
      { id: 'menuType', label: 'Mega Menu Layout Columns', type: 'select', options: ['Standard 5-Columns', 'Compact 3-Columns'] }
    ]
  }
];
