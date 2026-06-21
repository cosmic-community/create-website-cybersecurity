import { NextRequest, NextResponse } from 'next/server'
import { getCertificateById } from '@/lib/cosmic'

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get('id')

  if (!id) {
    return NextResponse.json(
      { error: 'Certificate ID is required' },
      { status: 400 }
    )
  }

  try {
    const certificate = await getCertificateById(id)
    if (!certificate) {
      return NextResponse.json(
        { certificate: null, message: 'Certificate not found' },
        { status: 404 }
      )
    }
    return NextResponse.json({ certificate })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to validate certificate' },
      { status: 500 }
    )
  }
}