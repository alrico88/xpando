import { checkRateLimit } from '@/lib/rate-limit';
import { unshorten } from '@/lib/unshorten';
import { NextRequest, NextResponse } from 'next/server';

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get('x-forwarded-for');
  const ip = forwardedFor?.split(',')[0]?.trim();
  return ip || request.headers.get('x-real-ip') || 'unknown';
}

export async function GET(request: NextRequest) {
  const rateLimit = checkRateLimit(getClientIp(request));
  const rateLimitHeaders = {
    'X-RateLimit-Limit': String(rateLimit.limit),
    'X-RateLimit-Remaining': String(rateLimit.remaining),
    'X-RateLimit-Reset': String(rateLimit.reset),
  };

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error: 'Too many requests, please try again later',
      },
      {
        status: 429,
        headers: {
          ...rateLimitHeaders,
          'Retry-After': String(rateLimit.retryAfter),
        },
      },
    );
  }

  const searchParams = request.nextUrl.searchParams;

  const site = searchParams.get('site');

  if (!site) {
    return NextResponse.json(
      {
        error: 'Missing site query parameter',
      },
      {
        status: 400,
        headers: rateLimitHeaders,
      },
    );
  }

  try {
    const { redirected, status, url } = await unshorten(site);

    return NextResponse.json(
      {
        url,
        redirected,
        status,
      },
      {
        status: 200,
        headers: rateLimitHeaders,
      },
    );
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : String(err),
      },
      {
        status: 500,
        headers: rateLimitHeaders,
      },
    );
  }
}
