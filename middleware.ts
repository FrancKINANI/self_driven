import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Security headers configuration
const isProduction = process.env.NODE_ENV === 'production';
const securityHeaders = {
  // Prevent XSS attacks
  'X-XSS-Protection': '1; mode=block',
  
  // Prevent MIME type sniffing
  'X-Content-Type-Options': 'nosniff',
  
  // Prevent clickjacking
  'X-Frame-Options': 'DENY',

  // Cross-origin isolation controls
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-site',
  
  // Referrer policy
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  
  // Content Security Policy
  'Content-Security-Policy': [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isProduction ? '' : " 'unsafe-eval'"}`, // Next.js scripts
    "style-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com",
    "font-src 'self' https://cdnjs.cloudflare.com data:",
    "img-src 'self' data: https: blob:",
    "connect-src 'self' https:",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests"
  ].join('; '),
  
  // Permissions policy
  'Permissions-Policy': [
    'camera=()',
    'microphone=()',
    'geolocation=()',
    'interest-cohort=()',
    'payment=()'
  ].join(', '),
  
  // Strict Transport Security (only in production)
  ...(isProduction && {
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload'
  })
};

// Rate limiting configuration
const rateLimitConfig = {
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 100, // limit each IP to 100 requests per windowMs
  apiWindowMs: 60 * 60 * 1000, // 1 hour for API routes
  apiMaxRequests: 50 // limit API requests
};

// Simple in-memory rate limiting (for production, use Redis or similar)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

function getRateLimitKey(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = request.ip ?? (forwarded ? forwarded.split(',')[0].trim() : 'unknown');
  return ip;
}

function isRateLimited(request: NextRequest): boolean {
  const key = getRateLimitKey(request);
  const now = Date.now();
  const isApiRoute = request.nextUrl.pathname.startsWith('/api/');
  
  const windowMs = isApiRoute ? rateLimitConfig.apiWindowMs : rateLimitConfig.windowMs;
  const maxRequests = isApiRoute ? rateLimitConfig.apiMaxRequests : rateLimitConfig.maxRequests;
  
  const limit = rateLimitStore.get(key);
  
  if (!limit || now > limit.resetTime) {
    rateLimitStore.set(key, { count: 1, resetTime: now + windowMs });
    return false;
  }
  
  if (limit.count >= maxRequests) {
    return true;
  }
  
  limit.count++;
  return false;
}

// Bot detection patterns
const botPatterns = [
  /bot/i,
  /crawler/i,
  /spider/i,
  /scraper/i,
  /curl/i,
  /wget/i,
  /python/i,
  /php/i,
  /java/i,
  /go-http-client/i,
  /okhttp/i,
  /apache-httpclient/i
];

function isBot(userAgent: string): boolean {
  return botPatterns.some(pattern => pattern.test(userAgent));
}

// Suspicious request patterns
function isSuspiciousRequest(request: NextRequest): boolean {
  const url = request.nextUrl;
  const userAgent = request.headers.get('user-agent') || '';
  
  // Check for common attack patterns
  const suspiciousPatterns = [
    /\.\./,  // Path traversal
    /<script/i,  // XSS attempts
    /union.*select/i,  // SQL injection
    /eval\(/i,  // Code injection
    /javascript:/i,  // JavaScript injection
    /vbscript:/i,  // VBScript injection
    /onload=/i,  // Event handler injection
    /onerror=/i,  // Event handler injection
  ];
  
  const fullUrl = url.toString();
  
  return suspiciousPatterns.some(pattern => pattern.test(fullUrl));
}

function applySecurityHeaders(response: NextResponse): NextResponse {
  Object.entries(securityHeaders).forEach(([key, value]) => {
    response.headers.set(key, value);
  });
  return response;
}

export function middleware(request: NextRequest) {
  const response = applySecurityHeaders(NextResponse.next());
  const userAgent = request.headers.get('user-agent') || '';
  
  // Block suspicious requests
  if (isSuspiciousRequest(request)) {
    console.warn(`Blocked suspicious request: ${request.nextUrl.toString()}`);
    return applySecurityHeaders(new NextResponse('Forbidden', { status: 403 }));
  }
  
  // Rate limiting
  if (isRateLimited(request)) {
    console.warn(`Rate limit exceeded for IP: ${getRateLimitKey(request)}`);
    return applySecurityHeaders(new NextResponse('Too Many Requests', { 
      status: 429,
      headers: {
        'Retry-After': '900' // 15 minutes
      }
    }));
  }
  
  // Bot detection and handling
  if (isBot(userAgent)) {
    // Allow legitimate bots but with restrictions
    const legitimateBots = [
      /googlebot/i,
      /bingbot/i,
      /slurp/i, // Yahoo
      /duckduckbot/i,
      /baiduspider/i,
      /yandexbot/i,
      /facebookexternalhit/i,
      /twitterbot/i,
      /linkedinbot/i,
      /whatsapp/i,
      /telegrambot/i
    ];
    
    const isLegitimateBot = legitimateBots.some(pattern => pattern.test(userAgent));
    
    if (!isLegitimateBot) {
      // Block unknown bots from API routes
      if (request.nextUrl.pathname.startsWith('/api/')) {
        return applySecurityHeaders(new NextResponse('Forbidden', { status: 403 }));
      }
    }
    
    // Add bot identification header
    response.headers.set('X-Bot-Detected', 'true');
  }
  
  // Add performance headers
  response.headers.set('X-DNS-Prefetch-Control', 'on');
  response.headers.set('X-Powered-By', 'SelfDriven.ai');
  
  // Cache control for static assets
  if (request.nextUrl.pathname.startsWith('/_next/static/') || 
      request.nextUrl.pathname.match(/\.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$/)) {
    response.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  }
  
  // No cache for API routes
  if (request.nextUrl.pathname.startsWith('/api/')) {
    response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    response.headers.set('Pragma', 'no-cache');
    response.headers.set('Expires', '0');
  }
  
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
