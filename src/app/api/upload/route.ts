import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir, readdir, stat, unlink } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';

// Increase max duration for large file uploads (in seconds)
export const maxDuration = 300;

const UPLOAD_DIR = path.join(process.cwd(), 'upload');

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

// Handle OPTIONS for CORS preflight
export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

// Ensure upload directory exists
async function ensureUploadDir() {
  if (!existsSync(UPLOAD_DIR)) {
    await mkdir(UPLOAD_DIR, { recursive: true });
  }
}

export async function POST(request: NextRequest) {
  try {
    await ensureUploadDir();

    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json(
        { error: 'Файл не найден' },
        { status: 400, headers: corsHeaders }
      );
    }

    // Check if it's an archive file
    const fileExtension = file.name.split('.').pop()?.toLowerCase() || '';
    const allowedExtensions = ['zip', 'tar', 'gz', 'rar', '7z', 'tgz'];

    // Check for tar.gz special case
    const isTarGz = file.name.toLowerCase().endsWith('.tar.gz');
    
    const isAllowedType = allowedExtensions.includes(fileExtension) || isTarGz;

    if (!isAllowedType) {
      return NextResponse.json(
        { error: 'Разрешены только архивные файлы (.zip, .tar, .gz, .rar, .7z)' },
        { status: 400, headers: corsHeaders }
      );
    }

    // Generate unique filename with timestamp
    const timestamp = Date.now();
    const sanitizedName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const fileName = `${timestamp}_${sanitizedName}`;
    const filePath = path.join(UPLOAD_DIR, fileName);

    // Write file to disk using streaming for large files
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);

    console.log(`File uploaded: ${fileName}, size: ${file.size} bytes`);

    return NextResponse.json({
      success: true,
      message: 'Файл успешно загружен',
      file: {
        name: file.name,
        size: file.size,
        type: file.type,
        savedAs: fileName,
      },
    }, { headers: corsHeaders });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Ошибка при загрузке файла' },
      { status: 500, headers: corsHeaders }
    );
  }
}

export async function GET() {
  try {
    await ensureUploadDir();

    const files = await readdir(UPLOAD_DIR);
    const fileList = await Promise.all(
      files.map(async (fileName) => {
        const filePath = path.join(UPLOAD_DIR, fileName);
        const stats = await stat(filePath);
        return {
          name: fileName,
          size: stats.size,
          uploadedAt: stats.mtime,
        };
      })
    );

    return NextResponse.json({
      files: fileList.sort((a, b) => 
        b.uploadedAt.getTime() - a.uploadedAt.getTime()
      ),
    }, { headers: corsHeaders });
  } catch (error) {
    console.error('List files error:', error);
    return NextResponse.json(
      { error: 'Ошибка при получении списка файлов' },
      { status: 500, headers: corsHeaders }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const fileName = searchParams.get('file');

    if (!fileName) {
      return NextResponse.json(
        { error: 'Имя файла не указано' },
        { status: 400, headers: corsHeaders }
      );
    }

    // Security check - prevent path traversal
    const safeName = fileName.replace(/\.\./g, '');
    const filePath = path.join(UPLOAD_DIR, safeName);

    if (!existsSync(filePath)) {
      return NextResponse.json(
        { error: 'Файл не найден' },
        { status: 404, headers: corsHeaders }
      );
    }

    await unlink(filePath);

    return NextResponse.json({
      success: true,
      message: 'Файл успешно удален',
    }, { headers: corsHeaders });
  } catch (error) {
    console.error('Delete error:', error);
    return NextResponse.json(
      { error: 'Ошибка при удалении файла' },
      { status: 500, headers: corsHeaders }
    );
  }
}
