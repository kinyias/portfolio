import type { ImageMetadata } from 'astro';
import replyEaseImg from '../assets/images/projects/reply-ease-ai.png';
import paselSubImg from '../assets/images/projects/paselsub.png';
import findeskImg from '../assets/images/projects/findesk.jpg';
import mendatrixImg from '../assets/images/projects/mendatrix.png';
import zenithImg from '../assets/images/projects/zenith-audio.jpg';
import tkhangFashionImg from '../assets/images/projects/tkhang-fashion.png';
import replyEaseWebm from '../assets/images/projects/reply-ease-ai.webm';
import replyEaseMp4 from '../assets/images/projects/reply-ease-ai.mp4';
import paselSubWebm from '../assets/images/projects/paselsub.webm';
import paselSubMp4 from '../assets/images/projects/paselsub.mp4';
import findeskWebm from '../assets/images/projects/findesk.webm';
import findeskMp4 from '../assets/images/projects/findesk.mp4';
import mendatrixWebm from '../assets/images/projects/mendatrix.webm';
import mendatrixMp4 from '../assets/images/projects/mendatrix.mp4';
import tkhangFashionWebm from '../assets/images/projects/tkhang-fashion.webm';
import tkhangFashionMp4 from '../assets/images/projects/tkhang-fashion.mp4';

export interface ProjectVideo {
  webm?: string;
  mp4?: string;
}

