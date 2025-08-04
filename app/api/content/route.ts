import { NextRequest, NextResponse } from 'next/server';
import { contentManager } from '@/lib/content-manager';
import { FilterOptions, SortOptions } from '@/lib/types';

// Rate limiting (simple in-memory implementation)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 100; // requests per hour
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour in milliseconds

function getRateLimitKey(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0] : 'unknown';
  return ip;
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const limit = rateLimitMap.get(key);

  if (!limit || now > limit.resetTime) {
    rateLimitMap.set(key, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return false;
  }

  if (limit.count >= RATE_LIMIT) {
    return true;
  }

  limit.count++;
  return false;
}

function validateSearchParams(searchParams: URLSearchParams) {
  const type = searchParams.get('type');
  const category = searchParams.get('category');
  const tags = searchParams.get('tags');
  const featured = searchParams.get('featured');
  const published = searchParams.get('published');
  const sortField = searchParams.get('sortField');
  const sortOrder = searchParams.get('sortOrder');

  // Validate type
  if (type && !['blog', 'project', 'all'].includes(type)) {
    throw new Error('Invalid type parameter');
  }

  // Validate boolean parameters
  if (featured && !['true', 'false'].includes(featured)) {
    throw new Error('Invalid featured parameter');
  }

  if (published && !['true', 'false'].includes(published)) {
    throw new Error('Invalid published parameter');
  }

  // Validate sort parameters
  if (sortField && !['date', 'title', 'readTime'].includes(sortField)) {
    throw new Error('Invalid sortField parameter');
  }

  if (sortOrder && !['asc', 'desc'].includes(sortOrder)) {
    throw new Error('Invalid sortOrder parameter');
  }

  return {
    type: type as 'blog' | 'project' | 'all' | null,
    category: category ? decodeURIComponent(category) : undefined,
    tags: tags ? decodeURIComponent(tags).split(',').map(tag => tag.trim()) : undefined,
    featured: featured ? featured === 'true' : undefined,
    published: published ? published === 'true' : undefined,
    sortField: sortField as 'date' | 'title' | 'readTime' | undefined,
    sortOrder: sortOrder as 'asc' | 'desc' | undefined,
  };
}

export async function GET(request: NextRequest) {
  try {
    // Rate limiting
    const rateLimitKey = getRateLimitKey(request);
    if (isRateLimited(rateLimitKey)) {
      return NextResponse.json(
        { success: false, error: 'Rate limit exceeded' },
        { status: 429 }
      );
    }

    const { searchParams } = new URL(request.url);
    
    // Validate and parse parameters
    const params = validateSearchParams(searchParams);

    const filterOptions: FilterOptions = {
      category: params.category,
      tags: params.tags,
      featured: params.featured,
      published: params.published,
    };

    const sortOptions: SortOptions = {
      field: params.sortField || 'date',
      order: params.sortOrder || 'desc',
    };

    let result;

    switch (params.type) {
      case 'blog':
        result = await contentManager.getAllBlogPosts({ ...filterOptions, ...sortOptions });
        break;
      case 'project':
        result = await contentManager.getAllProjects({ ...filterOptions, ...sortOptions });
        break;
      case 'all':
      default:
        const [blogs, projects] = await Promise.all([
          contentManager.getAllBlogPosts({ ...filterOptions, ...sortOptions }),
          contentManager.getAllProjects({ ...filterOptions, ...sortOptions })
        ]);
        result = { blogs, projects };
        break;
    }

    return NextResponse.json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error('Content API error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Internal server error' 
      },
      { status: 400 }
    );
  }
}

// POST endpoint for future content creation (admin only)
export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const rateLimitKey = getRateLimitKey(request);
    if (isRateLimited(rateLimitKey)) {
      return NextResponse.json(
        { success: false, error: 'Rate limit exceeded' },
        { status: 429 }
      );
    }

    // For now, return method not allowed
    // In the future, this could be used for content creation with proper authentication
    return NextResponse.json(
      { success: false, error: 'Content creation not implemented' },
      { status: 501 }
    );

  } catch (error) {
    console.error('Content creation error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Internal server error' 
      },
      { status: 500 }
    );
  }
}
