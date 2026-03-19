/**
 * OpenAPI Documentation Endpoint
 * 
 * GET /api/docs - Returns OpenAPI 3.1 specification in JSON format
 * 
 * This endpoint provides the complete API documentation for the CITARION
 * Trading Platform, including all endpoints, schemas, and security schemes.
 */

import { NextResponse } from 'next/server';
import { openAPISpec } from '@/lib/api/openapi-spec';

export async function GET() {
  return NextResponse.json(openAPISpec, {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=3600', // Cache for 1 hour
    },
  });
}

export const dynamic = 'force-static';