export interface ProjectItem {
  id: string;
  num: string;
  title: string;
  category: string;
  year: string;
  tagline: { en: string; vi: string };
  description: { en: string; vi: string };
  image: ImageMetadata;
  previewVideo?: ProjectVideo;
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
    previewVideo: {
      webm: replyEaseWebm,
      mp4: replyEaseMp4,
    },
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
    previewVideo: {
      webm: paselSubWebm,
      mp4: paselSubMp4,
    },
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
    id: 'findesk',
    num: '03',
    title: 'FinDesk',
    featured: true,
    category: 'Fintech & LAN Desktop Suite',
    year: '2026',
    tagline: {
      en: 'On-Premise LAN Accounting, POS & Inventory Management Suite',
      vi: 'Phần mềm Kế toán, Bán hàng (POS) & Quản lý Kho Nội địa (LAN)'
    },
    description: {
      en: 'On-premise Windows accounting, POS, inventory, and debt management suite built on a C# Hybrid React architecture (WPF + WebView2 + React + ASP.NET Core .NET 10 + PostgreSQL 16). Engineered for fast, high-density multi-workstation LAN operations with real-time SignalR sync, moving average cost calculation, and dual silent printing.',
      vi: 'Ứng dụng kế toán bán hàng, quản lý kho và công nợ chạy nội địa (On-premise) trên Windows theo mô hình C# Hybrid React (WPF + WebView2 + React + ASP.NET Core .NET 10 + PostgreSQL 16). Tối ưu thao tác nhanh, mật độ dữ liệu cao cho đa máy trạm qua mạng LAN với đồng bộ SignalR thời gian thực, giá vốn bình quân gia quyền di động và in kép tách biệt.'
    },
    image: findeskImg,
    previewVideo: {
      webm: findeskWebm,
      mp4: findeskMp4,
    },
    tags: ['C# .NET 10', 'WPF WebView2', 'React', 'TypeScript', 'PostgreSQL 16', 'SignalR', 'EF Core 10'],
    metrics: 'Multi-Workstation LAN • SignalR Sync',
    demoUrl: 'https://github.com/kinyias/FinDesk',
    githubUrl: 'https://github.com/kinyias/FinDesk',
    highlights: {
      en: [
        'Real-time multi-workstation LAN sync via SignalR with ASP.NET Core Windows Service and PostgreSQL 16',
        'Moving Average Cost (MAC) engine with RecalculateCostEngine for backdated invoice edits and cancellations',
        'High-speed POS with ProductId concurrency locking and WebView2 silent dual printing (Delivery Note & Sales Invoice)',
        'JWT + Argon2 RBAC (Admin, Accountant, SalesStaff), audit logging, Excel reports (ClosedXML), and 1-click pg_dump/pg_restore backup'
      ],
      vi: [
        'Vận hành đa máy trạm mạng LAN thời gian thực qua SignalR cùng ASP.NET Core Windows Service và PostgreSQL 16',
        'Tự động tính giá vốn bình quân gia quyền di động (MAC) kèm RecalculateCostEngine khi sửa/hủy chứng từ lùi ngày',
        'Bán hàng POS tốc độ cao với khóa đồng thời theo ProductId và in kép im lặng qua WebView2 (Phiếu giao hàng & Hóa đơn bán hàng)',
        'Phân quyền JWT + Argon2 (Admin, Accountant, SalesStaff), Audit Log, báo cáo Excel (ClosedXML) và sao lưu/khôi phục 1-click'
      ]
    }
  },
  {
    id: 'mendatrix',
    num: '04',
    title: 'Mendatrix',
    featured: true,
    category: 'Enterprise ITSM & ITAM',
    year: '2026',
    tagline: {
      en: 'Enterprise ITIL Helpdesk, CMDB Asset Tracking & Local-First AI Triage',
      vi: 'Hệ thống Helpdesk ITIL Doanh nghiệp, Quản lý Tài sản CMDB & AI Triage Nội bộ'
    },
    description: {
      en: 'On-premise multi-tenant ITSM & ITAM platform built with Next.js 16, FastAPI, and PostgreSQL RLS. Unifies multi-tenant ticketing, business-hour SLA orchestration, CMDB hardware asset tracking, and local-first AI triage backed by Procrastinate queues and 1024-dimension bge-m3 embeddings.',
      vi: 'Nền tảng ITSM & ITAM đa khách thuê (multi-tenant) chạy nội địa xây dựng với Next.js 16, FastAPI và PostgreSQL RLS. Tích hợp hệ thống ticket, điều phối SLA theo giờ hành chính, quản lý tài sản phần cứng CMDB và phân loại ticket bằng AI nội bộ (local-first) với hàng đợi Procrastinate cùng vector nhúng bge-m3 1024 chiều.'
    },
    image: mendatrixImg,
    previewVideo: {
      webm: mendatrixWebm,
      mp4: mendatrixMp4,
    },
    tags: ['Next.js 16', 'FastAPI', 'PostgreSQL RLS', 'Local-First AI', 'bge-m3', 'Procrastinate'],
    metrics: 'Multi-Tenant RLS • Local-First AI Triage',
    demoUrl: 'https://github.com/kinyias/mendatrix',
    githubUrl: 'https://github.com/kinyias/mendatrix',
    highlights: {
      en: [
        'Three role-oriented workspaces on one shared core: End-User Portal, 3-Column Agent Workspace, and Admin Console',
        'Multi-tenant isolation enforced at both the API and database layers via PostgreSQL Row-Level Security (RLS)',
        'Incident intake across portal and email with live business-hour SLA countdowns and CMDB hardware asset linking',
        'Local-first AI triage and routing powered by Procrastinate queues and 1024-dimension bge-m3 embeddings'
      ],
      vi: [
        'Ba không gian làm việc theo vai trò trên cùng một lõi: Cổng người dùng cuối, Không gian Agent 3 cột và Bảng điều khiển Admin',
        'Cô lập dữ liệu đa khách thuê nghiêm ngặt ở cả tầng API và cơ sở dữ liệu bằng PostgreSQL Row-Level Security (RLS)',
        'Tiếp nhận sự cố qua cổng thông tin và email với đếm ngược SLA theo giờ hành chính và liên kết tài sản phần cứng CMDB',
        'Phân loại và định tuyến ticket bằng AI nội bộ dựa trên hàng đợi Procrastinate và vector nhúng bge-m3 1024 chiều'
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
    previewVideo: {
      webm: tkhangFashionWebm,
      mp4: tkhangFashionMp4,
    },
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
