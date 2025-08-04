import { NextRequest, NextResponse } from 'next/server';
import { contentManager } from '@/lib/content-manager';

// Rate limiting for search
const searchRateLimitMap = new Map<string, { count: number; resetTime: number }>();
const SEARCH_RATE_LIMIT = 50; // searches per hour
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour

function getRateLimitKey(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0] : 'unknown';
  return ip;
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const limit = searchRateLimitMap.get(key);

  if (!limit || now > limit.resetTime) {
    searchRateLimitMap.set(key, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return false;
  }

  if (limit.count >= SEARCH_RATE_LIMIT) {
    return true;
  }

  limit.count++;
  return false;
}

function sanitizeQuery(query: string): string {
  // Remove potentially harmful characters and limit length
  return query
    .replace(/[<>]/g, '')
    .trim()
    .substring(0, 100);
}

export async function GET(request: NextRequest) {
  try {
    // Rate limiting
    const rateLimitKey = getRateLimitKey(request);
    if (isRateLimited(rateLimitKey)) {
      return NextResponse.json(
        { success: false, error: 'Search rate limit exceeded' },
        { status: 429 }
      );
    }

    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');

    if (!query) {
      return NextResponse.json(
        { success: false, error: 'Query parameter is required' },
        { status: 400 }
      );
    }

    if (query.length < 2) {
      return NextResponse.json(
        { success: false, error: 'Query must be at least 2 characters long' },
        { status: 400 }
      );
    }

    const sanitizedQuery = sanitizeQuery(query);
    const results = await contentManager.searchContent(sanitizedQuery);

    // Limit results to prevent large responses
    const limitedResults = results.slice(0, 20);

    return NextResponse.json({
      success: true,
      data: {
        query: sanitizedQuery,
        results: limitedResults,
        total: results.length,
        limited: results.length > 20
      }
    });

  } catch (error) {
    console.error('Search API error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Search failed' 
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const rateLimitKey = getRateLimitKey(request);
    if (isRateLimited(rateLimitKey)) {
      return NextResponse.json(
        { success: false, error: 'Search rate limit exceeded' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { query, filters } = body;

    if (!query) {
      return NextResponse.json(
        { success: false, error: 'Query is required' },
        { status: 400 }
      );
    }

    if (query.length < 2) {
      return NextResponse.json(
        { success: false, error: 'Query must be at least 2 characters long' },
        { status: 400 }
      );
    }

    const sanitizedQuery = sanitizeQuery(query);
    let results = await contentManager.searchContent(sanitizedQuery);

    // Apply additional filters if provided
    if (filters) {
      if (filters.type) {
        results = results.filter(result => result.type === filters.type);
      }
      
      if (filters.category) {
        results = results.filter(result => 
          'category' in result.item && result.item.category === filters.category
        );
      }

      if (filters.tags && filters.tags.length > 0) {
        results = results.filter(result =>
          filters.tags.some((tag: string) => result.item.tags.includes(tag))
        );
      }
    }

    // Limit results
    const limitedResults = results.slice(0, 20);

    return NextResponse.json({
      success: true,
      data: {
        query: sanitizedQuery,
        filters,
        results: limitedResults,
        total: results.length,
        limited: results.length > 20
      }
    });

  } catch (error) {
    console.error('Advanced search API error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Search failed' 
      },
      { status: 500 }
    );
  }
}
