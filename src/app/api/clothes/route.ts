import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import ClothingItem from '@/models/ClothingItem';

export async function GET() {
  try {
    await dbConnect();
    const clothes = await ClothingItem.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: clothes });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    const clothingItem = await ClothingItem.create(body);
    return NextResponse.json({ success: true, data: clothingItem }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
