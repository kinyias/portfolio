import type { ImageMetadata } from 'astro';
import replyEaseImg from '../assets/images/projects/reply-ease-ai.png';
import paselSubImg from '../assets/images/projects/paselsub.png';
import hyperflowImg from '../assets/images/projects/hyperflow.jpg';
import aiAgentImg from '../assets/images/projects/ai-orchestrator.jpg';
import zenithImg from '../assets/images/projects/zenith-audio.jpg';
import tkhangFashionImg from '../assets/images/projects/tkhang-fashion.png';

export interface ProjectItem {
  id: string;
  num: string;
  title: string;
  category: string;
  year: string;
  tagline: { en: string; vi: string };
  description: { en: string; vi: string };
  image: ImageMetadata;
  tags: string[];
  metrics: string;
  featured?: boolean;
  demoUrl: string;
  githubUrl: string;
  highlights: {
    en: string[];
    vi: string[];
  };
}

export const projectsData: ProjectItem[] = [
  {
    id: 'reply-ease-ai',
    num: '01',
    title: 'ReplyEase AI',
    featured: true,
    category: 'Autonomous AI & SaaS Platform',
    year: '2026',
    tagline: {
      en: 'Autonomous Sales, Booking & Real-Time Customer Support SaaS',
      vi: 'Nền tảng AI Chăm sóc Khách hàng, Đặt lịch & Bán hàng Tự động'
    },
    description: {
      en: 'Production-ready full-stack AI SaaS integrating Google Gemini, multi-format RAG with Pinecone, real-time WebSockets, and embeddable widgets for 24/7 autonomous sales, lead qualification, and seamless human agent takeover.',
      vi: 'Nền tảng SaaS kết hợp Google Gemini, hệ thống RAG đa định dạng với Pinecone, WebSockets thời gian thực và widget nhúng tự động hóa tư vấn bán hàng 24/7, sàng lọc khách hàng tiềm năng và chuyển giao tư vấn viên tức thì.'
    },
    image: replyEaseImg,
    tags: ['FastAPI', 'Next.js 16', 'Google Gemini', 'Pinecone RAG', 'WebSockets', 'PostgreSQL'],
    metrics: 'Sub-second RAG • Real-time WebSockets',
    demoUrl: 'https://reply-ease-ai.vercel.app/',
    githubUrl: 'https://github.com/kinyias/reply-ease-ai',
    highlights: {
      en: [
        'Autonomous sales & lead qualification engine powered by Google Gemini with multi-model failover',
        'Multi-format RAG pipeline (PDF, Excel, TXT) with semantic chunking & domain-isolated Pinecone namespaces',
        'Real-time bi-directional WebSocket chat with one-click seamless human agent takeover',
        'Automated VietQR dynamic billing and SePay webhook payment reconciliation'
      ],
      vi: [
        'Động cơ AI bán hàng & sàng lọc lead tự động với Google Gemini kèm cơ chế dự phòng đa mô hình',
        'Pipeline RAG đa định dạng (PDF, Excel, TXT) với phân tách ngữ nghĩa và namespace Pinecone riêng biệt',
        'Hệ thống chat WebSockets thời gian thực hai chiều hỗ trợ tiếp quản cuộc trò chuyện (Takeover) tức thì',
        'Tự động tạo mã thanh toán VietQR động và xác thực giao dịch thời gian thực qua SePay webhook'
      ]
    }
  },
  {
    id: 'paselsub',
    num: '02',
    title: 'PaselSub',
    featured: true,
    category: 'AI Media & Desktop Studio',
    year: '2026',
    tagline: {
      en: 'Automated AI Subtitle, Translation & Video Dubbing Studio',
      vi: 'Studio Phụ đề, Dịch thuật AI & Lồng tiếng Video Tự động'
    },
    description: {
      en: 'Full-stack desktop/web application powered by Python FastAPI and React 19 automating the entire video localization workflow: multi-engine ASR & RapidOCR subtitle scanning, speaker diarization, context-aware AI translation, multi-provider TTS dubbing with timing alignment, and FFmpeg video export.',
      vi: 'Ứng dụng desktop/web xây dựng bằng Python FastAPI và React 19 tự động hóa toàn bộ quy trình làm phụ đề và lồng tiếng video: ASR đa nguồn & quét phụ đề cứng OCR, phân tách người nói, dịch thuật AI theo ngữ cảnh, tạo giọng đọc TTS khớp timing và xuất video bằng FFmpeg.'
    },
    image: paselSubImg,
    tags: ['Python', 'FastAPI', 'React 19', 'TypeScript', 'FFmpeg', 'Whisper ASR', 'Tailwind 4'],
    metrics: 'Multi-Engine ASR/TTS • Real-time WebSocket',
    demoUrl: 'https://github.com/kinyias/PaselSub',
    githubUrl: 'https://github.com/kinyias/PaselSub',
    highlights: {
      en: [
        'Multi-source ASR (BCut, CapCut, Groq Whisper, local Whisper Turbo) and RapidOCR / Vision AI hard-sub scanning',
        'Context-aware AI translation (Gemini, OpenAI, DeepSeek, Groq, Grok) with Glossary, cast analysis & polish pass',
        'Rich TTS dubbing (Edge TTS, ElevenLabs, MiniMax, FPT.AI, Vbee, local VieNeu-TTS) with natural flow timing alignment',
        'Visual timeline editor, subtitle QC, blur overlay preview, Batch Mode & styled SRT/VTT/ASS/FFmpeg export'
      ],
      vi: [
        'Nhận dạng giọng nói (ASR) đa nguồn (BCut, CapCut, Groq Whisper, Whisper Turbo local) & quét phụ đề cứng bằng RapidOCR / Vision AI',
        'Dịch thuật AI theo ngữ cảnh (Gemini, OpenAI, DeepSeek, Groq, Grok) hỗ trợ Glossary, phân tích nhân vật & pass làm mượt',
        'Lồng tiếng TTS phong phú (Edge TTS, ElevenLabs, MiniMax, FPT.AI, Vbee, VieNeu-TTS local) khớp timing tự nhiên',
        'Trình biên tập timeline trực quan, kiểm tra chất lượng phụ đề, làm mờ sub cứng, Batch Mode & xuất SRT/VTT/ASS/FFmpeg'
      ]
    }
  },
  {
    id: 'hyperflow',
    num: '03',
    title: 'Apex HyperFlow',
    category: 'Fintech & Streaming',
    year: '2025',
    tagline: {
      en: 'Real-time Distributed Metrics Engine & High-Density Ledger',
      vi: 'Công cụ giám sát phân tán thời gian thực & Sổ lệnh thị trường mật độ cao'
    },
    description: {
      en: 'Ultra-low-latency financial dashboard visualizing continuous tick-level market order books, imbalance order flow, and telemetry metrics rendered through canvas-accelerated charts.',
      vi: 'Bảng điều khiển tài chính độ trễ siêu thấp trực quan hóa sổ lệnh thị trường theo thời gian thực, mất cân bằng dòng lệnh và chỉ số đo lường hiệu năng đồ họa canvas.'
    },
    image: hyperflowImg,
    tags: ['TypeScript', 'WebSocket', 'Canvas API', 'TailwindCSS', 'GSAP Core'],
    metrics: '9.5k msgs/sec • 0.84ms Latency',
    demoUrl: 'https://github.com/kinyias',
    githubUrl: 'https://github.com/kinyias',
    highlights: {
      en: [
        'Dual-buffered Canvas renderer avoiding DOM layout thrashing',
        'Binary WebSocket framing with Protobuf decompression',
        'Interactive micro-sparklines with GSAP tween interpolation'
      ],
      vi: [
        'Cơ chế vẽ Canvas bộ đệm đôi loại bỏ hiện tượng giật giật DOM',
        'Đóng gói WebSocket nhị phân kết hợp giải nén Protobuf',
        'Đồ thị micro-sparkline tương tác mượt mà với nội suy GSAP'
      ]
    }
  },
  {
    id: 'ai-orchestrator',
    num: '04',
    title: 'Aurora Multi-Agent AI',
    category: 'Agentic AI Platform',
    year: '2026',
    tagline: {
      en: 'Autonomous Agent Orchestration Canvas & Visual Graph Automation',
      vi: 'Không gian điều phối AI tự hành & Đồ thị trực quan hóa quy trình'
    },
    description: {
      en: 'Next-generation canvas orchestrator enabling collaborative AI agents to perform automated git monitoring, security auditing, unit test generation, and seamless production deployments.',
      vi: 'Giao diện điều phối thế hệ mới cho phép các tác tử AI cộng tác tự động giám sát mã nguồn, kiểm tra an ninh, viết kiểm thử tự động và triển khai sản phẩm an toàn.'
    },
    image: aiAgentImg,
    tags: ['React', 'LangChain', 'GSAP Timeline', 'FastAPI', 'TailwindCSS'],
    metrics: '14 Active Agents • Parallel Orchestration',
    demoUrl: 'https://github.com/kinyias',
    githubUrl: 'https://github.com/kinyias',
    highlights: {
      en: [
        'Self-healing pipeline execution with visual step fallback graphs',
        'Dynamic Bezier glow wires connecting active communicating agents',
        'Sub-second telemetry logging with semantic log filtering'
      ],
      vi: [
        'Khả năng tự phục hồi pipeline khi gặp lỗi với biểu đồ nhánh dự phòng',
        'Dây liên kết Bezier phát sáng phản ánh lưu lượng dữ liệu trao đổi giữa tác tử',
        'Nhật ký vi mô thời gian thực với bộ lọc ngữ nghĩa thông minh'
      ]
    }
  },
  {
    id: 'zenith-audio',
    num: '05',
    title: 'AetherWeb Synthesizer',
    category: 'Creative Audio DSP',
    year: '2024',
    tagline: {
      en: 'Browser-Native Web Audio Workstation & Harmonic Spectral Visualizer',
      vi: 'Trạm làm việc âm thanh kỹ thuật số trên web & Phân tích phổ tần'
    },
    description: {
      en: 'A professional in-browser synthesizer running custom AudioWorklet polyphonic subtractive synthesis engines, harmonic spectral FFT analyzers, and tactile brushed aluminum control dials.',
      vi: 'Trình tổng hợp âm thanh chuyên nghiệp chạy trực tiếp trên trình duyệt với lõi AudioWorklet tổng hợp trừ đa âm, phân tích phổ tần FFT thời gian thực và núm xoay kim loại chân thực.'
    },
    image: zenithImg,
    tags: ['Web Audio API', 'AudioWorklet', 'Canvas 2D', 'GSAP', 'TypeScript'],
    metrics: 'Zero-Jitter Buffer • 24-bit 96kHz DSP',
    demoUrl: 'https://github.com/kinyias',
    githubUrl: 'https://github.com/kinyias',
    highlights: {
      en: [
        'AudioWorklet thread isolation preventing audio dropouts under UI load',
        'Interactive holographic frequency visualizer rendered at 60 FPS',
        'WebMIDI API integration supporting hardware MIDI controllers'
      ],
      vi: [
        'Tách biệt luồng AudioWorklet giúp âm thanh không ngắt quãng khi tải giao diện nặng',
        'Biểu đồ phổ tần holographic tương tác trực quan 60 FPS',
        'Tích hợp chuẩn WebMIDI kết nối bộ điều khiển phần cứng ngoài'
      ]
    }
  },
  {
    id: 'tkhang-fashion',
    num: '06',
    title: 'TKhang - Men Fashion',
    featured: true,
    category: 'E-Commerce & AI Platform',
    year: '2025',
    tagline: {
      en: 'Modern Men\'s Fashion E-Commerce Platform Powered by Next.js 15 & Gemini AI',
      vi: 'Nền tảng Thương mại Điện tử Thời trang Nam Hiện đại với Next.js 15 & Gemini AI'
    },
    description: {
      en: 'A modern, full-featured men\'s fashion e-commerce platform built with Next.js 15 App Router, PostgreSQL, and Gemini AI. Features smart full-text synonym search, multi-gateway payments (COD, VNPay, MoMo), automated size suggestions, and an intelligent analytics admin dashboard.',
      vi: 'Website thương mại điện tử chuyên bán thời trang nam được xây dựng bằng Next.js 15 App Router, PostgreSQL và Gemini AI. Cung cấp tìm kiếm ngữ nghĩa theo từ đồng nghĩa, thanh toán đa cổng (COD, VNPay, MoMo), AI gợi ý chọn size và trang quản trị phân tích số liệu.'
    },
    image: tkhangFashionImg,
    tags: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Gemini AI', 'Zustand', 'Shadcn/ui'],
    metrics: 'Next.js 15 App Router • Gemini AI • Multi-Payment',
    demoUrl: 'https://tkhang-fashion.vercel.app/',
    githubUrl: 'https://github.com/kinyias/Men-Fashion',
    highlights: {
      en: [
        'Generative AI features: Automated product descriptions, intelligent size recommendation, review moderation, and customer support chatbot',
        'Smart search & filtering: High-speed full-text search, synonym query expansion, and faceted filters (price, size, color, brand)',
        'Omnichannel payments & logistics: Integrated COD, VNPay, and MoMo with automated ViettelPost shipping rates calculation',
        'Decoupled scalable architecture: Next.js 15 App Router SSR/SSG coupled with dedicated REST API backend'
      ],
      vi: [
        'Ứng dụng AI thông minh: Tự động tạo mô tả sản phẩm bằng Gemini, gợi ý chọn size, duyệt đánh giá tự động và chatbot hỗ trợ',
        'Tìm kiếm & bộ lọc thông minh: Tìm kiếm full-text search, hỗ trợ từ đồng nghĩa cùng bộ lọc đa chiều (giá, size, màu sắc, thương hiệu)',
        'Thanh toán đa cổng & vận chuyển: Tích hợp COD, VNPay, MoMo kết hợp tính phí giao hàng tự động với ViettelPost',
        'Kiến trúc tối ưu hiệu năng: SSR/SSG với Next.js 15 App Router kết hợp backend API riêng biệt'
      ]
    }
  }
];
